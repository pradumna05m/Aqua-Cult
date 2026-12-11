import type { CulturedSpeciesId, FarmType, Species } from '../types';

export interface SpeciesCatalogEntry {
  id: CulturedSpeciesId;
  group: Species; // 'fish' | 'shrimp' (prawns count as 'shrimp')
}

export const FISH_SPECIES_LIST: readonly SpeciesCatalogEntry[] = [
  { id: 'rohu', group: 'fish' },
  { id: 'catla', group: 'fish' },
  { id: 'mrigal', group: 'fish' },
  { id: 'tilapia', group: 'fish' },
  { id: 'pangasius', group: 'fish' },
  { id: 'catfish', group: 'fish' },
  { id: 'common_carp', group: 'fish' },
  { id: 'fish_other', group: 'fish' },
];

export const SHRIMP_SPECIES_LIST: readonly SpeciesCatalogEntry[] = [
  { id: 'vannamei', group: 'shrimp' },
  { id: 'black_tiger', group: 'shrimp' },
  { id: 'giant_prawn', group: 'shrimp' },
  { id: 'shrimp_other', group: 'shrimp' },
];

export const ALL_SPECIES_CATALOG: readonly SpeciesCatalogEntry[] = [
  ...FISH_SPECIES_LIST,
  ...SHRIMP_SPECIES_LIST,
];

export const SUGGESTED_STATES: readonly string[] = [
  'Karnataka',
  'Andhra Pradesh',
  'Tamil Nadu',
  'Kerala',
  'West Bengal',
  'Odisha',
  'Gujarat',
  'Maharashtra',
];

export function getSpeciesGroup(speciesId: CulturedSpeciesId): Species {
  const found = ALL_SPECIES_CATALOG.find((item) => item.id === speciesId);
  return found ? found.group : 'shrimp';
}

export function getAllowedSpeciesForFarmType(
  farmType: FarmType
): readonly SpeciesCatalogEntry[] {
  if (farmType === 'fish') return FISH_SPECIES_LIST;
  if (farmType === 'shrimp') return SHRIMP_SPECIES_LIST;
  return ALL_SPECIES_CATALOG;
}

export function getTodayDateInputValue(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function calculatePondAgeDays(stockingDate?: string): number | null {
  if (!stockingDate) return null;
  const parts = stockingDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return null;
  }
  const [year, month, day] = parts;
  const stockedAt = new Date(year, month - 1, day).getTime();
  if (!Number.isFinite(stockedAt)) return null;
  const now = new Date();
  const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();
  const diffDays = Math.floor((todayMidnight - stockedAt) / 86_400_000);
  return Math.max(0, diffDays);
}
