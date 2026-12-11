import type {
  AppData,
  CulturedSpeciesId,
  FarmState,
  FeedCalcState,
  FeedLogEntry,
  LocalAccount,
  Pond,
  ProfileState,
  Reading,
  SettingsState,
  StoredAlert,
  StoredReading,
} from '../types';
import { calculateNH3 } from './ammonia';
import { ALL_SPECIES_CATALOG, getSpeciesGroup } from './species';

export const STORAGE_KEY = 'aquacult.v2';

const VALID_SPECIES_IDS = new Set<string>(
  ALL_SPECIES_CATALOG.map((item) => item.id)
);

export function getDefaultAppData(): AppData {
  return {
    profile: {
      farmerName: '',
      mobile: '',
      state: '',
      district: '',
      village: '',
      location: '',
    },
    farm: {
      farmName: '',
      farmType: 'shrimp',
      cultureSystem: 'earthen',
      pondCount: 1,
      waterTestMethod: 'liquid_kit',
      culturedSpecies: [],
    },
    ponds: [],
    readings: [],
    alerts: [],
    settings: {
      language: 'en',
      theme: 'light',
      introSeen: false,
      farmSetupCompleted: false,
      setupStep: 1,
      homeMode: 'monitor',
      prepChecklist: {
        hasAmmoniaKit: false,
        hasPhTest: false,
        willGetSoon: false,
      },
    },
    accounts: [],
    activeMobile: null,
  };
}

function sanitizeReading(raw: unknown): Reading | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<Reading>;
  const tan = Number(r.tan);
  const ph = Number(r.ph);
  const temp = Number(r.temp);
  const time = Number(r.time);

  if (
    !Number.isFinite(tan) ||
    tan < 0 ||
    tan > 20 ||
    !Number.isFinite(ph) ||
    ph < 4 ||
    ph > 11 ||
    !Number.isFinite(temp) ||
    temp < 0 ||
    temp > 45 ||
    !Number.isFinite(time) ||
    time <= 0
  ) {
    return null;
  }

  const nh3 =
    typeof r.nh3 === 'number' && Number.isFinite(r.nh3) && r.nh3 >= 0
      ? r.nh3
      : calculateNH3(tan, ph, temp);

  const trend =
    typeof r.trend === 'number' && Number.isFinite(r.trend) ? r.trend : 0;

  return { tan, ph, temp, nh3, trend, time };
}

