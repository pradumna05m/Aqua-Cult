import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Cpu,
  Download,
  ImagePlus,
  LogOut,
  Minus,
  Moon,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trash2,
} from 'lucide-react';
import type {
  CultureSystem,
  CulturedSpeciesId,
  FarmState,
  FarmType,
  Language,
  ProfileState,
  ThemeMode,
  WaterTestMethod,
} from '../types';
import type { Translations } from '../i18n';
import {
  FEATURE_KEYS,
  type FeatureKey,
  type TrainedForest,
} from '../utils/randomForest';
import {
  FISH_SPECIES_LIST,
  SHRIMP_SPECIES_LIST,
  SUGGESTED_STATES,
} from '../utils/species';
import { SectionHeading } from './Icons';

interface ProfileViewProps {
  profile: ProfileState;
  farm: FarmState;
  onSaveProfile: (updates: { profile?: ProfileState; farm?: FarmState }) => void;
  onEditFullProfile: () => void;
  onSignOut: () => void;
  onResetAllData: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  heroImageDataUrl?: string;
  onHeroImageChange: (dataUrl: string | undefined) => void;
  hasSamplePonds: boolean;
  onLoadSamplePonds: () => void;
  onRemoveSamplePonds: () => void;
  forest: TrainedForest | null;
  t: Translations;
}

const CULTURE_SYSTEMS: readonly CultureSystem[] = [
  'earthen',
  'biofloc',
  'ras',
  'cage_tank',
];

