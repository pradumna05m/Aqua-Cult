import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import type {
  CultureSystem,
  CulturedSpeciesId,
  FarmState,
  FarmType,
  Language,
  LocalAccount,
  ProfileState,
  WaterTestMethod,
} from '../types';
import type { Translations } from '../i18n';
import {
  FISH_SPECIES_LIST,
  SHRIMP_SPECIES_LIST,
} from '../utils/species';
import { FishIllustration, ShrimpIllustration } from './Icons';
import { AccountGate } from './AccountGate';
import {
  AddPondForm,
  type AddPondInput,
  type PondDefaultLocation,
} from './AddPondForm';

interface FarmSetupWizardProps {
  profile: ProfileState;
  farm: FarmState;
  existingAccounts: LocalAccount[];
  isSignedIn: boolean;
  hasExistingPonds: boolean;
  isEditingProfile?: boolean;
  initialStep?: 1 | 2 | 3;
  initialAccountTab?: 'create' | 'signin';
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onStepChange: (updates: {
    profile?: Partial<ProfileState>;
    farm?: Partial<FarmState>;
    setupStep: 1 | 2 | 3;
  }) => void;
  onAccountCreated: (account: LocalAccount) => void;
  onSignedIn: (account: LocalAccount) => boolean;
  onComplete: (updates: {
    profile: Partial<ProfileState>;
    farm: Partial<FarmState>;
    firstPond?: AddPondInput;
  }) => void;
  onCancel?: () => void;
  t: Translations;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'kn', label: 'ಕನ್ನ' },
];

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