function sanitizePond(raw: unknown): Pond | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Partial<Pond>;
  const name = typeof p.name === 'string' ? p.name.trim() : '';
  const id = typeof p.id === 'string' && p.id.trim() ? p.id.trim() : '';
  if (!id || !name) return null;

  const speciesId =
    typeof p.speciesId === 'string' && VALID_SPECIES_IDS.has(p.speciesId)
      ? (p.speciesId as CulturedSpeciesId)
      : undefined;

  const species =
    p.species === 'fish' || p.species === 'shrimp'
      ? p.species
      : speciesId
      ? getSpeciesGroup(speciesId)
      : 'shrimp';

  const stockValueInr =
    typeof p.stockValueInr === 'number' &&
    Number.isFinite(p.stockValueInr) &&
    p.stockValueInr >= 0
      ? Math.round(p.stockValueInr)
      : 0;

  const rawReadings = Array.isArray(p.readings) ? p.readings : [];
  const readingMap = new Map<number, Reading>();
  for (const item of rawReadings) {
    const valid = sanitizeReading(item);
    if (valid) {
      readingMap.set(valid.time, valid);
    }
  }
  const readings = Array.from(readingMap.values()).sort((a, b) => a.time - b.time);

  const pondSize =
    typeof p.pondSize === 'number' && Number.isFinite(p.pondSize) && p.pondSize > 0
      ? p.pondSize
      : undefined;
  const pondSizeUnit =
    pondSize !== undefined && (p.pondSizeUnit === 'm2' || p.pondSizeUnit === 'acres')
      ? p.pondSizeUnit
      : pondSize !== undefined
      ? 'm2'
      : undefined;

  const stockingDate =
    typeof p.stockingDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.stockingDate)
      ? p.stockingDate
      : undefined;

  const animalCount =
    typeof p.animalCount === 'number' &&
    Number.isFinite(p.animalCount) &&
    p.animalCount >= 0
      ? Math.round(p.animalCount)
      : undefined;

  const acknowledgedAt =
    typeof p.acknowledgedAt === 'number' && Number.isFinite(p.acknowledgedAt)
      ? p.acknowledgedAt
      : undefined;

  const stage =
    p.stage === 'growing' || p.stage === 'preparing' ? p.stage : undefined;

  const state =
    typeof p.state === 'string' && p.state.trim() ? p.state.trim() : undefined;
  const district =
    typeof p.district === 'string' && p.district.trim()
      ? p.district.trim()
      : undefined;
  const village =
    typeof p.village === 'string' && p.village.trim()
      ? p.village.trim()
      : undefined;
  const locationLabel =
    typeof p.locationLabel === 'string' && p.locationLabel.trim()
      ? p.locationLabel.trim()
      : undefined;

  const latitude =
    typeof p.latitude === 'number' &&
    Number.isFinite(p.latitude) &&
    p.latitude >= -90 &&
    p.latitude <= 90
      ? p.latitude
      : undefined;
  const longitude =
    typeof p.longitude === 'number' &&
    Number.isFinite(p.longitude) &&
    p.longitude >= -180 &&
    p.longitude <= 180
      ? p.longitude
      : undefined;

  const lastWeatherTemp =
    typeof p.lastWeatherTemp === 'number' &&
    Number.isFinite(p.lastWeatherTemp) &&
    p.lastWeatherTemp >= -10 &&
    p.lastWeatherTemp <= 60
      ? p.lastWeatherTemp
      : undefined;
  const lastWeatherAt =
    typeof p.lastWeatherAt === 'number' && Number.isFinite(p.lastWeatherAt)
      ? p.lastWeatherAt
      : undefined;

  let prepChecklist: Record<string, boolean> | undefined;
  if (p.prepChecklist && typeof p.prepChecklist === 'object') {
    const cleanChecklist: Record<string, boolean> = {};
    for (const [key, val] of Object.entries(p.prepChecklist)) {
      if (typeof key === 'string' && val === true) {
        cleanChecklist[key] = true;
      }
    }
    prepChecklist = cleanChecklist;
  }

  let feedLogs: FeedLogEntry[] | undefined;
  if (Array.isArray(p.feedLogs)) {
    const byDate = new Map<string, FeedLogEntry>();
    for (const item of p.feedLogs) {
      if (!item || typeof item !== 'object') continue;
      const entry = item as Partial<FeedLogEntry>;
      if (
        typeof entry.date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
        typeof entry.kg === 'number' &&
        Number.isFinite(entry.kg) &&
        entry.kg >= 0
      ) {
        byDate.set(entry.date, {
          date: entry.date,
          kg: Number(entry.kg),
          animalCount:
            typeof entry.animalCount === 'number' && Number.isFinite(entry.animalCount)
              ? Math.max(0, Math.round(entry.animalCount))
              : 0,
          avgWeightG:
            typeof entry.avgWeightG === 'number' && Number.isFinite(entry.avgWeightG)
              ? Math.max(0, Number(entry.avgWeightG))
              : 0,
          survivalPct:
            typeof entry.survivalPct === 'number' && Number.isFinite(entry.survivalPct)
              ? Math.min(100, Math.max(1, Number(entry.survivalPct)))
              : 85,
          updatedAt:
            typeof entry.updatedAt === 'number' && Number.isFinite(entry.updatedAt)
              ? entry.updatedAt
              : Date.now(),
        });
      }
    }
    feedLogs = Array.from(byDate.values()).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }

  let feedCalcState: FeedCalcState | undefined;
  if (p.feedCalcState && typeof p.feedCalcState === 'object') {
    const fc = p.feedCalcState as Partial<FeedCalcState>;
    feedCalcState = {
      animalCount:
        typeof fc.animalCount === 'number' && Number.isFinite(fc.animalCount) && fc.animalCount > 0
          ? Math.round(fc.animalCount)
          : undefined,
      avgWeightG:
        typeof fc.avgWeightG === 'number' && Number.isFinite(fc.avgWeightG) && fc.avgWeightG > 0
          ? fc.avgWeightG
          : undefined,
      survivalPct:
        typeof fc.survivalPct === 'number' &&
        Number.isFinite(fc.survivalPct) &&
        fc.survivalPct >= 1 &&
        fc.survivalPct <= 100
          ? fc.survivalPct
          : undefined,
    };
  }

  return {
    id,
    name,
    species,
    speciesId,
    stockValueInr,
    pondSize,
    pondSizeUnit,
    stage,
    stockingDate,
    animalCount,
    state,
    district,
    village,
    locationLabel,
    latitude,
    longitude,
    lastWeatherTemp,
    lastWeatherAt,
    prepChecklist,
    feedLogs,
    feedCalcState,
    readings,
    acknowledgedAt,
  };
}

