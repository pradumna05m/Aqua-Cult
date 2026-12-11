
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type {
  AppData,
  FarmState,
  FeedCalcState,
  FeedLogEntry,
  HomeMode,
  Language,
  LocalAccount,
  Pond,
  PondStage,
  ProfileState,
  Reading,
  Species,
  TabId,
  ThemeMode,
  WalkthroughChecklist,
} from './types';
import { TRANSLATIONS } from './i18n';
import { DEMO_POND_IDS, createSeedPonds } from './utils/ammonia';
import type { PrepareTaskId } from './utils/cultureGuide';
import {
  predictLatestPondRisk,
  trainRandomForestAsync,
  type TrainedForest,
} from './utils/randomForest';
import {
  loadAccountData,
  loadAppData,
  resetAllAppData,
  saveAppData,
  syncDerivedState,
} from './utils/storage';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { type CultureSubTab } from './components/StartCultureView';
import { StockPondModal } from './components/StockPondModal';
import { ReadingView, type CheckResultData } from './components/ReadingView';
import { ResultView } from './components/ResultView';
import { AlertsView } from './components/AlertsView';
import { ProfileView } from './components/ProfileView';
import { AddPondModal } from './components/AddPondModal';
import {
  type AddPondInput,
  type PondDefaultLocation,
} from './components/AddPondForm';
import { PondDetailModal } from './components/PondDetailModal';
import { OnboardingCard } from './components/OnboardingCard';
import { FarmSetupWizard } from './components/FarmSetupWizard';
import { UnderwaterBackdrop } from './components/UnderwaterBackdrop';

