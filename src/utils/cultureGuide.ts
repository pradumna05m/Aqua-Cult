import type { FeedLogEntry, Species } from '../types';
import { getTodayDateInputValue } from './species';

export const PREPARE_TASK_IDS = [
  'dry_sun',
  'remove_sludge',
  'apply_lime',
  'fill_filter',
  'prepare_water',
  'test_aerators',
  'test_before_stock',
  'acclimatise',
  'stock_morning',
] as const;

export type PrepareTaskId = (typeof PREPARE_TASK_IDS)[number];

export interface FeedRateSpec {
  minPct: number;
  maxPct: number;
  midpointPct: number;
  mealsRangeLabel: string;
  mealsPerDay: number;
  scheduleTimes: readonly string[];
}

const FISH_MEAL_TIMES = ['07:00 AM', '05:00 PM'] as const;
const SHRIMP_MEAL_TIMES = ['06:30 AM', '11:00 AM', '03:30 PM', '07:30 PM'] as const;

export function getFeedRateSpec(species: Species, avgWeightG: number): FeedRateSpec {
  const w = Math.max(0, avgWeightG);

  if (species === 'fish') {
    let minPct = 1;
    let maxPct = 2;
    if (w < 20) {
      minPct = 5;
      maxPct = 6;
    } else if (w <= 100) {
      minPct = 3;
      maxPct = 4;
    } else if (w <= 300) {
      minPct = 2;
      maxPct = 3;
    } else {
      minPct = 1;
      maxPct = 2;
    }

    return {
      minPct,
      maxPct,
      midpointPct: (minPct + maxPct) / 2,
      mealsRangeLabel: '2–3',
      mealsPerDay: FISH_MEAL_TIMES.length,
      scheduleTimes: FISH_MEAL_TIMES,
    };
  }

  let minPct = 2;
  let maxPct = 2.5;
  if (w < 1) {
    minPct = 8;
    maxPct = 10;
  } else if (w <= 5) {
    minPct = 5;
    maxPct = 6;
  } else if (w <= 10) {
    minPct = 3;
    maxPct = 4;
  } else if (w <= 20) {
    minPct = 2.5;
    maxPct = 3;
  } else {
    minPct = 2;
    maxPct = 2.5;
  }

  return {
    minPct,
    maxPct,
    midpointPct: (minPct + maxPct) / 2,
    mealsRangeLabel: '3–4',
    mealsPerDay: SHRIMP_MEAL_TIMES.length,
    scheduleTimes: SHRIMP_MEAL_TIMES,
  };
}

export interface FeedCalculationResult {
  spec: FeedRateSpec;
  survivingAnimals: number;
  biomassKg: number;
  totalFeedKg: number;
  gramsPerMeal: number;
}

export function calculateDailyFeed(
  species: Species,
  animalCount: number,
  avgWeightG: number,
  survivalPct: number
): FeedCalculationResult {
  const spec = getFeedRateSpec(species, avgWeightG);
  const safeCount = Math.max(0, animalCount);
  const safeWeight = Math.max(0, avgWeightG);
  const safeSurvival = Math.min(100, Math.max(0, survivalPct));

  const survivingAnimals = safeCount * (safeSurvival / 100);
  const biomassGrams = survivingAnimals * safeWeight;
  const biomassKg = biomassGrams / 1000;
  const totalFeedGrams = biomassGrams * (spec.midpointPct / 100);
  const totalFeedKg = totalFeedGrams / 1000;
  const gramsPerMeal = totalFeedGrams / spec.mealsPerDay;

  return {
    spec,
    survivingAnimals,
    biomassKg,
    totalFeedKg,
    gramsPerMeal,
  };
}

export function getPondPrepareProgress(
  prepChecklist?: Record<string, boolean>
): {
  completedCount: number;
  totalCount: number;
  percent: number;
  remainingIds: PrepareTaskId[];
} {
  const map = prepChecklist ?? {};
  const remainingIds = PREPARE_TASK_IDS.filter((id) => !map[id]);
  const totalCount = PREPARE_TASK_IDS.length;
  const completedCount = totalCount - remainingIds.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percent,
    remainingIds,
  };
}

export interface SevenDayFeedBar {
  date: string;
  shortLabel: string;
  kg: number | null;
}

export function buildSevenDayFeedSeries(
  feedLogs?: FeedLogEntry[],
  locale = 'en-IN'
): SevenDayFeedBar[] {
  const byDate = new Map<string, number>();
  for (const item of feedLogs ?? []) {
    byDate.set(item.date, item.kg);
  }

  const todayStr = getTodayDateInputValue();
  const [y, m, d] = todayStr.split('-').map(Number);
  const base = new Date(y, (m || 1) - 1, d || 1);

  const series: SevenDayFeedBar[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const dt = new Date(base);
    dt.setDate(base.getDate() - offset);
    const yyyy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    const key = `${yyyy}-${mm}-${dd}`;
    let shortLabel = `${dd}/${mm}`;
    try {
      shortLabel = dt.toLocaleDateString(locale, { weekday: 'short' });
    } catch {
      shortLabel = `${dd}/${mm}`;
    }

    series.push({
      date: key,
      shortLabel,
      kg: byDate.has(key) ? byDate.get(key)! : null,
    });
  }

  return series;
}
