import type { Pond, PondStatus, Reading, Species } from '../types';
import { calculateNH3 } from './ammonia';

export type RiskClass = 0 | 1 | 2; // 0 = Safe, 1 = Watch, 2 = Danger

export const FEATURE_KEYS = [
  'nh3',
  'tan',
  'ph',
  'temp',
  'trend',
  'species',
] as const;

export type FeatureKey = (typeof FEATURE_KEYS)[number];

export interface TreeNode {
  leaf: boolean;
  prediction: RiskClass;
  featureIndex?: number;
  threshold?: number;
  left?: TreeNode;
  right?: TreeNode;
}

export interface ForestPrediction {
  classIndex: RiskClass;
  status: PondStatus;
  confidence: number; // 0..1 share of trees voting for classIndex
  projectedNh3: number;
}

export interface ModelMetrics {
  accuracy: number; // 0..1 on 20% holdout (600 samples)
  holdoutCount: number;
  trainCount: number;
  treeCount: number;
  maxDepth: number;
  confusionMatrix: [
    [number, number, number],
    [number, number, number],
    [number, number, number],
  ];
  featureImportance: Record<FeatureKey, number>; // normalized 0..1 summing to 1
}

export interface TrainedForest {
  trees: TreeNode[];
  metrics: ModelMetrics;
}

interface Sample {
  features: [number, number, number, number, number, number];
  label: RiskClass;
}

const NUM_TREES = 30;
const MAX_DEPTH = 6;
const TOTAL_SAMPLES = 3000;
const HOLDOUT_RATIO = 0.2;
const MTRY = 3; // sqrt(6) rounded up

// Fast deterministic PRNG (Mulberry32) so training is reproducible and fast
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getSpeciesLimits(species: Species): {
  watch: number;
  danger: number;
} {
  return species === 'shrimp'
    ? { watch: 0.03, danger: 0.06 }
    : { watch: 0.05, danger: 0.1 };
}

export function riskClassToStatus(cls: RiskClass): PondStatus {
  if (cls === 2) return 'danger';
  if (cls === 1) return 'watch';
  return 'safe';
}

function generateDataset(rng: () => number): Sample[] {
  const samples: Sample[] = new Array(TOTAL_SAMPLES);

  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const r1 = rng();
    const tan = 0.05 + r1 * r1 * 2.2;
    const ph = 7.0 + rng() * 1.6;
    const temp = 25.0 + rng() * 8.0;
    const nh3 = calculateNH3(tan, ph, temp);
    const trend = nh3 * (rng() * 1.8 - 0.5);
    const isShrimp = rng() < 0.5 ? 1 : 0;

    // Small environmental noise around projected 6-hour NH3
    const noise = (rng() * 2 - 1) * 0.004;
    const projected = Math.max(0, nh3 + trend + noise);

    const watch = isShrimp === 1 ? 0.03 : 0.05;
    const danger = isShrimp === 1 ? 0.06 : 0.1;

    const label: RiskClass =
      projected >= danger ? 2 : projected >= watch ? 1 : 0;

    samples[i] = {
      features: [nh3, tan, ph, temp, trend, isShrimp],
      label,
    };
  }

  return samples;
}

function giniFromCounts(c0: number, c1: number, c2: number, total: number): number {
  if (total === 0) return 0;
  const p0 = c0 / total;
  const p1 = c1 / total;
  const p2 = c2 / total;
  return 1 - (p0 * p0 + p1 * p1 + p2 * p2);
}

function majorityClass(c0: number, c1: number, c2: number): RiskClass {
  if (c2 >= c1 && c2 >= c0) return 2;
  if (c1 >= c0 && c1 >= c2) return 1;
  return 0;
}

function pickFeatureSubset(rng: () => number): number[] {
  const pool = [0, 1, 2, 3, 4, 5];
  for (let i = 0; i < MTRY; i++) {
    const j = i + Math.floor(rng() * (pool.length - i));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, MTRY);
}