export default function App() {
  const [appData, setAppData] = useState<AppData>(() => loadAppData());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [isAddPondOpen, setIsAddPondOpen] = useState(false);
  const [addPondDefaultStage, setAddPondDefaultStage] = useState<PondStage>('growing');
  const [editingPondId, setEditingPondId] = useState<string | null>(null);
  const [isFirstPondPrompt, setIsFirstPondPrompt] = useState(false);
  const [isEditingFarmSetup, setIsEditingFarmSetup] = useState(false);
  const [detailPondId, setDetailPondId] = useState<string | null>(null);
  const [stockingPondId, setStockingPondId] = useState<string | null>(null);
  const [culturePondId, setCulturePondId] = useState<string>(
    () =>
      appData.ponds.find((p) => p.stage === 'preparing')?.id ??
      appData.ponds[0]?.id ??
      ''
  );
  const [cultureSubTab, setCultureSubTab] = useState<CultureSubTab>('prepare');
  const [readingPondId, setReadingPondId] = useState<string>(
    () => appData.ponds[0]?.id ?? ''
  );
  const [checkResult, setCheckResult] = useState<CheckResultData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [forest, setForest] = useState<TrainedForest | null>(null);
  const [savedToastVisible, setSavedToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showSavedToast = () => {
    setSavedToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setSavedToastVisible(false);
      toastTimerRef.current = null;
    }, 1800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, []);

  // Train the 30-tree Random Forest asynchronously without blocking the UI.
  useEffect(() => {
    const cancel = trainRandomForestAsync((trained) => {
      setForest(trained);
    });
    return cancel;
  }, []);

  // Sync dark mode class on <html>.
  useEffect(() => {
    const root = document.documentElement;
    if (appData.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [appData.settings.theme]);

  // Pause CSS animations when browser tab is hidden.
  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.classList.toggle('tab-hidden', document.hidden);
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  // Unified state update + immediate persistence.
  const commitAppData = (
    updater: (prev: AppData) => AppData,
    showToast = false
  ) => {
    setAppData((prev) => {
      const next = syncDerivedState(updater(prev));
      saveAppData(next);
      return next;
    });
    if (showToast) {
      showSavedToast();
    }
  };

  const t = TRANSLATIONS[appData.settings.language];

  const counts = useMemo(() => {
    let danger = 0;
    let watch = 0;
    let safe = 0;
    for (const pond of appData.ponds) {
      const pred = predictLatestPondRisk(forest, pond);
      if (!pred) continue;
      if (pred.status === 'danger') danger += 1;
      else if (pred.status === 'watch') watch += 1;
      else safe += 1;
    }
    return { danger, watch, safe };
  }, [appData.ponds, forest]);

  const detailPond = useMemo(
    () => appData.ponds.find((p) => p.id === detailPondId) ?? null,
    [appData.ponds, detailPondId]
  );

  const editingPond = useMemo(
    () =>
      editingPondId
        ? appData.ponds.find((p) => p.id === editingPondId) ?? null
        : null,
    [appData.ponds, editingPondId]
  );

  const stockingPond = useMemo(
    () =>
      stockingPondId
        ? appData.ponds.find((p) => p.id === stockingPondId) ?? null
        : null,
    [appData.ponds, stockingPondId]
  );

  const resultPond = useMemo(
    () =>
      checkResult
        ? appData.ponds.find((p) => p.id === checkResult.pondId) ?? null
        : null,
    [appData.ponds, checkResult]
  );

  const firstPondDefaultLocation = useMemo<PondDefaultLocation | null>(() => {
    const ref =
      appData.ponds.find(
        (p) =>
          !DEMO_POND_IDS.includes(p.id) &&
          (p.latitude !== undefined || p.locationLabel || p.district || p.state)
      ) ??
      appData.ponds.find(
        (p) => p.latitude !== undefined || p.locationLabel || p.district || p.state
      );

    if (ref) {
      return {
        state: ref.state,
        district: ref.district,
        village: ref.village,
        locationLabel: ref.locationLabel,
        latitude: ref.latitude,
        longitude: ref.longitude,
        lastWeatherTemp: ref.lastWeatherTemp,
        lastWeatherAt: ref.lastWeatherAt,
      };
    }

    if (appData.profile.state || appData.profile.district || appData.profile.village) {
      return {
        state: appData.profile.state,
        district: appData.profile.district,
        village: appData.profile.village,
        locationLabel: appData.profile.location,
      };
    }

    return null;
  }, [appData.ponds, appData.profile]);

  const handleLanguageChange = (language: Language) => {
    commitAppData(
      (prev) => ({
        ...prev,
        settings: { ...prev.settings, language },
      }),
      true
    );
  };

  const handleThemeChange = (theme: ThemeMode) => {
    commitAppData(
      (prev) => ({
        ...prev,
        settings: { ...prev.settings, theme },
      }),
      true
    );
  };

  const handleToggleTheme = () => {
    commitAppData(
      (prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
        },
      }),
      true
    );
  };

  const handleHeroImageChange = (heroImageDataUrl: string | undefined) => {
    commitAppData(
      (prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          heroImageDataUrl,
        },
      }),
      true
    );
  };

  const handleChecklistChange = (prepChecklist: WalkthroughChecklist) => {
    commitAppData((prev) => ({
      ...prev,
      settings: { ...prev.settings, prepChecklist },
    }));
  };

  const handleCompleteIntro = () => {
    commitAppData((prev) => ({
      ...prev,
      settings: { ...prev.settings, introSeen: true, setupStep: 1 },
    }));
  };

  // Create an account and load only that account's data.
  const handleAccountCreated = (account: LocalAccount) => {
    const accounts = [
      ...appData.accounts.filter((a) => a.mobile !== account.mobile),
      account,
    ];

    const base: AppData = {
      ...appData,
      accounts,
    };

    const loaded = loadAccountData(account.mobile, base);

    const next = syncDerivedState({
      ...loaded,
      accounts,
      activeMobile: account.mobile,
      profile: {
        ...loaded.profile,
        farmerName: account.fullName,
        mobile: account.mobile,
      },
      settings: {
        ...loaded.settings,
        introSeen: true,
      },
    });

    setAppData(next);
    saveAppData(next);

    setReadingPondId(next.ponds[0]?.id ?? '');
    setCulturePondId(
      next.ponds.find((p) => p.stage === 'preparing')?.id ??
      next.ponds[0]?.id ??
      ''
    );

    setCheckResult(null);
    setDetailPondId(null);
    setActiveTab('home');
    showSavedToast();
  };

  // Sign in by loading the selected account's own saved snapshot.
  const handleSignedIn = (account: LocalAccount): boolean => {
    const loaded = loadAccountData(account.mobile, appData);

    const next = syncDerivedState({
      ...loaded,
      activeMobile: account.mobile,
      profile: {
        ...loaded.profile,
        farmerName: loaded.profile.farmerName || account.fullName,
        mobile: account.mobile,
      },
      settings: {
        ...loaded.settings,
        introSeen: true,
      },
    });

    const shouldStayInSetup =
      !next.settings.farmSetupCompleted || next.ponds.length === 0;

    setAppData(next);
    saveAppData(next);

    setReadingPondId(next.ponds[0]?.id ?? '');
    setCulturePondId(
      next.ponds.find((p) => p.stage === 'preparing')?.id ??
      next.ponds[0]?.id ??
      ''
    );

    setCheckResult(null);
    setDetailPondId(null);
    setStockingPondId(null);
    setActiveTab('home');

    return shouldStayInSetup;
  };

  // Save the current account before signing out.
  const handleSignOut = () => {
    setIsEditingFarmSetup(false);
    setCheckResult(null);
    setDetailPondId(null);
    setStockingPondId(null);
    setActiveTab('home');

    // Persist the signed-in account's snapshot first.
    saveAppData(appData);

    const signedOut: AppData = {
      ...appData,
      activeMobile: null,
    };

    setAppData(signedOut);
    saveAppData(signedOut);
  };

  const handleFarmSetupStepChange = (updates: {
    profile?: Partial<ProfileState>;
    farm?: Partial<FarmState>;
    setupStep: 1 | 2 | 3;
  }) => {
    commitAppData(
      (prev) => ({
        ...prev,
        profile: updates.profile
          ? { ...prev.profile, ...updates.profile }
          : prev.profile,
        farm: updates.farm ? { ...prev.farm, ...updates.farm } : prev.farm,
        settings: {
          ...prev.settings,
          setupStep: updates.setupStep,
        },
      }),
      true
    );
  };

  const handleFarmSetupComplete = (updates: {
    profile: Partial<ProfileState>;
    farm: Partial<FarmState>;
    firstPond?: AddPondInput;
  }) => {
    let createdPondId: string | null = null;

    commitAppData(
      (prev) => {
        let nextPonds = prev.ponds;

        if (updates.firstPond) {
          const fp = updates.firstPond;
          const newPond: Pond = {
            id: `pond-${Date.now()}`,
            name: fp.name,
            species: fp.species,
            speciesId: fp.speciesId,
            stockValueInr: fp.stockValueInr,
            pondSize: fp.pondSize,
            pondSizeUnit: fp.pondSizeUnit,
            stage: fp.stage,
            stockingDate: fp.stockingDate,
            animalCount: fp.animalCount,
            state: fp.state,
            district: fp.district,
            village: fp.village,
            locationLabel: fp.locationLabel,
            latitude: fp.latitude,
            longitude: fp.longitude,
            lastWeatherTemp: fp.lastWeatherTemp,
            lastWeatherAt: fp.lastWeatherAt,
            readings: [],
          };

          createdPondId = newPond.id;
          nextPonds = [newPond, ...prev.ponds];
        }

        return {
          ...prev,
          ponds: nextPonds,
          profile: { ...prev.profile, ...updates.profile },
          farm: {
            ...prev.farm,
            ...updates.farm,
            pondCount: Math.max(
              updates.farm.pondCount ?? prev.farm.pondCount ?? 1,
              nextPonds.length || 1
            ),
          },
          settings: {
            ...prev.settings,
            farmSetupCompleted: true,
            setupStep: 1,
            homeMode:
              updates.firstPond?.stage === 'preparing'
                ? 'culture'
                : prev.settings.homeMode,
          },
        };
      },
      true
    );

    if (createdPondId) {
      setReadingPondId(createdPondId);
      setCulturePondId(createdPondId);
    }

    setIsEditingFarmSetup(false);
    setIsFirstPondPrompt(false);
    setCheckResult(null);
    setActiveTab('home');
  };

  const handleSavePond = (input: AddPondInput) => {
    if (editingPondId) {
      commitAppData(
        (prev) => ({
          ...prev,
          ponds: prev.ponds.map((p) =>
            p.id === editingPondId
              ? {
                  ...p,
                  name: input.name,
                  species: input.species,
                  speciesId: input.speciesId,
                  stockValueInr: input.stockValueInr,
                  pondSize: input.pondSize,
                  pondSizeUnit: input.pondSizeUnit,
                  stage: input.stage,
                  stockingDate: input.stockingDate,
                  animalCount: input.animalCount,
                  state: input.state,
                  district: input.district,
                  village: input.village,
                  locationLabel: input.locationLabel,
                  latitude: input.latitude,
                  longitude: input.longitude,
                  lastWeatherTemp: input.lastWeatherTemp ?? p.lastWeatherTemp,
                  lastWeatherAt: input.lastWeatherAt ?? p.lastWeatherAt,
                }
              : p
          ),
        }),
        true
      );

      setEditingPondId(null);
      setIsFirstPondPrompt(false);
      return;
    }

    const newPond: Pond = {
      id: `pond-${Date.now()}`,
      name: input.name,
      species: input.species,
      speciesId: input.speciesId,
      stockValueInr: input.stockValueInr,
      pondSize: input.pondSize,
      pondSizeUnit: input.pondSizeUnit,
      stage: input.stage,
      stockingDate: input.stockingDate,
      animalCount: input.animalCount,
      state: input.state,
      district: input.district,
      village: input.village,
      locationLabel: input.locationLabel,
      latitude: input.latitude,
      longitude: input.longitude,
      lastWeatherTemp: input.lastWeatherTemp,
      lastWeatherAt: input.lastWeatherAt,
      readings: [],
    };

    commitAppData(
      (prev) => ({
        ...prev,
        ponds: [newPond, ...prev.ponds],
      }),
      true
    );

    setIsFirstPondPrompt(false);
    setReadingPondId(newPond.id);

    if (newPond.stage === 'preparing') {
      setCulturePondId(newPond.id);
    }

    setCheckResult(null);
  };

  const handleChangeHomeMode = (homeMode: HomeMode) => {
    commitAppData((prev) => ({
      ...prev,
      settings: { ...prev.settings, homeMode },
    }));
  };

  const handleTogglePrepareTask = (pondId: string, taskId: PrepareTaskId) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) => {
          if (p.id !== pondId) return p;
          const current = p.prepChecklist ?? {};
          return {
            ...p,
            prepChecklist: {
              ...current,
              [taskId]: !current[taskId],
            },
          };
        }),
      }),
      true
    );
  };

  const handleUpdateFeedCalcState = (pondId: string, calc: FeedCalcState) => {
    commitAppData((prev) => ({
      ...prev,
      ponds: prev.ponds.map((p) =>
        p.id === pondId
          ? {
              ...p,
              feedCalcState: {
                ...(p.feedCalcState ?? {}),
                ...calc,
              },
            }
          : p
      ),
    }));
  };

  const handleLogTodayFeed = (pondId: string, entry: FeedLogEntry) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) => {
          if (p.id !== pondId) return p;
          const existing = p.feedLogs ?? [];
          const filtered = existing.filter((item) => item.date !== entry.date);

          return {
            ...p,
            feedLogs: [...filtered, entry].sort((a, b) =>
              a.date.localeCompare(b.date)
            ),
          };
        }),
      }),
      true
    );
  };

  const handleConfirmStockPond = (
    pondId: string,
    stockingDate: string,
    animalCount: number
  ) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) =>
          p.id === pondId
            ? {
                ...p,
                stage: 'growing',
                stockingDate,
                animalCount,
                feedCalcState: {
                  ...(p.feedCalcState ?? {}),
                  animalCount,
                },
              }
            : p
        ),
        settings: {
          ...prev.settings,
          homeMode: 'monitor',
        },
      }),
      true
    );

    setStockingPondId(null);
    setReadingPondId(pondId);
  };

  const openCultureGuideForPond = (pondId: string) => {
    setCulturePondId(pondId);
    setCultureSubTab('prepare');
    setActiveTab('home');
    handleChangeHomeMode('culture');
  };

  const handleCachePondWeatherTemp = (pondId: string, temp: number) => {
    commitAppData((prev) => ({
      ...prev,
      ponds: prev.ponds.map((p) =>
        p.id === pondId
          ? { ...p, lastWeatherTemp: temp, lastWeatherAt: Date.now() }
          : p
      ),
    }));
  };

  const handleDeletePond = (pondId: string) => {
    commitAppData(
      (prev) => {
        const remaining = prev.ponds.filter((p) => p.id !== pondId);

        if (readingPondId === pondId) {
          setReadingPondId(remaining[0]?.id ?? '');
        }

        return { ...prev, ponds: remaining };
      },
      true
    );
  };

  const handleUpdatePondSpecies = (pondId: string, species: Species) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) =>
          p.id === pondId ? { ...p, species } : p
        ),
      }),
      true
    );
  };

  const handleSubmitReading = (
    pondId: string,
    reading: Reading,
    result: CheckResultData
  ) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) =>
          p.id === pondId
            ? { ...p, species: result.species, readings: [...p.readings, reading] }
            : p
        ),
      }),
      true
    );

    setCheckResult(result);
  };

  const handleAcknowledgeAlert = (pondId: string) => {
    commitAppData(
      (prev) => ({
        ...prev,
        ponds: prev.ponds.map((p) =>
          p.id === pondId ? { ...p, acknowledgedAt: Date.now() } : p
        ),
      }),
      true
    );
  };

  const handleSaveProfile = (updates: {
    profile?: ProfileState;
    farm?: FarmState;
  }) => {
    commitAppData(
      (prev) => ({
        ...prev,
        profile: updates.profile ?? prev.profile,
        farm: updates.farm ?? prev.farm,
      }),
      true
    );
  };

  const handleResetAllData = () => {
    const fresh = resetAllAppData();
    setAppData(fresh);
    setActiveTab('home');
    setIsAddPondOpen(false);
    setAddPondDefaultStage('growing');
    setEditingPondId(null);
    setIsFirstPondPrompt(false);
    setIsEditingFarmSetup(false);
    setDetailPondId(null);
    setStockingPondId(null);
    setCulturePondId('');
    setCultureSubTab('prepare');
    setReadingPondId('');
    setCheckResult(null);
    setSavedToastVisible(false);
  };

  const hasSamplePonds = useMemo(
    () => appData.ponds.some((p) => DEMO_POND_IDS.includes(p.id)),
    [appData.ponds]
  );

  const handleLoadSamplePonds = () => {
    const freshSample = createSeedPonds();
    const userPonds = appData.ponds.filter((p) => !DEMO_POND_IDS.includes(p.id));
    const merged = [...userPonds, ...freshSample];

    commitAppData(
      (prev) => ({
        ...prev,
        ponds: merged,
      }),
      true
    );

    if (!readingPondId || !merged.some((p) => p.id === readingPondId)) {
      setReadingPondId(merged[0]?.id ?? '');
    }
  };

  const handleRemoveSamplePonds = () => {
    const userPonds = appData.ponds.filter((p) => !DEMO_POND_IDS.includes(p.id));

    commitAppData(
      (prev) => ({
        ...prev,
        ponds: userPonds,
      }),
      true
    );

    if (!userPonds.some((p) => p.id === readingPondId)) {
      setReadingPondId(userPonds[0]?.id ?? '');
    }

    if (detailPondId && DEMO_POND_IDS.includes(detailPondId)) {
      setDetailPondId(null);
    }
  };

  const jumpToReading = (pondId?: string) => {
    if (pondId) {
      setReadingPondId(pondId);
    } else if (!readingPondId && appData.ponds[0]) {
      setReadingPondId(appData.ponds[0].id);
    }

    setCheckResult(null);
    setActiveTab('reading');
  };

  const handleSelectTab = (tab: TabId) => {
    setCheckResult(null);
    setActiveTab(tab);
  };

  const isSignedIn = appData.activeMobile !== null;
  const needsIntro = !isSignedIn && !appData.settings.introSeen;
  const needsSetup =
    !needsIntro &&
    (!isSignedIn || !appData.settings.farmSetupCompleted || isEditingFarmSetup);
  const inMainApp = isSignedIn && !needsSetup;

  const isSignedOutReturning = !isSignedIn && appData.settings.farmSetupCompleted;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#031a2b] text-[#f2fbfd]">
      <UnderwaterBackdrop theme={appData.settings.theme} />

      <div className="relative z-10">
        <Header
          farmerName={appData.profile.farmerName}
          language={appData.settings.language}
          onLanguageChange={handleLanguageChange}
          theme={appData.settings.theme}
          onToggleTheme={handleToggleTheme}
          counts={counts}
          heroImageDataUrl={appData.settings.heroImageDataUrl}
          overlapHero={inMainApp && activeTab === 'home'}
          minimal={!inMainApp}
          t={t}
        />

        <main className="max-w-5xl mx-auto px-4 pt-4 pb-[calc(120px+env(safe-area-inset-bottom,0px))]">
          {needsIntro && (
            <div className="-mt-6 relative z-10">
              <OnboardingCard
                t={t}
                checklist={appData.settings.prepChecklist}
                onChecklistChange={handleChecklistChange}
                onCompleteIntro={handleCompleteIntro}
              />
            </div>
          )}

          {needsSetup && (
            <div className="-mt-6 relative z-10">
              <FarmSetupWizard
                key={
                  isEditingFarmSetup
                    ? 'edit-setup'
                    : isSignedOutReturning
                    ? 'returning-signin'
                    : 'first-setup'
                }
                profile={appData.profile}
                farm={appData.farm}
                existingAccounts={appData.accounts}
                isSignedIn={isSignedIn}
                hasExistingPonds={appData.ponds.length > 0}
                isEditingProfile={isEditingFarmSetup}
                initialStep={
                  isEditingFarmSetup
                    ? 1
                    : isSignedOutReturning
                    ? 2
                    : appData.settings.setupStep
                }
                initialAccountTab={isSignedOutReturning ? 'signin' : undefined}
                language={appData.settings.language}
                onLanguageChange={handleLanguageChange}
                onStepChange={handleFarmSetupStepChange}
                onAccountCreated={handleAccountCreated}
                onSignedIn={handleSignedIn}
                onComplete={handleFarmSetupComplete}
                onCancel={
                  isEditingFarmSetup
                    ? () => setIsEditingFarmSetup(false)
                    : undefined
                }
                t={t}
              />
            </div>
          )}

          {inMainApp && activeTab === 'home' && (
            <HomeView
              ponds={appData.ponds}
              farmType={appData.farm.farmType}
              language={appData.settings.language}
              homeMode={appData.settings.homeMode}
              onChangeHomeMode={handleChangeHomeMode}
              culturePondId={culturePondId}
              onSelectCulturePondId={setCulturePondId}
              cultureSubTab={cultureSubTab}
              onSelectCultureSubTab={setCultureSubTab}
              onTogglePrepareTask={handleTogglePrepareTask}
              onRequestStockPond={(pond) => setStockingPondId(pond.id)}
              onOpenAddPreparingPond={() => {
                setEditingPondId(null);
                setIsFirstPondPrompt(false);
                setAddPondDefaultStage('preparing');
                setIsAddPondOpen(true);
              }}
              onUpdateFeedCalcState={handleUpdateFeedCalcState}
              onLogTodayFeed={handleLogTodayFeed}
              forest={forest}
              isLoading={isLoading}
              t={t}
              onOpenAddPond={() => {
                setEditingPondId(null);
                setIsFirstPondPrompt(appData.ponds.length === 0);
                setAddPondDefaultStage(
                  appData.settings.homeMode === 'culture' ? 'preparing' : 'growing'
                );
                setIsAddPondOpen(true);
              }}
              onOpenReading={(pondId) => jumpToReading(pondId)}
              onOpenVoiceEntry={() => handleSelectTab('reading')}
              onOpenAskAi={() => handleSelectTab('alerts')}
              onSelectPond={(pond) => {
                if (pond.stage === 'preparing') {
                  openCultureGuideForPond(pond.id);
                } else {
                  setDetailPondId(pond.id);
                }
              }}
            />
          )}

          {inMainApp &&
            activeTab === 'reading' &&
            (checkResult ? (
              <ResultView
                result={checkResult}
                pond={resultPond}
                forest={forest}
                onCheckAnother={() => setCheckResult(null)}
                onBackHome={() => {
                  setCheckResult(null);
                  setActiveTab('home');
                }}
                t={t}
              />
            ) : (
              <ReadingView
                ponds={appData.ponds}
                farmerSpecies={appData.farm.culturedSpecies}
                defaultLocation={firstPondDefaultLocation}
                selectedPondId={readingPondId}
                onSelectPondId={setReadingPondId}
                onAddPondInline={handleSavePond}
                onUpdatePondSpecies={handleUpdatePondSpecies}
                onCachePondWeatherTemp={handleCachePondWeatherTemp}
                onSubmitReading={handleSubmitReading}
                t={t}
              />
            ))}

          {inMainApp && activeTab === 'alerts' && (
            <AlertsView
              ponds={appData.ponds}
              forest={forest}
              t={t}
              onAcknowledge={handleAcknowledgeAlert}
              onRetest={jumpToReading}
            />
          )}

          {inMainApp && activeTab === 'profile' && (
            <ProfileView
              profile={appData.profile}
              farm={appData.farm}
              onSaveProfile={handleSaveProfile}
              onEditFullProfile={() => setIsEditingFarmSetup(true)}
              onSignOut={handleSignOut}
              onResetAllData={handleResetAllData}
              language={appData.settings.language}
              onLanguageChange={handleLanguageChange}
              theme={appData.settings.theme}
              onThemeChange={handleThemeChange}
              heroImageDataUrl={appData.settings.heroImageDataUrl}
              onHeroImageChange={handleHeroImageChange}
              hasSamplePonds={hasSamplePonds}
              onLoadSamplePonds={handleLoadSamplePonds}
              onRemoveSamplePonds={handleRemoveSamplePonds}
              forest={forest}
              t={t}
            />
          )}
        </main>
      </div>

      {inMainApp && (
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          alertCount={counts.danger + counts.watch}
          t={t}
        />
      )}

      <AddPondModal
        isOpen={isAddPondOpen}
        isFirstPond={isFirstPondPrompt}
        editingPond={editingPond}
        farmerSpecies={appData.farm.culturedSpecies}
        defaultLocation={firstPondDefaultLocation}
        defaultStage={addPondDefaultStage}
        nextPondNumber={appData.ponds.length + 1}
        onClose={() => {
          setIsAddPondOpen(false);
          setEditingPondId(null);
          setIsFirstPondPrompt(false);
          setAddPondDefaultStage('growing');
        }}
        onAdd={handleSavePond}
        t={t}
      />

      <PondDetailModal
        pond={detailPond}
        forest={forest}
        onClose={() => setDetailPondId(null)}
        onLogReading={jumpToReading}
        onEditPond={(pond) => {
          setEditingPondId(pond.id);
          setIsFirstPondPrompt(false);
          setIsAddPondOpen(true);
        }}
        onDeletePond={handleDeletePond}
        t={t}
      />

      <StockPondModal
        pond={stockingPond}
        onClose={() => setStockingPondId(null)}
        onConfirmStock={handleConfirmStockPond}
        t={t}
      />

      {savedToastVisible && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-[60] pointer-events-none px-4 py-2 rounded-full bg-[#19d3da] text-[#031a2b] text-xs font-extrabold shadow-[0_10px_24px_rgba(3,26,43,0.45)] inline-flex items-center gap-1.5 animate-enter ${
            inMainApp
              ? 'bottom-[calc(98px+env(safe-area-inset-bottom,0px))]'
              : 'bottom-6'
          }`}
        >
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.profile.savedToast}</span>
        </div>
      )}
    </div>
  );
}
