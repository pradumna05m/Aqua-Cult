export type Language = 'en' | 'hi' | 'kn';

export type ThemeMode = 'light' | 'dark';

export type Species = 'shrimp' | 'fish';

export type PondStatus = 'safe' | 'watch' | 'danger';

export type TabId = 'home' | 'reading' | 'alerts' | 'profile';

export type FarmType = 'fish' | 'shrimp' | 'both';

export type CultureSystem = 'earthen' | 'biofloc' | 'ras' | 'cage_tank';

export type WaterTestMethod =
  | 'liquid_kit'
  | 'test_strips'
  | 'digital_meter'
  | 'none_yet';

export type PondSizeUnit = 'm2' | 'acres';

export type PondStage = 'growing' | 'preparing';

export type HomeMode = 'monitor' | 'culture';

export interface FeedLogEntry {
  date: string; // YYYY-MM-DD
  kg: number;
  animalCount: number;
  avgWeightG: number;
  survivalPct: number;
  updatedAt: number;
}

export interface FeedCalcState {
  animalCount?: number;
  avgWeightG?: number;
  survivalPct?: number;
}

export type CulturedSpeciesId =
  | 'rohu'
  | 'catla'
  | 'mrigal'
  | 'tilapia'
  | 'pangasius'
  | 'catfish'
  | 'common_carp'
  | 'fish_other'
  | 'vannamei'
  | 'black_tiger'
  | 'giant_prawn'
  | 'shrimp_other';

export interface LocalAccount {
  fullName: string;
  mobile: string;
  pinSalt: string;
  pinHash: string;
  createdAt: number;
}

export interface Reading {
  tan: number;   // Total Ammonia Nitrogen (mg/L)
  ph: number;    // pH (0 - 14)
  temp: number;  // Temperature (°C)
  nh3: number;   // Calculated toxic NH3 (mg/L)
  trend: number; // 6-hour NH3 trend (mg/L)
  time: number;  // Unix timestamp in ms
}

export interface StoredReading extends Reading {
  pondId: string;
}

export interface StoredAlert {
  pondId: string;
  acknowledgedAt: number;
}

export interface Pond {
  id: string;
  name: string;
  species: Species;
  speciesId?: CulturedSpeciesId;
  stockValueInr: number;
  pondSize?: number;
  pondSizeUnit?: PondSizeUnit;
  stage?: PondStage;
  stockingDate?: string; // YYYY-MM-DD
  animalCount?: number;
  state?: string;
  district?: string;
  village?: string;
  locationLabel?: string;
  latitude?: number;
  longitude?: number;
  lastWeatherTemp?: number;
  lastWeatherAt?: number;
  prepChecklist?: Record<string, boolean>;
  feedLogs?: FeedLogEntry[];
  feedCalcState?: FeedCalcState;
  readings: Reading[];
  acknowledgedAt?: number;
}

export interface ProfileState {
  farmerName: string;
  mobile: string;
  state: string;
  district: string;
  village: string;
  location: string;
}

export interface FarmState {
  farmName: string;
  farmType: FarmType;
  cultureSystem: CultureSystem;
  pondCount: number;
  waterTestMethod: WaterTestMethod;
  culturedSpecies: CulturedSpeciesId[];
}

export interface WalkthroughChecklist {
  hasAmmoniaKit: boolean;
  hasPhTest: boolean;
  willGetSoon: boolean;
}

export interface SettingsState {
  language: Language;
  theme: ThemeMode;
  introSeen: boolean;
  farmSetupCompleted: boolean;
  setupStep: 1 | 2 | 3;
  homeMode: HomeMode;
  prepChecklist: WalkthroughChecklist;
  heroImageDataUrl?: string;
}

export interface AppData {
  profile: ProfileState;
  farm: FarmState;
  ponds: Pond[];
  readings: StoredReading[];
  alerts: StoredAlert[];
  settings: SettingsState;
  accounts: LocalAccount[];
  activeMobile: string | null;
}