function buildTree(
  samples: Sample[],
  indices: number[],
  depth: number,
  rng: () => number,
  featureGains: number[]
): TreeNode {
  const n = indices.length;
  let c0 = 0;
  let c1 = 0;
  let c2 = 0;
  for (let i = 0; i < n; i++) {
    const lbl = samples[indices[i]].label;
    if (lbl === 0) c0++;
    else if (lbl === 1) c1++;
    else c2++;
  }

  const pred = majorityClass(c0, c1, c2);
  const parentGini = giniFromCounts(c0, c1, c2, n);

  if (depth >= MAX_DEPTH || n < 6 || parentGini === 0) {
    return { leaf: true, prediction: pred };
  }

  const parentImpuritySum = n * parentGini;
  let bestGain = 0;
  let bestFeature = -1;
  let bestThreshold = 0;

  const subset = pickFeatureSubset(rng);
  const sorted = indices.slice();

  for (let f = 0; f < subset.length; f++) {
    const featIdx = subset[f];
    sorted.sort(
      (a, b) => samples[a].features[featIdx] - samples[b].features[featIdx]
    );

    let left0 = 0;
    let left1 = 0;
    let left2 = 0;

    // Scan valid split points
    for (let i = 0; i < n - 1; i++) {
      const sample = samples[sorted[i]];
      if (sample.label === 0) left0++;
      else if (sample.label === 1) left1++;
      else left2++;

      const val = sample.features[featIdx];
      const nextVal = samples[sorted[i + 1]].features[featIdx];
      if (val === nextVal) continue;

      const leftN = i + 1;
      const rightN = n - leftN;
      if (leftN < 2 || rightN < 2) continue;

      const right0 = c0 - left0;
      const right1 = c1 - left1;
      const right2 = c2 - left2;

      const leftGini = giniFromCounts(left0, left1, left2, leftN);
      const rightGini = giniFromCounts(right0, right1, right2, rightN);
      const gain =
        parentImpuritySum - (leftN * leftGini + rightN * rightGini);

      if (gain > bestGain) {
        bestGain = gain;
        bestFeature = featIdx;
        bestThreshold = (val + nextVal) * 0.5;
      }
    }
  }

  if (bestFeature === -1 || bestGain <= 1e-7) {
    return { leaf: true, prediction: pred };
  }

  featureGains[bestFeature] += bestGain;

  const leftIndices: number[] = [];
  const rightIndices: number[] = [];
  for (let i = 0; i < n; i++) {
    const idx = indices[i];
    if (samples[idx].features[bestFeature] <= bestThreshold) {
      leftIndices.push(idx);
    } else {
      rightIndices.push(idx);
    }
  }

  if (leftIndices.length === 0 || rightIndices.length === 0) {
    return { leaf: true, prediction: pred };
  }

  return {
    leaf: false,
    prediction: pred,
    featureIndex: bestFeature,
    threshold: bestThreshold,
    left: buildTree(samples, leftIndices, depth + 1, rng, featureGains),
    right: buildTree(samples, rightIndices, depth + 1, rng, featureGains),
  };
}

function predictTree(node: TreeNode, features: number[]): RiskClass {
  let curr = node;
  while (!curr.leaf) {
    const idx = curr.featureIndex!;
    const thresh = curr.threshold!;
    curr = features[idx] <= thresh ? curr.left! : curr.right!;
  }
  return curr.prediction;
}

export function predictWithForest(
  forest: TrainedForest | null,
  features: {
    nh3: number;
    tan: number;
    ph: number;
    temp: number;
    trend: number;
    species: Species;
  }
): ForestPrediction {
  const projectedNh3 = Math.max(0, features.nh3 + features.trend);

  if (!forest || forest.trees.length === 0) {
    const { watch, danger } = getSpeciesLimits(features.species);
    const classIndex: RiskClass =
      projectedNh3 >= danger ? 2 : projectedNh3 >= watch ? 1 : 0;
    return {
      classIndex,
      status: riskClassToStatus(classIndex),
      confidence: 1,
      projectedNh3,
    };
  }

  const vec = [
    features.nh3,
    features.tan,
    features.ph,
    features.temp,
    features.trend,
    features.species === 'shrimp' ? 1 : 0,
  ];

  const votes = [0, 0, 0];
  for (let i = 0; i < forest.trees.length; i++) {
    const pred = predictTree(forest.trees[i], vec);
    votes[pred]++;
  }

  let winner: RiskClass = 0;
  if (votes[1] > votes[winner]) winner = 1;
  if (votes[2] > votes[winner]) winner = 2;

  return {
    classIndex: winner,
    status: riskClassToStatus(winner),
    confidence: votes[winner] / forest.trees.length,
    projectedNh3,
  };
}