function sanitizeAccounts(raw: unknown): LocalAccount[] {
  if (!Array.isArray(raw)) return [];
  const valid: LocalAccount[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<LocalAccount>;
    if (
      typeof obj.fullName === 'string' &&
      typeof obj.mobile === 'string' &&
      typeof obj.pinSalt === 'string' &&
      typeof obj.pinHash === 'string'
    ) {
      valid.push({
        fullName: obj.fullName,
        mobile: obj.mobile,
        pinSalt: obj.pinSalt,
        pinHash: obj.pinHash,
        createdAt: typeof obj.createdAt === 'number' ? obj.createdAt : Date.now(),
      });
    }
  }
  return valid;
}

function sanitizeProfile(raw: unknown): ProfileState {
  const defaults = getDefaultAppData().profile;
  if (!raw || typeof raw !== 'object') return defaults;
  const r = raw as Partial<ProfileState>;
  return {
    farmerName: typeof r.farmerName === 'string' ? r.farmerName : '',
    mobile: typeof r.mobile === 'string' ? r.mobile : '',
    state: typeof r.state === 'string' ? r.state : '',
    district: typeof r.district === 'string' ? r.district : '',
    village: typeof r.village === 'string' ? r.village : '',
    location: typeof r.location === 'string' ? r.location : '',
  };
}

function sanitizeFarm(rawFarm: unknown, legacyProfile?: unknown): FarmState {
  const defaults = getDefaultAppData().farm;
  const src = (
    rawFarm && typeof rawFarm === 'object'
      ? rawFarm
      : legacyProfile && typeof legacyProfile === 'object'
      ? legacyProfile
      : {}
  ) as Partial<FarmState>;

  return {
    farmName: typeof src.farmName === 'string' ? src.farmName : '',
    farmType:
      src.farmType === 'fish' ||
      src.farmType === 'shrimp' ||
      src.farmType === 'both'
        ? src.farmType
        : defaults.farmType,
    cultureSystem:
      src.cultureSystem === 'earthen' ||
      src.cultureSystem === 'biofloc' ||
      src.cultureSystem === 'ras' ||
      src.cultureSystem === 'cage_tank'
        ? src.cultureSystem
        : defaults.cultureSystem,
    pondCount:
      typeof src.pondCount === 'number' &&
      Number.isFinite(src.pondCount) &&
      src.pondCount >= 1
        ? Math.round(src.pondCount)
        : defaults.pondCount,
    waterTestMethod:
      src.waterTestMethod === 'liquid_kit' ||
      src.waterTestMethod === 'test_strips' ||
      src.waterTestMethod === 'digital_meter' ||
      src.waterTestMethod === 'none_yet'
        ? src.waterTestMethod
        : defaults.waterTestMethod,
    culturedSpecies: Array.isArray(src.culturedSpecies)
      ? src.culturedSpecies.filter(
          (id): id is CulturedSpeciesId =>
            typeof id === 'string' && VALID_SPECIES_IDS.has(id)
        )
      : defaults.culturedSpecies,
  };
}

