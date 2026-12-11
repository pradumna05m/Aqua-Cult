import type { Pond, PondStatus, Reading, Species } from '../types';

/**
 * Computes un-ionized toxic ammonia (NH3) in mg/L from TAN, pH, and temperature (°C)
 * using the Emerson et al. (1975) aqueous ammonia equilibrium equation.
 */
export function calculateNH3(tan: number, ph: number, tempC: number): number {
  const kelvin = tempC + 273.15;
  const pKa = 0.09018 + 2729.92 / kelvin;
  const fraction = 1 / (1 + Math.pow(10, pKa - ph));
  return Math.max(0, tan * fraction);
}

/**
 * Computes 6-hour NH3 trend = NH3 now minus NH3 from the reading nearest
 * 6 hours earlier, recalculated at the current pH and temperature (0 if none).
 */
export function compute6HourNH3Trend(
  previousReadings: Reading[],
  currentTan: number,
  currentPh: number,
  currentTemp: number,
  now: number
): number {
  if (previousReadings.length === 0) return 0;

  const targetTime = now - 6 * 3_600_000;
  let nearest = previousReadings[0];
  let smallestDiff = Math.abs(nearest.time - targetTime);

  for (let i = 1; i < previousReadings.length; i++) {
    const diff = Math.abs(previousReadings[i].time - targetTime);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      nearest = previousReadings[i];
    }
  }

  const nh3Now = calculateNH3(currentTan, currentPh, currentTemp);
  const nh3EarlierAtCurrent = calculateNH3(nearest.tan, currentPh, currentTemp);
  return nh3Now - nh3EarlierAtCurrent;
}

export function getThresholds(species: Species): { watch: number; danger: number } {
  if (species === 'shrimp') {
    return { watch: 0.03, danger: 0.06 };
  }
  return { watch: 0.05, danger: 0.1 };
}

export function classifyNH3(nh3: number, species: Species): PondStatus {
  const { watch, danger } = getThresholds(species);
  if (nh3 >= danger) return 'danger';
  if (nh3 >= watch) return 'watch';
  return 'safe';
}

export function getPondLatestState(pond: Pond): {
  latestReading: Reading | null;
  nh3: number;
  status: PondStatus;
  nh3Series: number[];
  trendDelta: number;
} {
  if (pond.readings.length === 0) {
    return {
      latestReading: null,
      nh3: 0,
      status: 'safe',
      nh3Series: [],
      trendDelta: 0,
    };
  }

  const sorted = [...pond.readings].sort((a, b) => a.time - b.time);
  const nh3Series = sorted.map((r) =>
    typeof r.nh3 === 'number' && Number.isFinite(r.nh3)
      ? r.nh3
      : calculateNH3(r.tan, r.ph, r.temp)
  );
  const latestReading = sorted[sorted.length - 1];
  const latestNh3 = nh3Series[nh3Series.length - 1];
  const trendDelta =
    typeof latestReading.trend === 'number' && Number.isFinite(latestReading.trend)
      ? latestReading.trend
      : latestNh3 - nh3Series[Math.max(0, nh3Series.length - 7)];

  return {
    latestReading,
    nh3: latestNh3,
    status: classifyNH3(latestNh3, pond.species),
    nh3Series,
    trendDelta,
  };
}

function noise(): number {
  return (Math.random() * 2 - 1) * 0.015;
}

function round(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

export const DEMO_POND_IDS: readonly string[] = [
  'demo-pond-1',
  'demo-pond-2',
  'demo-pond-3',
];

export function createSeedPonds(now: number = Date.now()): Pond[] {
  const specs: Array<{
    id: string;
    name: string;
    species: Species;
    stockValueInr: number;
    offsetMinutes: number;
    tanFn: (i: number) => number;
  }> = [
    {
      id: 'demo-pond-1',
      name: 'Demo Pond 1',
      species: 'shrimp',
      stockValueInr: 185000,
      offsetMinutes: 18,
      tanFn: (i) => 0.11 + 0.02 * Math.sin(i / 5),
    },
    {
      id: 'demo-pond-2',
      name: 'Demo Pond 2',
      species: 'fish',
      stockValueInr: 120000,
      offsetMinutes: 42,
      tanFn: (i) => 0.4 + 0.002 * i,
    },
    {
      id: 'demo-pond-3',
      name: 'Demo Pond 3',
      species: 'shrimp',
      stockValueInr: 240000,
      offsetMinutes: 11,
      tanFn: (i) =>
        i <= 36 ? 0.15 : 0.15 + 0.9 * Math.pow((i - 36) / 35, 2),
    },
  ];

  return specs.map((spec) => {
    const readings: Reading[] = [];
    const endTime = now - spec.offsetMinutes * 60_000;

    for (let i = 0; i < 72; i++) {
      const phase = (2 * Math.PI * (((i + 15) % 24) - 9)) / 24;
      const ph = round(7.9 + 0.35 * Math.sin(phase) + noise(), 2);
      const temp = round(29.5 + 2 * Math.sin(phase) + noise(), 2);
      const tan = round(Math.max(0.01, spec.tanFn(i) + noise()), 3);
      const time = endTime - (71 - i) * 3_600_000;
      const nh3 = calculateNH3(tan, ph, temp);
      const trend = compute6HourNH3Trend(readings, tan, ph, temp, time);

      readings.push({ tan, ph, temp, nh3, trend, time });
    }

    return {
      id: spec.id,
      name: spec.name,
      species: spec.species,
      stockValueInr: spec.stockValueInr,
      readings,
    };
  });
}

export function formatRupees(amount: number): string {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }
}