export function predictLatestPondRisk(
  forest: TrainedForest | null,
  pond: Pond
): ForestPrediction | null {
  if (pond.readings.length === 0) return null;
  let latest: Reading = pond.readings[0];
  for (let i = 1; i < pond.readings.length; i++) {
    if (pond.readings[i].time > latest.time) {
      latest = pond.readings[i];
    }
  }
  const nh3 =
    typeof latest.nh3 === 'number' && Number.isFinite(latest.nh3)
      ? latest.nh3
      : calculateNH3(latest.tan, latest.ph, latest.temp);
  const trend =
    typeof latest.trend === 'number' && Number.isFinite(latest.trend)
      ? latest.trend
      : 0;

  return predictWithForest(forest, {
    nh3,
    tan: latest.tan,
    ph: latest.ph,
    temp: latest.temp,
    trend,
    species: pond.species,
  });
}

/**
 * Trains the 30-tree Random Forest asynchronously using chunked setTimeout calls
 * so the UI remains responsive at startup.
 */
export function trainRandomForestAsync(
  onComplete: (forest: TrainedForest) => void
): () => void {
  let cancelled = false;
  let timerId: number | null = null;

  const rng = createRng(4202026);
  const dataset = generateDataset(rng);
  const holdoutCount = Math.round(TOTAL_SAMPLES * HOLDOUT_RATIO);
  const trainCount = TOTAL_SAMPLES - holdoutCount;
  const trainSet = dataset.slice(0, trainCount);
  const testSet = dataset.slice(trainCount);

  const trees: TreeNode[] = [];
  const featureGains = [0, 0, 0, 0, 0, 0];
  const TREES_PER_CHUNK = 3;

  const step = () => {
    if (cancelled) return;

    const target = Math.min(NUM_TREES, trees.length + TREES_PER_CHUNK);
    while (trees.length < target) {
      // Bootstrap sample with replacement of size trainCount
      const bootIndices: number[] = new Array(trainCount);
      for (let i = 0; i < trainCount; i++) {
        bootIndices[i] = Math.floor(rng() * trainCount);
      }
      trees.push(buildTree(trainSet, bootIndices, 0, rng, featureGains));
    }

    if (trees.length < NUM_TREES) {
      timerId = window.setTimeout(step, 0);
      return;
    }

    // Evaluate on 20% holdout set
    const confusionMatrix: ModelMetrics['confusionMatrix'] = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    let correct = 0;

    for (let i = 0; i < testSet.length; i++) {
      const sample = testSet[i];
      const votes = [0, 0, 0];
      for (let t = 0; t < trees.length; t++) {
        votes[predictTree(trees[t], sample.features)]++;
      }
      let pred: RiskClass = 0;
      if (votes[1] > votes[pred]) pred = 1;
      if (votes[2] > votes[pred]) pred = 2;

      confusionMatrix[sample.label][pred]++;
      if (pred === sample.label) correct++;
    }

    const totalGain = featureGains.reduce((acc, v) => acc + v, 0) || 1;
    const featureImportance: Record<FeatureKey, number> = {
      nh3: featureGains[0] / totalGain,
      tan: featureGains[1] / totalGain,
      ph: featureGains[2] / totalGain,
      temp: featureGains[3] / totalGain,
      trend: featureGains[4] / totalGain,
      species: featureGains[5] / totalGain,
    };

    onComplete({
      trees,
      metrics: {
        accuracy: correct / testSet.length,
        holdoutCount: testSet.length,
        trainCount,
        treeCount: NUM_TREES,
        maxDepth: MAX_DEPTH,
        confusionMatrix,
        featureImportance,
      },
    });
  };

  timerId = window.setTimeout(step, 0);

  return () => {
    cancelled = true;
    if (timerId !== null) window.clearTimeout(timerId);
  };
}