function sanitizeSettings(
  rawSettings: unknown,
  legacyRoot?: Record<string, unknown>
): SettingsState {
  const defaults = getDefaultAppData().settings;
  const src = (
    rawSettings && typeof rawSettings === 'object'
      ? rawSettings
      : legacyRoot ?? {}
  ) as Partial<SettingsState>;

  const rawCheck =
    src.prepChecklist && typeof src.prepChecklist === 'object'
      ? src.prepChecklist
      : undefined;

  const heroImageDataUrl =
    typeof src.heroImageDataUrl === 'string' &&
    src.heroImageDataUrl.startsWith('data:image/')
      ? src.heroImageDataUrl
      : undefined;

  return {
    language:
      src.language === 'en' || src.language === 'hi' || src.language === 'kn'
        ? src.language
        : defaults.language,
    theme:
      src.theme === 'dark' || src.theme === 'light'
        ? src.theme
        : defaults.theme,
    introSeen: Boolean(src.introSeen),
    farmSetupCompleted: Boolean(src.farmSetupCompleted),
    setupStep:
      src.setupStep === 1 || src.setupStep === 2 || src.setupStep === 3
        ? src.setupStep
        : 1,
    homeMode:
      src.homeMode === 'culture' || src.homeMode === 'monitor'
        ? src.homeMode
        : defaults.homeMode,
    prepChecklist: {
      hasAmmoniaKit: Boolean(rawCheck?.hasAmmoniaKit),
      hasPhTest: Boolean(rawCheck?.hasPhTest),
      willGetSoon: Boolean(rawCheck?.willGetSoon),
    },
    heroImageDataUrl,
  };
}

export function syncDerivedState(data: AppData): AppData {
  const readings: StoredReading[] = [];
  const alertMap = new Map<string, number>();

  for (const a of data.alerts) {
    if (
      a &&
      typeof a.pondId === 'string' &&
      typeof a.acknowledgedAt === 'number' &&
      Number.isFinite(a.acknowledgedAt)
    ) {
      alertMap.set(a.pondId, a.acknowledgedAt);
    }
  }

  const ponds = data.ponds.map((pond) => {
    const sortedReadings = [...pond.readings].sort((a, b) => a.time - b.time);
    for (const r of sortedReadings) {
      readings.push({ ...r, pondId: pond.id });
    }
    const ack =
      typeof pond.acknowledgedAt === 'number' && Number.isFinite(pond.acknowledgedAt)
        ? pond.acknowledgedAt
        : alertMap.get(pond.id);
    if (ack !== undefined) {
      alertMap.set(pond.id, ack);
    }
    return {
      ...pond,
      readings: sortedReadings,
      acknowledgedAt: ack,
    };
  });

  const pondIds = new Set(ponds.map((p) => p.id));
  const alerts: StoredAlert[] = [];
  for (const [pondId, acknowledgedAt] of alertMap.entries()) {
    if (pondIds.has(pondId)) {
      alerts.push({ pondId, acknowledgedAt });
    }
  }

  return {
    ...data,
    ponds,
    readings,
    alerts,
  };
}

function mergePondsAndReadings(
  targetPonds: Pond[],
  incomingPonds: unknown[],
  incomingStandaloneReadings: unknown[]
): Pond[] {
  const byId = new Map<string, Pond>();
  for (const existing of targetPonds) {
    byId.set(existing.id, { ...existing, readings: [...existing.readings] });
  }

  for (const rawPond of incomingPonds) {
    const valid = sanitizePond(rawPond);
    if (!valid) continue;
    const existing = byId.get(valid.id);
    if (!existing) {
      byId.set(valid.id, valid);
    } else {
      const mergedMap = new Map<number, Reading>();
      for (const r of existing.readings) mergedMap.set(r.time, r);
      for (const r of valid.readings) mergedMap.set(r.time, r);
      existing.readings = Array.from(mergedMap.values()).sort(
        (a, b) => a.time - b.time
      );
    }
  }

  for (const rawSr of incomingStandaloneReadings) {
    if (!rawSr || typeof rawSr !== 'object') continue;
    const obj = rawSr as { pondId?: unknown };
    if (typeof obj.pondId !== 'string') continue;
    const pond = byId.get(obj.pondId);
    if (!pond) continue;
    const validReading = sanitizeReading(rawSr);
    if (!validReading) continue;
    if (!pond.readings.some((r) => r.time === validReading.time)) {
      pond.readings.push(validReading);
      pond.readings.sort((a, b) => a.time - b.time);
    }
  }

  return Array.from(byId.values());
}

function findOlderAquacultKeys(): string[] {
  const oldKeys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k || k === STORAGE_KEY) continue;
    const lower = k.toLowerCase();
    if (lower.includes('aquacult') || lower.includes('aqua_cult')) {
      oldKeys.push(k);
    }
  }
  return oldKeys;
}

// One-time fresh start: removes demo ponds left in this browser by earlier builds.
// (The flag key deliberately avoids the word "aquacult" so the legacy-key sweep never deletes it.)
const FRESH_START_FLAG = 'ac-fresh-start-1';