const TEST_METHODS: readonly WaterTestMethod[] = [
  'liquid_kit',
  'test_strips',
  'digital_meter',
  'none_yet',
];

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src) {
        reject(new Error('Empty image data'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxWidth = 1280;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export function ProfileView({
  profile,
  farm,
  onSaveProfile,
  onEditFullProfile,
  onSignOut,
  onResetAllData,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  heroImageDataUrl,
  onHeroImageChange,
  hasSamplePonds,
  onLoadSamplePonds,
  onRemoveSamplePonds,
  forest,
  t,
}: ProfileViewProps) {
  // Section 1 edit state (Farmer's details)
  const [editingFarmer, setEditingFarmer] = useState(false);
  const [farmerName, setFarmerName] = useState(profile.farmerName);
  const [stateName, setStateName] = useState(profile.state);
  const [district, setDistrict] = useState(profile.district);
  const [village, setVillage] = useState(profile.village);

  // Section 2 edit state (Farm summary)
  const [editingFarm, setEditingFarm] = useState(false);
  const [farmName, setFarmName] = useState(farm.farmName);
  const [farmType, setFarmType] = useState<FarmType>(farm.farmType);
  const [cultureSystem, setCultureSystem] = useState<CultureSystem>(
    farm.cultureSystem
  );
  const [pondCount, setPondCount] = useState<number>(farm.pondCount || 1);
  const [waterTestMethod, setWaterTestMethod] = useState<WaterTestMethod>(
    farm.waterTestMethod
  );

  // Section 3 edit state (Species)
  const [editingSpecies, setEditingSpecies] = useState(false);
  const [culturedSpecies, setCulturedSpecies] = useState<CulturedSpeciesId[]>(
    farm.culturedSpecies
  );

  const [savedNotice, setSavedNotice] = useState(false);
  const [sampleNotice, setSampleNotice] = useState<'loaded' | 'removed' | null>(
    null
  );
  const [modelOpen, setModelOpen] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const triggerSavedNotice = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleHeroFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onHeroImageChange(dataUrl);
    } catch {
      // Ignore unreadable image files safely
    }
  };

  const startEditFarmer = () => {
    setFarmerName(profile.farmerName);
    setStateName(profile.state);
    setDistrict(profile.district);
    setVillage(profile.village);
    setEditingFarmer(true);
  };

  const saveFarmerSection = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanState = stateName.trim();
    const cleanDistrict = district.trim();
    const cleanVillage = village.trim();
    const loc = [cleanVillage, cleanDistrict, cleanState]
      .filter(Boolean)
      .join(', ');

    onSaveProfile({
      profile: {
        ...profile,
        farmerName: farmerName.trim(),
        state: cleanState,
        district: cleanDistrict,
        village: cleanVillage,
        location: loc,
      },
    });
    setEditingFarmer(false);
    triggerSavedNotice();
  };

  const startEditFarm = () => {
    setFarmName(farm.farmName);
    setFarmType(farm.farmType);
    setCultureSystem(farm.cultureSystem);
    setPondCount(Math.max(1, farm.pondCount || 1));
    setWaterTestMethod(farm.waterTestMethod);
    setEditingFarm(true);
  };

  const saveFarmSection = (e: React.FormEvent) => {
    e.preventDefault();
    const allowedIds = new Set(
      (farmType === 'fish'
        ? FISH_SPECIES_LIST
        : farmType === 'shrimp'
        ? SHRIMP_SPECIES_LIST
        : [...FISH_SPECIES_LIST, ...SHRIMP_SPECIES_LIST]
      ).map((item) => item.id)
    );
    const filteredSpecies = farm.culturedSpecies.filter((id) =>
      allowedIds.has(id)
    );

    onSaveProfile({
      farm: {
        ...farm,
        farmName: farmName.trim(),
        farmType,
        cultureSystem,
        pondCount: Math.max(1, pondCount),
        waterTestMethod,
        culturedSpecies: filteredSpecies,
      },
    });
    setCulturedSpecies(filteredSpecies);
    setEditingFarm(false);
    triggerSavedNotice();
  };

  const startEditSpecies = () => {
    setCulturedSpecies(farm.culturedSpecies);
    setEditingSpecies(true);
  };

  const toggleSpecies = (id: CulturedSpeciesId) => {
    setCulturedSpecies((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const saveSpeciesSection = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      farm: {
        ...farm,
        culturedSpecies,
      },
    });
    setEditingSpecies(false);
    triggerSavedNotice();
  };

  const handleLoadSample = () => {
    onLoadSamplePonds();
    setSampleNotice('loaded');
    window.setTimeout(() => setSampleNotice(null), 2400);
  };

  const handleRemoveSample = () => {
    onRemoveSamplePonds();
    setSampleNotice('removed');
    window.setTimeout(() => setSampleNotice(null), 2400);
  };

  const cardCls = 'glass-card p-4';
  const editPillCls =
    'min-h-[44px] px-3.5 rounded-full glass-subcard text-[#19d3da] hover:text-[#f2fbfd] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer';
  const selectedChipCls =
    'bg-[#19d3da] text-[#031a2b] border-[#19d3da] font-bold shadow-[0_6px_16px_rgba(25,211,218,0.28)]';
  const unselectedChipCls =
    'glass-subcard text-[#cfeaf0] border-white/18 hover:border-white/32 hover:text-[#f2fbfd]';

  const metrics = forest?.metrics ?? null;
  const sortedFeatures: Array<{ key: FeatureKey; value: number }> = metrics
    ? [...FEATURE_KEYS]
        .map((key) => ({ key, value: metrics.featureImportance[key] }))
        .sort((a, b) => b.value - a.value)
    : [];

  const maxImportance =
    sortedFeatures.length > 0 ? Math.max(sortedFeatures[0].value, 0.01) : 1;

  const classLabels = [t.status.safe, t.status.watch, t.status.danger] as const;

  const formattedLocation =
    [profile.village, profile.district, profile.state]
      .filter(Boolean)
      .join(', ') ||
    profile.location ||
    t.profile.notSet;

  const showFishGroup =
    farm.farmType === 'fish' || farm.farmType === 'both';
  const showShrimpGroup =
    farm.farmType === 'shrimp' || farm.farmType === 'both';

  return (
    <section className="stagger-children space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <SectionHeading title={t.profile.title} />
          <p className="text-xs text-[#cfeaf0] mt-1">
            {t.profile.subtitle}
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#2ee6a6]/16 border border-[#2ee6a6]/35 text-[#2ee6a6] px-3 py-1.5 text-xs font-bold shrink-0">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.profile.profileSaved}</span>
          </span>
        )}
      </div>

      {/* Account actions: Edit profile & Sign out */}
      <div className={`${cardCls} space-y-3`}>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base font-extrabold text-[#f2fbfd] truncate font-display">
              {profile.farmerName || t.profile.notSet}
            </p>
            <p className="text-xs text-[#cfeaf0] tabular-nums mt-0.5">
              {profile.mobile
                ? `${t.profile.mobileLabel}: ${profile.mobile}`
                : t.profile.signedInNote}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onEditFullProfile}
            className="btn-primary-aqua min-h-[48px] px-4 text-xs inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.profile.editProfile}</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="min-h-[48px] px-4 rounded-[18px] border border-white/22 bg-white/8 hover:bg-white/14 text-[#f2fbfd] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.profile.signOut}</span>
          </button>
        </div>

        <p className="text-[11px] text-[#cfeaf0] flex items-center gap-1.5">
          <ShieldCheck
            className="w-3.5 h-3.5 text-[#2ee6a6] shrink-0"
            aria-hidden="true"
          />
          <span>{t.profile.signedInNote}</span>
        </p>
      </div>

      {/* Section 1: Farmer's details */}
      <div className={`${cardCls} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#f2fbfd] font-display">
            {t.profile.farmerSection}
          </h3>
          {!editingFarmer && (
            <button
              type="button"
              onClick={startEditFarmer}
              className={editPillCls}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.profile.edit}</span>
            </button>
          )}
        </div>

        {!editingFarmer ? (
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.profile.farmerName}</dt>
              <dd className="font-bold text-[#f2fbfd] mt-0.5 truncate">
                {profile.farmerName || t.profile.notSet}
              </dd>
            </div>
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.profile.mobileLabel}</dt>
              <dd className="font-bold tabular-nums text-[#f2fbfd] mt-0.5 truncate">
                {profile.mobile || t.profile.notSet}
              </dd>
            </div>
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.profile.stateDistrictLabel}</dt>
              <dd className="font-bold text-[#f2fbfd] mt-0.5 line-clamp-2">
                {formattedLocation}
              </dd>
            </div>
          </dl>
        ) : (
          <form onSubmit={saveFarmerSection} className="space-y-3">
            <div>
              <label
                htmlFor="profile-farmer-name"
                className="block text-xs font-medium text-[#cfeaf0] mb-1"
              >
                {t.profile.farmerName}
              </label>
              <input
                id="profile-farmer-name"
                type="text"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="profile-state"
                  className="block text-xs font-medium text-[#cfeaf0] mb-1"
                >
                  {t.farmSetup.stateLabel}
                </label>
                <input
                  id="profile-state"
                  type="text"
                  list="profile-states-list"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl glass-input text-sm"
                />
                <datalist id="profile-states-list">
                  {SUGGESTED_STATES.map((st) => (
                    <option key={st} value={st} />
                  ))}
                </datalist>
              </div>
              <div>
                <label
                  htmlFor="profile-district"
                  className="block text-xs font-medium text-[#cfeaf0] mb-1"
                >
                  {t.farmSetup.districtLabel}
                </label>
                <input
                  id="profile-district"
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-village"
                className="block text-xs font-medium text-[#cfeaf0] mb-1"
              >
                {t.farmSetup.villageLabel}
              </label>
              <input
                id="profile-village"
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingFarmer(false)}
                className="min-h-[44px] rounded-[14px] border border-white/22 bg-white/8 text-xs font-semibold text-[#f2fbfd] hover:bg-white/14 cursor-pointer"
              >
                {t.profile.cancel}
              </button>
              <button
                type="submit"
                className="btn-primary-aqua min-h-[44px] text-xs cursor-pointer"
              >
                {t.profile.save}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Section 2: Farm summary */}
      <div className={`${cardCls} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#f2fbfd] font-display">
            {t.profile.farmSummarySection}
          </h3>
          {!editingFarm && (
            <button
              type="button"
              onClick={startEditFarm}
              className={editPillCls}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.profile.edit}</span>
            </button>
          )}
        </div>

        {!editingFarm ? (
          <dl className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.farmSetup.whatDoYouFarm}</dt>
              <dd className="font-bold text-[#f2fbfd] mt-0.5">
                {t.farmSetup.farmTypes[farm.farmType]}
              </dd>
            </div>
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">
                {t.farmSetup.cultureSystemLabel}
              </dt>
              <dd className="font-bold text-[#f2fbfd] mt-0.5">
                {t.farmSetup.cultureSystems[farm.cultureSystem]}
              </dd>
            </div>
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.farmSetup.numberOfPonds}</dt>
              <dd className="font-bold tabular-nums text-[#f2fbfd] mt-0.5">
                {t.profile.pondsUnit(farm.pondCount || 1)}
              </dd>
            </div>
            <div className="rounded-2xl glass-subcard p-3">
              <dt className="text-[#cfeaf0]">{t.farmSetup.howTestWater}</dt>
              <dd className="font-bold text-[#f2fbfd] mt-0.5">
                {t.farmSetup.testMethods[farm.waterTestMethod]}
              </dd>
            </div>
          </dl>
        ) : (
          <form onSubmit={saveFarmSection} className="space-y-3.5">
            <div>
              <label
                htmlFor="profile-farm-name"
                className="block text-xs font-medium text-[#cfeaf0] mb-1"
              >
                {t.profile.farmName}
              </label>
              <input
                id="profile-farm-name"
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#cfeaf0] mb-1.5">
                {t.farmSetup.whatDoYouFarm}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['fish', 'shrimp', 'both'] as const).map((ft) => (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => setFarmType(ft)}
                    className={`min-h-[44px] rounded-full border text-xs font-semibold cursor-pointer ${
                      farmType === ft ? selectedChipCls : unselectedChipCls
                    }`}
                  >
                    {t.farmSetup.farmTypes[ft]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#cfeaf0] mb-1.5">
                {t.farmSetup.cultureSystemLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CULTURE_SYSTEMS.map((cs) => (
                  <button
                    key={cs}
                    type="button"
                    onClick={() => setCultureSystem(cs)}
                    className={`min-h-[44px] px-3.5 rounded-full border text-xs font-semibold cursor-pointer ${
                      cultureSystem === cs ? selectedChipCls : unselectedChipCls
                    }`}
                  >
                    {t.farmSetup.cultureSystems[cs]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl glass-subcard px-3.5 py-2.5">
              <span className="text-xs font-semibold text-[#f2fbfd]">
                {t.farmSetup.numberOfPonds}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPondCount((n) => Math.max(1, n - 1))}
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/10 text-[#f2fbfd] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[28px] text-center text-sm font-extrabold tabular-nums text-[#f2fbfd]">
                  {pondCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPondCount((n) => Math.min(99, n + 1))}
                  className="w-11 h-11 rounded-full bg-[#19d3da] text-[#031a2b] flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#cfeaf0] mb-1.5">
                {t.farmSetup.howTestWater}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TEST_METHODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setWaterTestMethod(m)}
                    className={`min-h-[44px] px-3.5 rounded-full border text-xs font-semibold cursor-pointer ${
                      waterTestMethod === m ? selectedChipCls : unselectedChipCls
                    }`}
                  >
                    {t.farmSetup.testMethods[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingFarm(false)}
                className="min-h-[44px] rounded-[14px] border border-white/22 bg-white/8 text-xs font-semibold text-[#f2fbfd] cursor-pointer"
              >
                {t.profile.cancel}
              </button>
              <button
                type="submit"
                className="btn-primary-aqua min-h-[44px] text-xs cursor-pointer"
              >
                {t.profile.save}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Section 3: Species you grow */}
      <div className={`${cardCls} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#f2fbfd] font-display">
            {t.profile.speciesSection}
          </h3>
          {!editingSpecies && (
            <button
              type="button"
              onClick={startEditSpecies}
              className={editPillCls}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.profile.edit}</span>
            </button>
          )}
        </div>

        {!editingSpecies ? (
          farm.culturedSpecies.length > 0 ? (
            <p className="text-xs font-semibold text-[#f2fbfd] leading-relaxed">
              {farm.culturedSpecies
                .map((id) => t.speciesCatalog.labels[id])
                .join(' · ')}
            </p>
          ) : (
            <p className="text-xs text-[#cfeaf0]">{t.profile.notSet}</p>
          )
        ) : (
          <form onSubmit={saveSpeciesSection} className="space-y-3">
            {showFishGroup && (
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#cfeaf0]">
                  {t.farmSetup.fishGroupTitle}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FISH_SPECIES_LIST.map((sp) => {
                    const selected = culturedSpecies.includes(sp.id);
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => toggleSpecies(sp.id)}
                        className={`min-h-[44px] px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                          selected ? selectedChipCls : unselectedChipCls
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                        <span>{t.speciesCatalog.labels[sp.id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {showShrimpGroup && (
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#cfeaf0]">
                  {t.farmSetup.shrimpGroupTitle}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SHRIMP_SPECIES_LIST.map((sp) => {
                    const selected = culturedSpecies.includes(sp.id);
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => toggleSpecies(sp.id)}
                        className={`min-h-[44px] px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                          selected ? selectedChipCls : unselectedChipCls
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                        <span>{t.speciesCatalog.labels[sp.id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingSpecies(false)}
                className="min-h-[44px] rounded-[14px] border border-white/22 bg-white/8 text-xs font-semibold text-[#f2fbfd] cursor-pointer"
              >
                {t.profile.cancel}
              </button>
              <button
                type="submit"
                className="btn-primary-aqua min-h-[44px] text-xs cursor-pointer"
              >
                {t.profile.save}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Preferences: Language, Theme & Custom Hero Banner */}
      <div className={`${cardCls} space-y-4`}>
        <h3 className="text-xs font-bold text-[#f2fbfd] font-display">
          {t.profile.preferences}
        </h3>

        <div>
          <span className="block text-xs font-medium text-[#cfeaf0] mb-2">
            {t.profile.languageLabel}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'kn', label: 'ಕನ್ನಡ' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLanguageChange(opt.code)}
                className={`min-h-[44px] rounded-full border text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                  language === opt.code ? selectedChipCls : unselectedChipCls
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-[#cfeaf0] mb-2">
            {t.profile.appearanceLabel}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className={`min-h-[44px] rounded-full border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                theme === 'light' ? selectedChipCls : unselectedChipCls
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>{t.profile.lightMode}</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className={`min-h-[44px] rounded-full border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                theme === 'dark' ? selectedChipCls : unselectedChipCls
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>{t.profile.darkMode}</span>
            </button>
          </div>
        </div>

        {/* Custom Home Banner Photo */}
        <div className="pt-2 border-t border-white/14 space-y-2">
          <span className="block text-xs font-medium text-[#cfeaf0]">
            {t.profile.heroImageTitle}
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleHeroFileSelect}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] px-4 rounded-full glass-subcard border border-white/20 text-xs font-semibold text-[#f2fbfd] hover:bg-white/12 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4 text-[#19d3da]" aria-hidden="true" />
              <span>{t.profile.heroImageUpload}</span>
            </button>

            {heroImageDataUrl && (
              <button
                type="button"
                onClick={() => onHeroImageChange(undefined)}
                className="min-h-[44px] px-3.5 rounded-full border border-[#ff5d5d]/45 bg-[#ff5d5d]/14 text-xs font-semibold text-[#ffb3b3] hover:bg-[#ff5d5d]/22 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.profile.heroImageReset}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* NH3 Threshold Reference */}
      <div className={`${cardCls} space-y-2`}>
        <h3 className="text-xs font-bold text-[#f2fbfd] font-display">
          {t.profile.thresholdsTitle}
        </h3>
        <p className="text-xs text-[#cfeaf0] tabular-nums">
          {t.profile.shrimpLimits}
        </p>
        <p className="text-xs text-[#cfeaf0] tabular-nums">
          {t.profile.fishLimits}
        </p>
      </div>

      {/* Collapsible Model Details Card */}
      <div className={cardCls}>
        <button
          type="button"
          onClick={() => setModelOpen((prev) => !prev)}
          aria-expanded={modelOpen}
          className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#19d3da] flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-[#f2fbfd] font-display">
                {t.profile.modelDetails.title}
              </h3>
              <p className="text-[11px] text-[#cfeaf0] tabular-nums truncate">
                {metrics
                  ? `${t.profile.modelDetails.accuracy}: ${(metrics.accuracy * 100).toFixed(1)}% · ${t.profile.modelDetails.treesSummary}`
                  : t.profile.modelDetails.trainingNote}
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#cfeaf0] shrink-0 transition-transform duration-200 ${
              modelOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {modelOpen && (
          <div className="mt-4 pt-3.5 border-t border-white/15 space-y-4">
            {!metrics ? (
              <p className="text-xs text-[#cfeaf0]">
                {t.profile.modelDetails.trainingNote}
              </p>
            ) : (
              <>
                <div className="rounded-2xl glass-subcard p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium text-[#cfeaf0]">
                      {t.profile.modelDetails.accuracy}
                    </div>
                    <div className="text-2xl font-extrabold tabular-nums text-[#19d3da] font-display">
                      {(metrics.accuracy * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-[#cfeaf0] tabular-nums">
                    {t.profile.modelDetails.treesSummary}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#f2fbfd]">
                    {t.profile.modelDetails.importanceTitle}
                  </h4>
                  <div className="space-y-2">
                    {sortedFeatures.map(({ key, value }) => {
                      const pct = Math.round(value * 100);
                      const widthPct = Math.max(
                        4,
                        Math.round((value / maxImportance) * 100)
                      );
                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#cfeaf0]">
                              {t.profile.modelDetails.features[key]}
                            </span>
                            <span className="font-bold tabular-nums text-[#f2fbfd]">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,#19d3da_0%,#1b8fd6_100%)]"
                              style={{ width: `${widthPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <h4 className="font-bold text-[#f2fbfd]">
                      {t.profile.modelDetails.confusionTitle}
                    </h4>
                    <span className="text-[11px] text-[#cfeaf0]">
                      {t.profile.modelDetails.actualLabel} /{' '}
                      {t.profile.modelDetails.predictedLabel}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="text-[#cfeaf0]">
                          <th className="py-1.5 px-2 text-left font-medium" />
                          {classLabels.map((lbl, idx) => (
                            <th
                              key={idx}
                              className="py-1.5 px-2 text-center font-semibold"
                            >
                              {lbl}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {metrics.confusionMatrix.map((row, rIdx) => (
                          <tr key={rIdx} className="border-t border-white/12">
                            <th className="py-2 px-2 text-left font-semibold text-[#cfeaf0]">
                              {classLabels[rIdx]}
                            </th>
                            {row.map((cell, cIdx) => {
                              const isDiag = rIdx === cIdx;
                              return (
                                <td
                                  key={cIdx}
                                  className={`py-2 px-2 text-center tabular-nums rounded-lg ${
                                    isDiag
                                      ? 'font-extrabold text-[#2ee6a6] bg-[#2ee6a6]/16'
                                      : 'font-medium text-[#cfeaf0]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="text-[11px] text-[#cfeaf0] pt-1">
                  {t.profile.modelDetails.footerNote}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Sample Ponds Controls */}
      <div className={`${cardCls} space-y-3`}>
        <div>
          <h3 className="text-xs font-bold text-[#f2fbfd] font-display">
            {t.profile.demoSection}
          </h3>
          <p className="text-xs text-[#cfeaf0] mt-0.5">
            {t.profile.demoDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleLoadSample}
            className="btn-primary-aqua h-[56px] min-h-[56px] px-4 text-xs inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.profile.loadSample}</span>
          </button>

          <button
            type="button"
            onClick={handleRemoveSample}
            disabled={!hasSamplePonds}
            className={`h-[56px] min-h-[56px] px-4 rounded-[18px] border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 ${
              hasSamplePonds
                ? 'border-[#ff5d5d]/45 bg-[#ff5d5d]/14 text-[#ffb3b3] hover:bg-[#ff5d5d]/24 active:scale-[0.97] cursor-pointer'
                : 'border-white/14 bg-white/5 text-[#cfeaf0]/45 cursor-not-allowed'
            }`}
          >
            <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.profile.removeSample}</span>
          </button>
        </div>

        {sampleNotice && (
          <p className="text-xs font-medium text-[#2ee6a6] flex items-center gap-1.5">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {sampleNotice === 'loaded'
                ? t.profile.sampleLoaded
                : t.profile.sampleRemoved}
            </span>
          </p>
        )}
      </div>

      {/* Reset all data with in-page confirmation */}
      <div className={`${cardCls} space-y-3`}>
        <div>
          <h3 className="text-xs font-bold text-[#ff8a8a] font-display">
            {t.profile.resetTitle}
          </h3>
          <p className="text-xs text-[#cfeaf0] mt-0.5">
            {t.profile.resetDescription}
          </p>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="w-full h-[52px] min-h-[52px] px-4 rounded-[18px] border border-[#ff5d5d]/45 bg-[#ff5d5d]/14 text-[#ffb3b3] text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#ff5d5d]/22 transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.profile.resetButton}</span>
          </button>
        ) : (
          <div className="rounded-2xl bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 p-3.5 space-y-3">
            <div className="flex items-start gap-2 text-xs font-medium text-[#ffd4d4]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.profile.resetConfirmText}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-[44px] rounded-[14px] border border-white/22 bg-white/10 text-xs font-semibold text-[#f2fbfd] cursor-pointer"
              >
                {t.profile.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmingReset(false);
                  onResetAllData();
                }}
                className="min-h-[44px] rounded-[14px] bg-[#ff5d5d] text-white text-xs font-bold cursor-pointer"
              >
                {t.profile.resetConfirmYes}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