export function FarmSetupWizard({
  profile,
  farm,
  existingAccounts,
  isSignedIn,
  hasExistingPonds,
  isEditingProfile = false,
  initialStep = 1,
  initialAccountTab,
  language,
  onLanguageChange,
  onStepChange,
  onAccountCreated,
  onSignedIn,
  onComplete,
  onCancel,
  t,
}: FarmSetupWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(initialStep);

  const initialFish = farm.farmType === 'fish' || farm.farmType === 'both';
  const initialShrimp =
    farm.farmType === 'shrimp' || farm.farmType === 'both' || !initialFish;

  const [fishSelected, setFishSelected] = useState<boolean>(initialFish);
  const [shrimpSelected, setShrimpSelected] = useState<boolean>(initialShrimp);
  const [selectedSpecies, setSelectedSpecies] = useState<CulturedSpeciesId[]>(
    farm.culturedSpecies || []
  );
  const [cultureSystem, setCultureSystem] = useState<CultureSystem>(
    farm.cultureSystem || 'earthen'
  );
  const [waterTestMethod, setWaterTestMethod] = useState<WaterTestMethod>(
    farm.waterTestMethod || 'liquid_kit'
  );

  const [farmerNameEdit, setFarmerNameEdit] = useState(profile.farmerName || '');
  const [error, setError] = useState('');

  const computedFarmType: FarmType =
    fishSelected && shrimpSelected
      ? 'both'
      : fishSelected
      ? 'fish'
      : 'shrimp';

  const toggleGroup = (group: 'fish' | 'shrimp') => {
    setError('');
    const nextFish = group === 'fish' ? !fishSelected : fishSelected;
    const nextShrimp = group === 'shrimp' ? !shrimpSelected : shrimpSelected;

    if (!nextFish && !nextShrimp) {
      setError(t.farmSetup.selectFishOrShrimpHint);
      return;
    }

    setFishSelected(nextFish);
    setShrimpSelected(nextShrimp);

    const allowed = new Set<CulturedSpeciesId>();
    if (nextFish) {
      FISH_SPECIES_LIST.forEach((s) => allowed.add(s.id));
    }
    if (nextShrimp) {
      SHRIMP_SPECIES_LIST.forEach((s) => allowed.add(s.id));
    }
    setSelectedSpecies((prev) => prev.filter((id) => allowed.has(id)));
  };

  const toggleSpecies = (id: CulturedSpeciesId) => {
    setError('');
    setSelectedSpecies((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStep1Next = () => {
    if (!fishSelected && !shrimpSelected) {
      setError(t.farmSetup.selectFishOrShrimpHint);
      return;
    }
    if (selectedSpecies.length === 0) {
      setError(t.farmSetup.errorSpecies);
      return;
    }
    setError('');
    onStepChange({
      farm: {
        farmType: computedFarmType,
        culturedSpecies: selectedSpecies,
        cultureSystem,
        waterTestMethod,
      },
      setupStep: 2,
    });
    setStep(2);
  };

  const handleStep2SignedInNext = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = farmerNameEdit.trim();
    if (!trimmed) {
      setError(t.account.errorName);
      return;
    }
    setError('');

    if (isEditingProfile && hasExistingPonds) {
      onComplete({
        profile: { farmerName: trimmed },
        farm: {
          farmType: computedFarmType,
          culturedSpecies: selectedSpecies,
          cultureSystem,
          waterTestMethod,
        },
      });
      return;
    }

    onStepChange({
      profile: { farmerName: trimmed },
      setupStep: 3,
    });
    setStep(3);
  };

  const handleBack = () => {
    setError('');
    if (step === 1) {
      onCancel?.();
      return;
    }
    if (step === 2) {
      onStepChange({ setupStep: 1 });
      setStep(1);
      return;
    }
    onStepChange({ setupStep: 2 });
    setStep(2);
  };

  const handleAccountCreatedStep = (account: LocalAccount) => {
    setFarmerNameEdit(account.fullName);
    onAccountCreated(account);
    onStepChange({
      profile: {
        farmerName: account.fullName,
        mobile: account.mobile,
      },
      setupStep: 3,
    });
    setStep(3);
  };

  const handleSignedInStep = (account: LocalAccount) => {
    setFarmerNameEdit(account.fullName);
    const shouldStayInSetup = onSignedIn(account);
    if (shouldStayInSetup) {
      onStepChange({ setupStep: 3 });
      setStep(3);
    }
  };

  const handlePondCreatedStep = (pondInput: AddPondInput) => {
    onComplete({
      profile: {
        farmerName: farmerNameEdit.trim() || profile.farmerName,
        state: pondInput.state ?? profile.state,
        district: pondInput.district ?? profile.district,
        village: pondInput.village ?? profile.village,
        location: pondInput.locationLabel ?? profile.location,
      },
      farm: {
        farmType: computedFarmType,
        culturedSpecies: selectedSpecies,
        cultureSystem,
        waterTestMethod,
        pondCount: Math.max(1, farm.pondCount || 1),
      },
      firstPond: pondInput,
    });
  };

  const progressPercent = Math.round((step / 3) * 100);
  const defaultLocation: PondDefaultLocation | null =
    profile.state || profile.district || profile.village
      ? {
          state: profile.state,
          district: profile.district,
          village: profile.village,
          locationLabel: profile.location,
        }
      : null;

  const selectedChipCls =
    'bg-[#19d3da] text-[#031a2b] border-[#19d3da] font-bold shadow-[0_6px_16px_rgba(25,211,218,0.28)]';
  const unselectedChipCls =
    'glass-subcard text-[#cfeaf0] border-white/18 hover:border-white/34 hover:text-[#f2fbfd]';

  return (
    <section className="animate-enter max-w-xl mx-auto">
      <div className="glass-card p-5 space-y-5">
        {/* Progress bar + Always-visible EN / हिं / ಕನ್ನ switch */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold tabular-nums text-[#19d3da]">
              {t.farmSetup.stepOf(step, 3)}
            </span>

            <div
              role="group"
              aria-label={t.farmSetup.languageLabel}
              className="inline-flex items-center rounded-full glass-subcard p-0.5"
            >
              {LANGUAGES.map((opt) => {
                const selected = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onLanguageChange(opt.code)}
                    className={`min-h-[34px] px-2.5 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#19d3da] text-[#031a2b] shadow-xs'
                        : 'text-[#cfeaf0] hover:text-[#f2fbfd]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-2.5 w-full rounded-full bg-white/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#19d3da_0%,#1b8fd6_100%)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* STEP 1: What do you farm? */}
        {step === 1 && (
          <div className="stagger-children space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-[#f2fbfd] font-display">
                {t.farmSetup.whatDoYouFarm}
              </h2>
              <p className="text-xs text-[#cfeaf0] mt-1">
                {t.farmSetup.step2Subtitle}
              </p>
            </div>

            {/* Large illustrated Fish & Shrimp cards */}
            <div>
              <p className="text-xs font-medium text-[#cfeaf0] mb-2">
                {t.farmSetup.selectFishOrShrimpHint}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => toggleGroup('fish')}
                  aria-pressed={fishSelected}
                  className={`relative p-3.5 rounded-[22px] border flex flex-col items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    fishSelected
                      ? 'bg-[#19d3da]/18 border-[#19d3da] text-[#f2fbfd] shadow-[0_8px_22px_rgba(25,211,218,0.28)]'
                      : 'glass-subcard border-white/18 text-[#cfeaf0] hover:border-white/34'
                  }`}
                >
                  {fishSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#19d3da] text-[#031a2b] flex items-center justify-center shadow-xs">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                  <FishIllustration className="w-20 h-16" />
                  <span className="text-sm font-extrabold font-display">
                    {t.farmSetup.farmTypes.fish}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleGroup('shrimp')}
                  aria-pressed={shrimpSelected}
                  className={`relative p-3.5 rounded-[22px] border flex flex-col items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    shrimpSelected
                      ? 'bg-[#19d3da]/18 border-[#19d3da] text-[#f2fbfd] shadow-[0_8px_22px_rgba(25,211,218,0.28)]'
                      : 'glass-subcard border-white/18 text-[#cfeaf0] hover:border-white/34'
                  }`}
                >
                  {shrimpSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#19d3da] text-[#031a2b] flex items-center justify-center shadow-xs">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                  <ShrimpIllustration className="w-20 h-16" />
                  <span className="text-sm font-extrabold font-display">
                    {t.farmSetup.farmTypes.shrimp}
                  </span>
                </button>
              </div>
            </div>

            {/* Species chips */}
            <div className="space-y-3">
              {fishSelected && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-[#cfeaf0]">
                    {t.farmSetup.fishGroupTitle}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {FISH_SPECIES_LIST.map((sp) => {
                      const selected = selectedSpecies.includes(sp.id);
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => toggleSpecies(sp.id)}
                          className={`min-h-[44px] px-4 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                            selected ? selectedChipCls : unselectedChipCls
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                          <span>{t.speciesCatalog.labels[sp.id]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {shrimpSelected && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-[#cfeaf0]">
                    {t.farmSetup.shrimpGroupTitle}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {SHRIMP_SPECIES_LIST.map((sp) => {
                      const selected = selectedSpecies.includes(sp.id);
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => toggleSpecies(sp.id)}
                          className={`min-h-[44px] px-4 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                            selected ? selectedChipCls : unselectedChipCls
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                          <span>{t.speciesCatalog.labels[sp.id]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Culture system chips */}
            <div>
              <span className="block text-sm font-semibold text-[#f2fbfd] mb-2">
                {t.farmSetup.cultureSystemLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {CULTURE_SYSTEMS.map((cs) => {
                  const selected = cultureSystem === cs;
                  return (
                    <button
                      key={cs}
                      type="button"
                      onClick={() => setCultureSystem(cs)}
                      className={`min-h-[44px] px-4 rounded-full border text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                        selected ? selectedChipCls : unselectedChipCls
                      }`}
                    >
                      {t.farmSetup.cultureSystems[cs]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* How do you test your water? chips */}
            <div>
              <span className="block text-sm font-semibold text-[#f2fbfd] mb-2">
                {t.farmSetup.howTestWater}
              </span>
              <div className="flex flex-wrap gap-2">
                {TEST_METHODS.map((method) => {
                  const selected = waterTestMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setWaterTestMethod(method)}
                      className={`min-h-[44px] px-4 rounded-full border text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                        selected ? selectedChipCls : unselectedChipCls
                      }`}
                    >
                      {t.farmSetup.testMethods[method]}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-[#ffd4d4]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5d5d]" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {onCancel ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="h-[56px] min-h-[56px] rounded-[18px] border border-white/22 bg-white/8 text-[#f2fbfd] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-white/14 transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.farmSetup.back}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleStep1Next}
                className="btn-primary-aqua h-[56px] min-h-[56px] text-sm inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
              >
                <span>{t.farmSetup.next}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: About you (Account creation / Sign in) */}
        {step === 2 && (
          <div className="stagger-children space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#f2fbfd] font-display">
                {t.farmSetup.step2TitleNew}
              </h2>
              <p className="text-xs text-[#cfeaf0] mt-1">
                {t.farmSetup.step2SubtitleNew}
              </p>
            </div>

            {!isSignedIn ? (
              <AccountGate
                embedded
                existingAccounts={existingAccounts}
                initialTab={initialAccountTab}
                onBack={handleBack}
                backLabel={t.farmSetup.back}
                nextLabel={t.farmSetup.next}
                onAccountCreated={handleAccountCreatedStep}
                onSignedIn={handleSignedInStep}
                t={t}
              />
            ) : (
              <form onSubmit={handleStep2SignedInNext} noValidate className="space-y-4">
                <div className="rounded-2xl bg-[#2ee6a6]/16 border border-[#2ee6a6]/35 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#2ee6a6]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.farmSetup.signedInAs(profile.farmerName || profile.mobile)}</span>
                </div>

                <div>
                  <label
                    htmlFor="setup-farmer-name"
                    className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
                  >
                    {t.account.fullNameLabel}
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="setup-farmer-name"
                      type="text"
                      value={farmerNameEdit}
                      onChange={(e) => {
                        setFarmerNameEdit(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={t.account.fullNamePlaceholder}
                      className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm"
                    />
                  </div>
                </div>

                {profile.mobile && (
                  <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl glass-subcard text-xs text-[#cfeaf0]">
                    <Phone className="w-4 h-4 text-[#19d3da] shrink-0" aria-hidden="true" />
                    <span className="font-semibold tabular-nums">{profile.mobile}</span>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-[#ffd4d4]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5d5d]" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="h-[56px] min-h-[56px] rounded-[18px] border border-white/22 bg-white/8 text-[#f2fbfd] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-white/14 transition-all duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{t.farmSetup.back}</span>
                  </button>
                  <button
                    type="submit"
                    className="btn-primary-aqua h-[56px] min-h-[56px] text-sm inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <span>
                      {isEditingProfile && hasExistingPonds
                        ? t.farmSetup.finish
                        : t.farmSetup.next}
                    </span>
                    {isEditingProfile && hasExistingPonds ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* STEP 3: Your first pond */}
        {step === 3 && (
          <div className="stagger-children space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#f2fbfd] font-display">
                {t.farmSetup.step3TitleNew}
              </h2>
              <p className="text-xs text-[#cfeaf0] mt-1">
                {t.farmSetup.step3SubtitleNew}
              </p>
            </div>

            <AddPondForm
              farmerSpecies={selectedSpecies}
              nextPondNumber={1}
              prefill
              defaultLocation={defaultLocation}
              submitLabel={t.farmSetup.finish}
              cancelLabel={t.farmSetup.back}
              onCancel={handleBack}
              onAdd={handlePondCreatedStep}
              t={t}
            />
          </div>
        )}
      </div>
    </section>
  );
}