function purgeDemoPondsOnce(state: AppData): AppData {
  try {
    if (window.localStorage.getItem(FRESH_START_FLAG)) return state;
    window.localStorage.setItem(FRESH_START_FLAG, '1');
  } catch {
    return state;
  }
  const isDemo = (id: string) => id.startsWith('demo-pond-');
  return {
    ...state,
    ponds: state.ponds.filter((p) => !isDemo(p.id)),
    alerts: state.alerts.filter((a) => !isDemo(a.pondId)),
  };
}

export function loadAppData(): AppData {
  try {
    const defaults = getDefaultAppData();
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    let state: AppData = defaults;
    let hadV2 = false;

    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        hadV2 = true;
        const rawPonds = Array.isArray(parsed.ponds) ? parsed.ponds : [];
        const rawReadings = Array.isArray(parsed.readings) ? parsed.readings : [];
        const ponds = mergePondsAndReadings([], rawPonds, rawReadings);
        const accounts = sanitizeAccounts(parsed.accounts);
        const activeMobile =
          typeof parsed.activeMobile === 'string' &&
          accounts.some((a) => a.mobile === parsed.activeMobile)
            ? parsed.activeMobile
            : null;
        const rawAlerts = Array.isArray(parsed.alerts)
          ? (parsed.alerts as StoredAlert[])
          : [];

        state = {
          profile: sanitizeProfile(parsed.profile),
          farm: sanitizeFarm(parsed.farm, parsed.profile),
          ponds,
          readings: [],
          alerts: rawAlerts,
          settings: sanitizeSettings(parsed.settings, parsed),
          accounts,
          activeMobile,
        };
      }
    }

    // Import valid ponds, readings, and legacy state from any older "aquacult" keys, then delete them
    const oldKeys = findOlderAquacultKeys();
    for (const oldKey of oldKeys) {
      try {
        const oldRaw = window.localStorage.getItem(oldKey);
        if (oldRaw) {
          const oldParsed = JSON.parse(oldRaw) as unknown;
          if (Array.isArray(oldParsed)) {
            state.ponds = mergePondsAndReadings(state.ponds, oldParsed, []);
          } else if (oldParsed && typeof oldParsed === 'object') {
            const obj = oldParsed as Record<string, unknown>;
            const oldPonds = Array.isArray(obj.ponds) ? obj.ponds : [];
            const oldReadings = Array.isArray(obj.readings) ? obj.readings : [];
            state.ponds = mergePondsAndReadings(
              state.ponds,
              oldPonds,
              oldReadings
            );

            if (!hadV2) {
              if (obj.profile && typeof obj.profile === 'object') {
                state.profile = sanitizeProfile(obj.profile);
                state.farm = sanitizeFarm(obj.farm, obj.profile);
              } else if (obj.farm && typeof obj.farm === 'object') {
                state.farm = sanitizeFarm(obj.farm);
              }
              const oldAccounts = sanitizeAccounts(obj.accounts);
              if (oldAccounts.length > 0) {
                state.accounts = oldAccounts;
                state.activeMobile =
                  typeof obj.activeMobile === 'string' &&
                  oldAccounts.some((a) => a.mobile === obj.activeMobile)
                    ? obj.activeMobile
                    : null;
              }
              state.settings = sanitizeSettings(obj.settings, obj);
            }
          }
        }
      } catch {
        // Ignore malformed legacy entry safely
      }

      try {
        window.localStorage.removeItem(oldKey);
      } catch {
        // Ignore storage removal errors safely
      }
    }

    state = purgeDemoPondsOnce(state);
    const synced = syncDerivedState(state);
    saveAppData(synced);
    return synced;
  } catch {
    return getDefaultAppData();
  }
}

export function saveAppData(data: AppData): void {
  try {
    const synced = syncDerivedState(data);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(synced));
  } catch {
    // Ignore storage quota / privacy mode errors safely
  }
}

export function resetAllAppData(): AppData {
  try {
    const keysToRemove = [STORAGE_KEY, ...findOlderAquacultKeys()];
    for (const k of keysToRemove) {
      window.localStorage.removeItem(k);
    }
  } catch {
    // Ignore storage removal errors safely
  }
  const fresh = getDefaultAppData();
  saveAppData(fresh);
  return fresh;
}
