import type {
  CultureSystem,
  CulturedSpeciesId,
  FarmType,
  Language,
  PondStatus,
  Species,
  WaterTestMethod,
} from './types';

export interface Translations {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    reading: string;
    alerts: string;
    profile: string;
  };
  status: Record<PondStatus, string>;
  species: Record<Species, string>;
  header: {
    greeting: string;
    morningGreeting: string;
    afternoonGreeting: string;
    eveningGreeting: string;
    morningGreetingOnly: string;
    afternoonGreetingOnly: string;
    eveningGreetingOnly: string;
    actionNeededOne: string;
    actionNeededMany: string;
    allSafe: string;
    dangerLabel: string;
    watchLabel: string;
    safeLabel: string;
    toggleTheme: string;
  };
  quickActions: {
    logReading: string;
    voiceEntry: string;
    addPond: string;
    askAi: string;
  };
  summary: {
    pondsMonitored: string;
    stockWatched: string;
    testsThisWeek: string;
  };
  home: {
    needsAttention: string;
    myPonds: string;
    addPond: string;
    noReadings: string;
    noData: string;
    nh3Label: string;
    tanLabel: string;
    phLabel: string;
    tempLabel: string;
    stockValue: string;
    lastTested: string;
    testedPrefix: string;
    trend72h: string;
    justNow: string;
    minsAgo: (n: number) => string;
    hoursAgo: (n: number) => string;
    daysAgo: (n: number) => string;
    emptyTitle: string;
    emptyBody: string;
    addFirstPond: string;
    tapForDetails: string;
    actionDanger: string;
    actionWatch: string;
    actionSafe: string;
    actionNoData: string;
    ageDays: (days: number) => string;
    preparingStage: string;
  };
  didYouKnow: {
    title: string;
    tips: [string, string, string, string, string];
  };
  safeRanges: {
    title: string;
    safe: string;
    watch: string;
    danger: string;
    shrimpRange1: string;
    shrimpRange2: string;
    shrimpRange3: string;
    fishRange1: string;
    fishRange2: string;
    fishRange3: string;
    unit: string;
    note: string;
  };
  howItWorks: {
    title: string;
    steps: [string, string, string, string];
  };
  onboarding: {
    next: string;
    skip: string;
    letsStart: string;
    addFirstPond: string;
    checklist: {
      hasAmmoniaKit: string;
      hasPhTest: string;
      willGetSoon: string;
    };
    slides: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
  };
  addPond: {
    title: string;
    editTitle: string;
    firstPondTitle: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    defaultFirstName: string;
    defaultNextName: (n: number) => string;
    speciesLabel: string;
    stockLabel: string;
    stockPlaceholder: string;
    sizeLabel: string;
    sizeM2: string;
    sizeAcres: string;
    stageLabel: string;
    stageGrowing: string;
    stagePreparing: string;
    stockingDateLabel: string;
    animalCountLabel: string;
    animalCountPlaceholder: string;
    locationTitle: string;
    findLocation: string;
    findingLocation: string;
    useGps: string;
    gettingGps: string;
    weatherConnectedChip: (place: string, temp: number) => string;
    locationPinnedChip: (place: string) => string;
    gpsPlaceFallback: string;
    errorLocationPlace: string;
    errorLocationNotFound: string;
    errorGps: string;
    cancel: string;
    save: string;
    errorName: string;
    errorStock: string;
    errorSize: string;
    errorAnimalCount: string;
  };
  
account: {
  createTab: string;
  signInTab: string;
  createTitle: string;
  signInTitle: string;
  signInSubtitle: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  mobileLabel: string;
  mobilePlaceholder: string;
  pinLabel: string;
  pinPlaceholder: string;
  savedOnPhone: string;
  createButton: string;
  signInButton: string;
  errorName: string;
  errorMobile: string;
  errorPin: string;
  errorNoAccount: string;
  errorWrongPin: string;
  errorCrypto: string;
};

  farmSetup: {
    stepOf: (step: number, total: number) => string;
    step1Title: string;
    step1Subtitle: string;
    languageLabel: string;
    stateLabel: string;
    statePlaceholder: string;
    districtLabel: string;
    districtPlaceholder: string;
    villageLabel: string;
    villagePlaceholder: string;
    errorState: string;
    errorDistrict: string;
    step2Title: string;
    step2Subtitle: string;
    whatDoYouFarm: string;
    farmTypes: Record<FarmType, string>;
    cultureSystemLabel: string;
    cultureSystems: Record<CultureSystem, string>;
    numberOfPonds: string;
    howTestWater: string;
    testMethods: Record<WaterTestMethod, string>;
    step3Title: string;
    step3Subtitle: string;
    fishGroupTitle: string;
    shrimpGroupTitle: string;
    errorSpecies: string;
    back: string;
    next: string;
    finish: string;
    step2TitleNew: string;
    step2SubtitleNew: string;
    step3TitleNew: string;
    step3SubtitleNew: string;
    signedInAs: (name: string) => string;
    selectFishOrShrimpHint: string;
  };
  speciesCatalog: {
    labels: Record<CulturedSpeciesId, string>;
    pondDisplay: Record<CulturedSpeciesId, string>;
  };
  detail: {
    currentNh3: string;
    waterParams: string;
    historyTitle: string;
    stockAtRisk: string;
    recommendedActions: string;
    logNewTest: string;
    close: string;
    editPond: string;
    deletePond: string;
    confirmDelete: string;
    cancelDelete: string;
  };
  reading: {
    title: string;
    subtitle: string;
    selectPond: string;
    speciesLabel: string;
    tanInput: string;
    tanHint: string;
    phInput: string;
    phHint: string;
    tempInput: string;
    tempHint: string;
    waterTempEstimatedChip: (temp: string) => string;
    waterTempSavedChip: (temp: string) => string;
    waterTempCustomChip: (temp: string) => string;
    waterTempLoading: string;
    editTempLink: string;
    useWeatherTempLink: string;
    tryExample: string;
    allValid: string;
    enterValues: string;
    checkPond: string;
    noPondsTitle: string;
    noPonds: string;
    goHome: string;
    errorTan: string;
    errorPh: string;
    errorTemp: string;
  };
  result: {
    title: string;
    nh3Label: string;
    totalAmmoniaLabel: string;
    phLabel: string;
    tempLabel: string;
    trendLabel: string;
    limitLine: string;
    confidenceChip: string;
    forecastChip: string;
    chartTitle: string;
    nowLabel: string;
    forecast6hLabel: string;
    addOneMore: string;
    checkAnother: string;
    backHome: string;
  };
  alerts: {
    title: string;
    subtitle: string;
    allClearTitle: string;
    allClearBody: string;
    stockRisk: string;
    risingFast: string;
    steadyWatch: string;
    actionSteps: string;
    acknowledge: string;
    acknowledged: string;
    testNow: string;
    dangerSteps: [string, string, string];
    watchSteps: [string, string, string];
    safeTip: string;
  };
  profile: {
    title: string;
    subtitle: string;
    farmerDetails: string;
    farmerName: string;
    farmName: string;
    location: string;
    saveProfile: string;
    profileSaved: string;
    preferences: string;
    languageLabel: string;
    appearanceLabel: string;
    lightMode: string;
    darkMode: string;
    thresholdsTitle: string;
    shrimpLimits: string;
    fishLimits: string;
    modelDetails: {
      title: string;
      trainingNote: string;
      accuracy: string;
      treesSummary: string;
      importanceTitle: string;
      confusionTitle: string;
      actualLabel: string;
      predictedLabel: string;
      footerNote: string;
      features: {
        nh3: string;
        tan: string;
        ph: string;
        temp: string;
        trend: string;
        species: string;
      };
    };
    demoSection: string;
    demoDescription: string;
    loadSample: string;
    removeSample: string;
    sampleLoaded: string;
    sampleRemoved: string;
    edit: string;
    cancel: string;
    save: string;
    editProfile: string;
    signOut: string;
    signedInNote: string;
    farmerSection: string;
    farmSummarySection: string;
    speciesSection: string;
    mobileLabel: string;
    stateDistrictLabel: string;
    notSet: string;
    pondsUnit: (n: number) => string;
    savedToast: string;
    resetTitle: string;
    resetDescription: string;
    resetButton: string;
    resetConfirmText: string;
    resetConfirmYes: string;
    heroImageTitle: string;
    heroImageUpload: string;
    heroImageReset: string;
  };
  culture: {
    modeSwitch: {
      monitor: string;
      startCulture: string;
    };
    preparingPondsTitle: string;
    noPreparingTitle: string;
    noPreparingBody: string;
    addPreparingPond: string;
    openGuide: string;
    nextThreeTasks: string;
    allTasksDone: string;
    readyToStock: string;
    iveStockedButton: string;
    stockModalTitle: string;
    stockModalSubtitle: (pondName: string) => string;
    stockDateLabel: string;
    animalCountLabel: string;
    animalCountPlaceholder: string;
    stockErrorDate: string;
    stockErrorCount: string;
    selectPondLabel: string;
    noPondsSelectedNote: string;
    preparingHintBanner: string;
    tabs: {
      prepare: string;
      feed: string;
      ammonia: string;
      watch: string;
    };
    prepare: {
      title: string;
      subtitle: string;
      progressLabel: (done: number, total: number) => string;
      tasks: {
        dry_sun: string;
        remove_sludge: string;
        apply_lime: string;
        fill_filter: string;
        prepare_water: string;
        test_aerators: string;
        test_before_stock: string;
        acclimatise: string;
        stock_morning: string;
      };
    };
    feed: {
      title: string;
      subtitle: string;
      animalsLabel: string;
      avgWeightLabel: string;
      survivalLabel: string;
      rateRangeLabel: (min: number, max: number, mid: number) => string;
      mealsRangeLabel: (range: string) => string;
      totalFeedLabel: string;
      gramsPerMealLabel: string;
      biomassLabel: string;
      timetableTitle: string;
      mealLabel: (n: number) => string;
      reminderText: string;
      logTodayButton: string;
      loggedTodayDone: string;
      chartTitle: string;
      chartEmpty: string;
      kgUnit: string;
      gUnit: string;
    };
    keepAmmonia: {
      title: string;
      subtitle: string;
      testNow: string;
      weeks: Array<{
        title: string;
        badge: string;
        actions: string[];
      }>;
    };
    whatToWatch: {
      safeRangesTitle: string;
      groupLabel: (speciesName: string) => string;
      warningTitle: string;
      warningSubtitle: string;
      testNow: string;
      signs: Array<{
        title: string;
        detail: string;
      }>;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'Aqua-Cult',
    tagline: 'Pond Ammonia Monitor',
    nav: {
      home: 'Home',
      reading: 'Reading',
      alerts: 'Alerts',
      profile: 'Profile',
    },
    status: {
      safe: 'Safe',
      watch: 'Watch',
      danger: 'Danger',
    },
    species: {
      shrimp: 'Shrimp',
      fish: 'Fish',
    },
    header: {
      greeting: 'Namaste, {name}',
      morningGreeting: 'Good morning, {name}',
      afternoonGreeting: 'Good afternoon, {name}',
      eveningGreeting: 'Good evening, {name}',
      morningGreetingOnly: 'Good morning',
      afternoonGreetingOnly: 'Good afternoon',
      eveningGreetingOnly: 'Good evening',
      actionNeededOne: '1 pond needs action now',
      actionNeededMany: '{n} ponds need action now',
      allSafe: 'All your ponds look fine',
      dangerLabel: 'Danger',
      watchLabel: 'Watch',
      safeLabel: 'Safe',
      toggleTheme: 'Toggle light or dark mode',
    },
    quickActions: {
      logReading: 'Log reading',
      voiceEntry: 'Voice entry',
      addPond: 'Add pond',
      askAi: 'Ask AI',
    },
    summary: {
      pondsMonitored: 'Ponds monitored',
      stockWatched: 'Stock watched',
      testsThisWeek: 'Tests this week',
    },
    home: {
      needsAttention: 'Needs attention',
      myPonds: 'Your ponds',
      addPond: '+ Add pond',
      noReadings: 'No readings yet',
      noData: 'No data',
      nh3Label: 'Toxic NH₃',
      tanLabel: 'TAN',
      phLabel: 'pH',
      tempLabel: 'Temp',
      stockValue: 'Stock value',
      lastTested: 'Tested',
      testedPrefix: 'tested',
      trend72h: 'Last readings',
      justNow: 'Just now',
      minsAgo: (n) => `${n} min ago`,
      hoursAgo: (n) => `${n}h ago`,
      daysAgo: (n) => `${n}d ago`,
      emptyTitle: 'Add your first pond',
      emptyBody: 'Start tracking toxic ammonia in seconds and protect your fish or shrimp stock.',
      addFirstPond: 'Add your first pond',
      tapForDetails: 'View 72h chart',
      actionDanger: 'Stop feeding and aerate now',
      actionWatch: 'Cut feed by half and check aerators',
      actionSafe: 'Keep regular feeding and testing',
      actionNoData: 'Take first water test now',
      ageDays: (days) => (days === 1 ? '1 day' : `${days} days`),
      preparingStage: 'Preparing',
    },
    didYouKnow: {
      title: 'Did you know?',
      tips: [
        'Warm, high-pH water makes ammonia far more toxic. The same reading can be safe in the morning and dangerous in the afternoon.',
        'Overfeeding is the most common cause of ammonia spikes. Remove food that is not eaten within 30 minutes.',
        'Test at the same times every day, for example early morning and mid-afternoon, so trends are easy to compare.',
        'Change only 20-30% of the water at once. Large changes can shock fish and shrimp.',
        'Fish gasping at the surface often means low oxygen or high ammonia. Aerate first, then test.',
      ],
    },
    safeRanges: {
      title: 'Safe ranges',
      safe: 'Safe',
      watch: 'Watch',
      danger: 'Danger',
      shrimpRange1: '0–0.03',
      shrimpRange2: '0.03–0.06',
      shrimpRange3: '> 0.06',
      fishRange1: '0–0.05',
      fishRange2: '0.05–0.10',
      fishRange3: '> 0.10',
      unit: 'mg/L',
      note: 'Toxic NH3 depends on total ammonia, pH and temperature.',
    },
    howItWorks: {
      title: 'How Aqua-Cult works',
      steps: [
        'Test your water',
        'Enter the readings',
        'AI checks the risk',
        'Get clear advice',
      ],
    },
    onboarding: {
      next: 'Next',
      skip: 'Skip',
      letsStart: "Let's start",
      addFirstPond: 'Add your first pond',
      checklist: {
        hasAmmoniaKit: 'I have an ammonia kit',
        hasPhTest: 'I have pH strips or a meter',
        willGetSoon: "I'll get them soon",
      },
      slides: [
        {
          title: "Know before it's too late",
          body: 'Aqua-Cult warns you hours before toxic ammonia harms your fish or shrimp, protecting your pond harvest.',
        },
        {
          title: 'How it works',
          body: 'Test your water, enter ammonia and pH, AI checks the risk, and you get clear advice right away.',
        },
        {
          title: 'What you need',
          body: 'An ammonia test kit, pH strips or a meter, and your phone (internet is used for weather and AI advice; readings are saved offline).',
        },
        {
          title: "What we'll ask",
          body: 'Your fish or shrimp species, your pond details, and its location so water temperature updates automatically.',
        },
        {
          title: 'Ready?',
          body: "Let's set up your farm in 3 quick steps and start protecting your ponds.",
        },
      ],
    },
    addPond: {
      title: 'Add New Pond',
      editTitle: 'Edit Pond',
      firstPondTitle: 'Add your first pond',
      subtitle: 'Track ammonia levels and protect your stock.',
      nameLabel: 'Pond name',
      namePlaceholder: 'e.g. East Shrimp Pond',
      defaultFirstName: 'Pond 1',
      defaultNextName: (n) => `Pond ${n}`,
      speciesLabel: 'Species',
      stockLabel: 'Stock value (₹)',
      stockPlaceholder: 'e.g. 150000',
      sizeLabel: 'Pond size',
      sizeM2: 'm²',
      sizeAcres: 'acres',
      stageLabel: 'Is it already running or starting soon?',
      stageGrowing: 'Already running',
      stagePreparing: 'Starting soon',
      stockingDateLabel: 'Stocking date',
      animalCountLabel: 'Number of animals (optional)',
      animalCountPlaceholder: 'e.g. 50000',
      locationTitle: 'Pond location',
      findLocation: 'Find my location',
      findingLocation: 'Finding…',
      useGps: 'Use my GPS',
      gettingGps: 'Getting GPS…',
      weatherConnectedChip: (place, temp) =>
        `📍 ${place} · Weather connected ✓ ${Math.round(temp)}°C`,
      locationPinnedChip: (place) => `📍 ${place}`,
      gpsPlaceFallback: 'GPS location',
      errorLocationPlace: 'Enter a village, district, or state first.',
      errorLocationNotFound: 'Could not find that place. Try your district or Use my GPS.',
      errorGps: 'Could not get GPS location. Please type your location above.',
      cancel: 'Cancel',
      save: 'Save Pond',
      errorName: 'Please enter a pond name.',
      errorStock: 'Please enter a valid stock value in rupees.',
      errorSize: 'Please enter a valid pond size.',
      errorAnimalCount: 'Please enter a valid number of animals.',
    },
    account: {
      createTab: 'Create your account',
      signInTab: 'Sign in',
      createTitle: 'Create your account',
      signInTitle: 'Sign in on this phone',
      signInSubtitle: 'Enter your 10-digit mobile number and 4-digit PIN.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'e.g. Suresh Patil',
      mobileLabel: 'Mobile number',
      mobilePlaceholder: '10-digit mobile number',
      pinLabel: '4-digit PIN',
      pinPlaceholder: '4 digits',
      savedOnPhone: 'Your data is saved on this phone.',
      createButton: 'Create account',
      signInButton: 'Sign in',
      errorName: 'Please enter your full name.',
      errorMobile: 'Please enter a valid 10-digit mobile number.',
      errorPin: 'Please enter a 4-digit numeric PIN.',
      errorNoAccount: 'No account found for this mobile number on this phone.',
      errorWrongPin: 'Incorrect PIN. Please check and try again.',
      errorCrypto: 'PIN security is unavailable in this browser.',
    },
    farmSetup: {
      stepOf: (step, total) => `Step ${step} of ${total}`,
      step1Title: 'About you',
      step1Subtitle: 'Choose your language and farm location.',
      languageLabel: 'Language',
      stateLabel: 'State',
      statePlaceholder: 'Type or tap a state',
      districtLabel: 'District',
      districtPlaceholder: 'e.g. Mandya or Nellore',
      villageLabel: 'Village (optional)',
      villagePlaceholder: 'e.g. Maddur',
      errorState: 'Please enter or select your state.',
      errorDistrict: 'Please enter your district.',
      step2Title: 'Your farm',
      step2Subtitle: 'Tell us about your ponds and water testing.',
      whatDoYouFarm: 'What do you farm?',
      farmTypes: {
        fish: 'Fish',
        shrimp: 'Shrimp',
        both: 'Both',
      },
      cultureSystemLabel: 'Culture system',
      cultureSystems: {
        earthen: 'Earthen pond',
        biofloc: 'Biofloc',
        ras: 'RAS (recirculating)',
        cage_tank: 'Cage or tank',
      },
      numberOfPonds: 'Number of ponds',
      howTestWater: 'How do you test your water?',
      testMethods: {
        liquid_kit: 'Liquid test kit',
        test_strips: 'Test strips',
        digital_meter: 'Digital meter',
        none_yet: "I don't test yet",
      },
      step3Title: 'What do you grow',
      step3Subtitle: 'Select all species you grow in your ponds.',
      fishGroupTitle: 'Fish',
      shrimpGroupTitle: 'Shrimp & Prawns',
      errorSpecies: 'Please select at least one species.',
      back: 'Back',
      next: 'Next',
      finish: 'Finish',
      step2TitleNew: 'About you',
      step2SubtitleNew: 'Create your local account or sign in to continue.',
      step3TitleNew: 'Your first pond',
      step3SubtitleNew: 'Add your pond details and location for local water temperature.',
      signedInAs: (name) => `Signed in as ${name}`,
      selectFishOrShrimpHint: 'Tap Fish, Shrimp, or both.',
    },
    speciesCatalog: {
      labels: {
        rohu: 'Rohu',
        catla: 'Catla',
        mrigal: 'Mrigal',
        tilapia: 'Tilapia',
        pangasius: 'Pangasius',
        catfish: 'Catfish (Magur/Singhi)',
        common_carp: 'Common carp',
        fish_other: 'Other',
        vannamei: 'Vannamei',
        black_tiger: 'Black tiger',
        giant_prawn: 'Giant freshwater prawn (Macrobrachium)',
        shrimp_other: 'Other',
      },
      pondDisplay: {
        rohu: 'Rohu',
        catla: 'Catla',
        mrigal: 'Mrigal',
        tilapia: 'Tilapia',
        pangasius: 'Pangasius',
        catfish: 'Catfish (Magur/Singhi)',
        common_carp: 'Common carp',
        fish_other: 'Fish (Other)',
        vannamei: 'Vannamei shrimp',
        black_tiger: 'Black tiger shrimp',
        giant_prawn: 'Giant freshwater prawn',
        shrimp_other: 'Shrimp (Other)',
      },
    },
    detail: {
      currentNh3: 'Current Un-ionized NH₃',
      waterParams: 'Latest Water Readings',
      historyTitle: '72-Hour NH₃ Trend (mg/L)',
      stockAtRisk: 'Stock Value',
      recommendedActions: 'Recommended Action',
      logNewTest: 'Log New Reading',
      close: 'Close',
      editPond: 'Edit pond',
      deletePond: 'Remove pond',
      confirmDelete: 'Confirm remove',
      cancelDelete: 'Keep',
    },
    reading: {
      title: 'Check Pond Water',
      subtitle: 'Enter total ammonia and pH. Water temperature updates from local weather.',
      selectPond: 'Select Pond',
      speciesLabel: 'Species',
      tanInput: 'Total ammonia',
      tanHint: 'From your test kit',
      phInput: 'pH',
      phHint: 'From pH strip or meter',
      tempInput: 'Water temperature',
      tempHint: 'Manual temperature override',
      waterTempEstimatedChip: (temp) =>
        `🌡 Water temp ${temp}°C · estimated from local weather`,
      waterTempSavedChip: (temp) =>
        `🌡 Water temp ${temp}°C · last saved value`,
      waterTempCustomChip: (temp) =>
        `🌡 Water temp ${temp}°C · custom value`,
      waterTempLoading: 'Getting local weather temperature…',
      editTempLink: 'Edit',
      useWeatherTempLink: 'Use weather',
      tryExample: 'Try an example',
      allValid: 'All values look valid',
      enterValues: 'Enter ammonia and pH above',
      checkPond: 'Check my pond',
      noPondsTitle: 'Add your first pond to check water',
      noPonds: 'Create a pond below and you will go straight to logging your first test.',
      goHome: 'Go to Home',
      errorTan: 'Please enter total ammonia between 0 and 20 mg/L.',
      errorPh: 'Please enter a valid pH between 4 and 11.',
      errorTemp: 'Please enter a temperature between 0 and 45 °C.',
    },
    result: {
      title: 'Water Check Result',
      nh3Label: 'Toxic NH₃',
      totalAmmoniaLabel: 'Total ammonia',
      phLabel: 'pH',
      tempLabel: 'Temperature',
      trendLabel: '6-hour trend',
      limitLine: 'Toxic NH3 {x} mg/L, limit {y}',
      confidenceChip: 'Confidence {n}%',
      forecastChip: 'In 6 h about {z} mg/L',
      chartTitle: '48-hour NH₃ & 6-hour forecast',
      nowLabel: 'Now',
      forecast6hLabel: '+6h',
      addOneMore: 'Add one more reading to see the trend',
      checkAnother: 'Check another reading',
      backHome: 'Back to Home',
    },
    alerts: {
      title: 'Early Warnings',
      subtitle: 'Ponds where rising NH₃ or high pH threatens stock.',
      allClearTitle: 'All ponds within safe NH₃ range',
      allClearBody: 'Continue routine morning and evening water testing.',
      stockRisk: 'Stock at risk',
      risingFast: 'NH₃ rising rapidly',
      steadyWatch: 'Elevated ammonia watch',
      actionSteps: 'Immediate steps',
      acknowledge: 'Mark checked',
      acknowledged: 'Checked',
      testNow: 'Retest pond',
      dangerSteps: [
        'Stop feeding immediately for 12–24 hours to halt ammonia buildup.',
        'Run all aerators continuously and exchange 25–30% fresh water.',
        'Apply zeolite or approved probiotic/binder and retest in 4 hours.',
      ],
      watchSteps: [
        'Reduce feed ration by 30–50% until NH₃ drops below threshold.',
        'Check aerator operation, especially during afternoon pH peaks.',
        'Prepare fresh water for partial exchange and retest in 6 hours.',
      ],
      safeTip: 'Water chemistry is balanced. Keep standard feeding and aeration schedule.',
    },
    profile: {
      title: 'Farm Profile',
      subtitle: 'Manage farm details, language, and safety thresholds.',
      farmerDetails: 'Farmer & Farm Details',
      farmerName: 'Farmer name',
      farmName: 'Farm name',
      location: 'Village / District',
      saveProfile: 'Save Profile',
      profileSaved: 'Profile saved.',
      preferences: 'App Preferences',
      languageLabel: 'Language',
      appearanceLabel: 'Display theme',
      lightMode: 'Light',
      darkMode: 'Dark',
      thresholdsTitle: 'NH₃ Safety Thresholds (mg/L)',
      shrimpLimits: 'Shrimp: Safe < 0.03 · Watch 0.03–0.06 · Danger ≥ 0.06',
      fishLimits: 'Fish: Safe < 0.05 · Watch 0.05–0.10 · Danger ≥ 0.10',
      modelDetails: {
        title: 'Model details',
        trainingNote: 'Training Random Forest risk model…',
        accuracy: 'Accuracy',
        treesSummary: '30 trees · depth 6 · 600 holdout tests',
        importanceTitle: 'Feature importance',
        confusionTitle: 'Confusion matrix (20% holdout)',
        actualLabel: 'Actual',
        predictedLabel: 'Predicted',
        footerNote: 'Trained on simulated and public aquaculture data.',
        features: {
          nh3: 'Toxic NH₃',
          tan: 'Total ammonia',
          ph: 'pH',
          temp: 'Temperature',
          trend: '6-hour NH₃ trend',
          species: 'Species',
        },
      },
      demoSection: 'Sample Ponds',
      demoDescription: 'Load 3 sample ponds with 72 hourly readings or remove only the sample ponds.',
      loadSample: 'Load sample ponds',
      removeSample: 'Remove sample ponds',
      sampleLoaded: 'Sample ponds loaded.',
      sampleRemoved: 'Sample ponds removed.',
      edit: 'Edit',
      cancel: 'Cancel',
      save: 'Save',
      editProfile: 'Edit profile',
      signOut: 'Sign out',
      signedInNote: 'Your data is saved on this phone.',
      farmerSection: "Farmer's details",
      farmSummarySection: 'Farm summary',
      speciesSection: 'Species you grow',
      mobileLabel: 'Mobile',
      stateDistrictLabel: 'Location',
      notSet: 'Not set',
      pondsUnit: (n) => (n === 1 ? '1 pond' : `${n} ponds`),
      savedToast: 'Saved ✓',
      resetTitle: 'Reset all data',
      resetDescription: 'Clear your account, farm profile, ponds, and readings from this phone.',
      resetButton: 'Reset all data',
      resetConfirmText: 'This will permanently erase all saved data on this phone. Continue?',
      resetConfirmYes: 'Yes, reset all data',
      heroImageTitle: 'Home banner photo',
      heroImageUpload: 'Upload farm photo',
      heroImageReset: 'Use pond illustration',
    },
    culture: {
      modeSwitch: {
        monitor: 'Monitor',
        startCulture: 'Start new culture',
      },
      preparingPondsTitle: 'Ponds being prepared',
      noPreparingTitle: 'No pond in preparation right now',
      noPreparingBody: 'Add a pond as "Starting soon" to track pond preparation, or use the tabs below for feed and ammonia planning.',
      addPreparingPond: '+ Add preparing pond',
      openGuide: 'Open guide',
      nextThreeTasks: 'Next 3 tasks',
      allTasksDone: 'All preparation checks completed — ready to stock!',
      readyToStock: 'Ready to stock',
      iveStockedButton: "I've stocked this pond",
      stockModalTitle: 'Stock this pond',
      stockModalSubtitle: (pondName) =>
        `Enter the stocking date and seed count to move ${pondName} into active monitoring.`,
      stockDateLabel: 'Stocking date',
      animalCountLabel: 'Number of animals',
      animalCountPlaceholder: 'e.g. 50000',
      stockErrorDate: 'Please select a valid stocking date.',
      stockErrorCount: 'Please enter how many animals were stocked (1 or more).',
      selectPondLabel: 'Pond',
      noPondsSelectedNote: 'Showing guide for a sample pond. Add your own pond to save pond-specific checklists and feed logs.',
      preparingHintBanner: 'Being prepared · tap to open Start new culture guide',
      tabs: {
        prepare: 'Prepare',
        feed: 'Feed calculator',
        ammonia: 'Keep ammonia low',
        watch: 'What to watch',
      },
      prepare: {
        title: 'Pre-stocking pond checklist',
        subtitle: 'Tick each task as your pond gets ready for seed.',
        progressLabel: (done, total) => `${done} of ${total} done`,
        tasks: {
          dry_sun: 'Dry and sun the pond bed 7 to 10 days',
          remove_sludge: 'Remove black sludge',
          apply_lime: 'Apply lime as advised for your soil',
          fill_filter: 'Fill through a fine filter',
          prepare_water: 'Prepare the water (green-brown colour, 30 to 40 cm visibility) before stocking',
          test_aerators: 'Install and test aerators',
          test_before_stock: 'Test ammonia and pH before stocking (ammonia should be near zero)',
          acclimatise: 'Acclimatise the seed to pond temperature',
          stock_morning: 'Stock in the cool early morning',
        },
      },
      feed: {
        title: 'Daily feed calculator',
        subtitle: 'Calculates daily feed from species, average weight, and estimated survival.',
        animalsLabel: 'Number of animals',
        avgWeightLabel: 'Average weight (g)',
        survivalLabel: 'Survival (%)',
        rateRangeLabel: (min, max, mid) =>
          `Typical rate ${min}–${max}% BW/day (using ${mid}%)`,
        mealsRangeLabel: (range) => `${range} meals a day`,
        totalFeedLabel: 'Total feed / day',
        gramsPerMealLabel: 'Per meal',
        biomassLabel: 'Estimated biomass',
        timetableTitle: 'Suggested daily timetable',
        mealLabel: (n) => `Meal ${n}`,
        reminderText:
          'Check the feed tray or surface 1 hour after feeding. Remove leftovers and reduce the next meal.',
        logTodayButton: "Log today's feed",
        loggedTodayDone: "Today's feed logged ✓",
        chartTitle: 'Last 7 days feed (kg)',
        chartEmpty: 'Tap "Log today\'s feed" to start tracking daily feed for this pond.',
        kgUnit: 'kg',
        gUnit: 'g',
      },
      keepAmmonia: {
        title: 'Keep ammonia low week by week',
        subtitle: 'Follow these steps from pond prep through grow-out.',
        testNow: 'Test now',
        weeks: [
          {
            title: 'Before stocking',
            badge: 'Prep',
            actions: [
              'Start with a conservative stocking density',
              'Test ammonia and pH before stocking (ammonia should be near zero)',
            ],
          },
          {
            title: 'Week 1',
            badge: 'Days 1–7',
            actions: [
              'Feed small portions and increase slowly',
              'Test ammonia and pH every morning and mid-afternoon',
            ],
          },
          {
            title: 'Weeks 2 to 4',
            badge: 'Early growth',
            actions: [
              'Never overfeed on cloudy days',
              'Run aerators more at night',
              'Remove leftovers and dead animals',
              'Keep sludge low',
              'Test ammonia and pH every morning and mid-afternoon',
            ],
          },
          {
            title: 'Month 2 onwards',
            badge: 'Grow-out',
            actions: [
              'Partial water exchange of 10 to 20% when ammonia rises',
              'Use probiotics or biofloc carbon as advised locally',
              'Run aerators more at night and keep sludge low',
              'Test ammonia and pH every morning and mid-afternoon',
            ],
          },
        ],
      },
      whatToWatch: {
        safeRangesTitle: 'Safe ranges for toxic NH3',
        groupLabel: (speciesName) => `${speciesName} pond limits`,
        warningTitle: 'Warning signs to check daily',
        warningSubtitle: 'If you notice any of these signs, stop feeding, increase aeration, and test water immediately.',
        testNow: 'Test water now',
        signs: [
          {
            title: 'Surface gasping',
            detail: 'Fish or shrimp crowding near the surface or pond edges early morning.',
          },
          {
            title: 'Not eating',
            detail: 'Feed left untouched on check trays or low feeding activity.',
          },
          {
            title: 'Cloudy or foamy water',
            detail: 'Thick white foam along edges or sudden dark/cloudy water colour.',
          },
          {
            title: 'Bad smell',
            detail: 'Rotten-egg or sharp foul odour coming from water or bottom sludge.',
          },
        ],
      },
    },
  },
  hi: {
    appName: 'एक्वा-कल्ट',
    tagline: 'तालाब अमोनिया मॉनिटर',
    nav: {
      home: 'होम',
      reading: 'रीडिंग',
      alerts: 'अलर्ट',
      profile: 'प्रोफ़ाइल',
    },
    status: {
      safe: 'सुरक्षित',
      watch: 'निगरानी',
      danger: 'खतरा',
    },
    species: {
      shrimp: 'झींगा',
      fish: 'मछली',
    },
    header: {
      greeting: 'नमस्ते, {name}',
      morningGreeting: 'सुप्रभात, {name}',
      afternoonGreeting: 'नमस्कार, {name}',
      eveningGreeting: 'शुभ संध्या, {name}',
      morningGreetingOnly: 'सुप्रभात',
      afternoonGreetingOnly: 'नमस्कार',
      eveningGreetingOnly: 'शुभ संध्या',
      actionNeededOne: '1 तालाब में तुरंत कार्रवाई जरूरी',
      actionNeededMany: '{n} तालाबों में तुरंत कार्रवाई जरूरी',
      allSafe: 'आपके सभी तालाब ठीक दिख रहे हैं',
      dangerLabel: 'खतरा',
      watchLabel: 'निगरानी',
      safeLabel: 'सुरक्षित',
      toggleTheme: 'लाइट या डार्क मोड बदलें',
    },
    quickActions: {
      logReading: 'रीडिंग दर्ज',
      voiceEntry: 'बोलकर दर्ज',
      addPond: 'तालाब जोड़ें',
      askAi: 'AI सलाह',
    },
    summary: {
      pondsMonitored: 'निगरानी तालाब',
      stockWatched: 'सुरक्षित स्टॉक',
      testsThisWeek: 'इस सप्ताह जांच',
    },
    home: {
      needsAttention: 'ध्यान देने योग्य',
      myPonds: 'आपके तालाब',
      addPond: '+ तालाब जोड़ें',
      noReadings: 'अभी कोई रीडिंग नहीं',
      noData: 'कोई डेटा नहीं',
      nh3Label: 'विषाक्त NH₃',
      tanLabel: 'TAN',
      phLabel: 'pH',
      tempLabel: 'तापमान',
      stockValue: 'स्टॉक मूल्य',
      lastTested: 'जांच',
      testedPrefix: 'जांच',
      trend72h: 'हाल की रीडिंग',
      justNow: 'अभी',
      minsAgo: (n) => `${n} मि. पहले`,
      hoursAgo: (n) => `${n} घं. पहले`,
      daysAgo: (n) => `${n} दिन पहले`,
      emptyTitle: 'अपना पहला तालाब जोड़ें',
      emptyBody: 'कुछ ही सेकंड में विषाक्त अमोनिया की जांच शुरू करें और अपने मछली या झींगा स्टॉक को बचाएं।',
      addFirstPond: 'अपना पहला तालाब जोड़ें',
      tapForDetails: '72 घंटे का चार्ट देखें',
      actionDanger: 'दाना अभी बंद करें और एरेशन चलाएं',
      actionWatch: 'दाना आधा करें और एरेटर जांचें',
      actionSafe: 'सामान्य दाना और जांच जारी रखें',
      actionNoData: 'पहली पानी जांच अभी करें',
      ageDays: (days) => `${days} दिन`,
      preparingStage: 'तैयारी में',
    },
    didYouKnow: {
      title: 'क्या आप जानते हैं?',
      tips: [
        'गर्म और उच्च pH वाला पानी अमोनिया को बहुत अधिक ज़हरीला बना देता है। वही रीडिंग सुबह सुरक्षित और दोपहर में खतरनाक हो सकती है।',
        'अधिक दाना देना अमोनिया बढ़ने का सबसे आम कारण है। 30 मिनट में न खाया गया दाना बाहर निकाल दें।',
        'हर दिन एक ही समय पर जांच करें, जैसे सुबह जल्दी और दोपहर में, ताकि बदलाव आसानी से समझ आएं।',
        'एक बार में केवल 20-30% पानी ही बदलें। ज़्यादा पानी बदलने से मछली और झींगा को झटका लग सकता है।',
        'मछलियों का सतह पर आकर हांफना अक्सर कम ऑक्सीजन या उच्च अमोनिया का संकेत है। पहले एरेशन चलाएं, फिर जांच करें।',
      ],
    },
    safeRanges: {
      title: 'सुरक्षित सीमाएं',
      safe: 'सुरक्षित',
      watch: 'निगरानी',
      danger: 'खतरा',
      shrimpRange1: '0–0.03',
      shrimpRange2: '0.03–0.06',
      shrimpRange3: '> 0.06',
      fishRange1: '0–0.05',
      fishRange2: '0.05–0.10',
      fishRange3: '> 0.10',
      unit: 'mg/L',
      note: 'विषाक्त NH3 कुल अमोनिया, pH और तापमान पर निर्भर करता है।',
    },
    howItWorks: {
      title: 'एक्वा-कल्ट कैसे काम करता है',
      steps: [
        'पानी की जांच करें',
        'रीडिंग दर्ज करें',
        'AI जोखिम जांचता है',
        'स्पष्ट सलाह पाएं',
      ],
    },
    onboarding: {
      next: 'आगे बढ़ें',
      skip: 'छोड़ें',
      letsStart: 'शुरू करें',
      addFirstPond: 'अपना पहला तालाब जोड़ें',
      checklist: {
        hasAmmoniaKit: 'मेरे पास अमोनिया किट है',
        hasPhTest: 'मेरे पास pH स्ट्रिप या मीटर है',
        willGetSoon: 'मैं इन्हें जल्द लूँगा',
      },
      slides: [
        {
          title: 'देर होने से पहले जानें',
          body: 'एक्वा-कल्ट मछली या झींगा को नुकसान पहुंचने से कई घंटे पहले बढ़ते ज़हरीले अमोनिया की चेतावनी देता है।',
        },
        {
          title: 'यह कैसे काम करता है',
          body: 'पानी जांचें, अमोनिया और pH दर्ज करें, AI जोखिम जांचता है और आपको तुरंत स्पष्ट सलाह देता है।',
        },
        {
          title: 'आपको क्या चाहिए',
          body: 'अमोनिया टेस्ट किट, pH स्ट्रिप्स या मीटर, और आपका फ़ोन (मौसम और AI सलाह के लिए इंटरनेट लगता है; रीडिंग ऑफलाइन सहेजी जाती हैं)।',
        },
        {
          title: 'हम क्या पूछेंगे',
          body: 'आपकी मछली या झींगा प्रजाति, तालाब की जानकारी, और स्थान ताकि पानी का तापमान अपने आप मिल सके।',
        },
        {
          title: 'तैयार हैं?',
          body: 'आइए 3 आसान चरणों में आपका फार्म सेट करें और अपने तालाब को सुरक्षित रखें।',
        },
      ],
    },
    addPond: {
      title: 'नया तालाब जोड़ें',
      editTitle: 'तालाब संपादित करें',
      firstPondTitle: 'अपना पहला तालाब जोड़ें',
      subtitle: 'अमोनिया स्तर ट्रैक करें और अपने स्टॉक को सुरक्षित रखें।',
      nameLabel: 'तालाब का नाम',
      namePlaceholder: 'जैसे: पूर्वी झींगा तालाब',
      defaultFirstName: 'तालाब 1',
      defaultNextName: (n) => `तालाब ${n}`,
      speciesLabel: 'प्रजाति',
      stockLabel: 'स्टॉक मूल्य (₹)',
      stockPlaceholder: 'जैसे: 150000',
      sizeLabel: 'तालाब का आकार',
      sizeM2: 'm²',
      sizeAcres: 'एकड़',
      stageLabel: 'क्या यह पहले से चल रहा है या जल्द शुरू होगा?',
      stageGrowing: 'चल रहा है',
      stagePreparing: 'जल्द शुरू होगा',
      stockingDateLabel: 'बीज डालने की तारीख',
      animalCountLabel: 'मछली/झींगा संख्या (वैकल्पिक)',
      animalCountPlaceholder: 'जैसे: 50000',
      locationTitle: 'तालाब का स्थान',
      findLocation: 'मेरा स्थान खोजें',
      findingLocation: 'खोज रहा है…',
      useGps: 'मेरा GPS उपयोग करें',
      gettingGps: 'GPS मिल रहा है…',
      weatherConnectedChip: (place, temp) =>
        `📍 ${place} · मौसम जुड़ा ✓ ${Math.round(temp)}°C`,
      locationPinnedChip: (place) => `📍 ${place}`,
      gpsPlaceFallback: 'GPS स्थान',
      errorLocationPlace: 'कृपया पहले गाँव, जिला या राज्य दर्ज करें।',
      errorLocationNotFound: 'यह स्थान नहीं मिला। जिला आज़माएं या GPS उपयोग करें।',
      errorGps: 'GPS स्थान नहीं मिल सका। कृपया ऊपर स्थान लिखें।',
      cancel: 'रद्द करें',
      save: 'तालाब सहेजें',
      errorName: 'कृपया तालाब का नाम दर्ज करें।',
      errorStock: 'कृपया रुपये में सही स्टॉक मूल्य दर्ज करें।',
      errorSize: 'कृपया तालाब का सही आकार दर्ज करें।',
      errorAnimalCount: 'कृपया सही संख्या दर्ज करें।',
    },
    account: {
      createTab: 'अपना खाता बनाएं',
      signInTab: 'साइन इन',
      createTitle: 'अपना खाता बनाएं',
      signInTitle: 'इस फ़ोन पर साइन इन करें',
      signInSubtitle: 'अपना 10 अंकों का मोबाइल नंबर और 4 अंकों का पिन दर्ज करें।',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'जैसे: सुरेश पाटिल',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
      pinLabel: '4-अंकों का पिन',
      pinPlaceholder: '4 अंक',
      savedOnPhone: 'आपका डेटा इसी फ़ोन पर सहेजा जाता है।',
      createButton: 'खाता बनाएं',
      signInButton: 'साइन इन करें',
      errorName: 'कृपया अपना पूरा नाम दर्ज करें।',
      errorMobile: 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।',
      errorPin: 'कृपया 4 अंकों का संख्यात्मक पिन दर्ज करें।',
      errorNoAccount: 'इस फ़ोन पर इस मोबाइल नंबर का कोई खाता नहीं मिला।',
      errorWrongPin: 'गलत पिन। कृपया जांचें और फिर प्रयास करें।',
      errorCrypto: 'इस ब्राउज़र में पिन सुरक्षा उपलब्ध नहीं है।',
    },
    farmSetup: {
      stepOf: (step, total) => `चरण ${step} / ${total}`,
      step1Title: 'आपके बारे में',
      step1Subtitle: 'अपनी भाषा और फार्म का स्थान चुनें।',
      languageLabel: 'भाषा',
      stateLabel: 'राज्य',
      statePlaceholder: 'राज्य लिखें या चुनें',
      districtLabel: 'जिला',
      districtPlaceholder: 'जैसे: नेल्लोर या मांड्या',
      villageLabel: 'गाँव (वैकल्पिक)',
      villagePlaceholder: 'जैसे: मद्दूर',
      errorState: 'कृपया अपना राज्य चुनें या दर्ज करें।',
      errorDistrict: 'कृपया अपना जिला दर्ज करें।',
      step2Title: 'आपका फार्म',
      step2Subtitle: 'अपने तालाबों और पानी जांच की जानकारी दें।',
      whatDoYouFarm: 'आप क्या पालते हैं?',
      farmTypes: {
        fish: 'मछली',
        shrimp: 'झींगा',
        both: 'दोनों',
      },
      cultureSystemLabel: 'पालन प्रणाली',
      cultureSystems: {
        earthen: 'मिट्टी का तालाब',
        biofloc: 'बायोफ्लॉक',
        ras: 'RAS (रीसर्कुलेटिंग)',
        cage_tank: 'केज या टैंक',
      },
      numberOfPonds: 'तालाबों की संख्या',
      howTestWater: 'आप पानी की जांच कैसे करते हैं?',
      testMethods: {
        liquid_kit: 'लिक्विड टेस्ट किट',
        test_strips: 'टेस्ट स्ट्रिप्स',
        digital_meter: 'डिजिटल मीटर',
        none_yet: 'मैं अभी जांच नहीं करता',
      },
      step3Title: 'आप क्या पालते हैं',
      step3Subtitle: 'अपने तालाबों की सभी प्रजातियाँ चुनें।',
      fishGroupTitle: 'मछली',
      shrimpGroupTitle: 'झींगा और प्रॉन',
      errorSpecies: 'कृपया कम से कम एक प्रजाति चुनें।',
      back: 'पीछे',
      next: 'आगे',
      finish: 'पूरा करें',
      step2TitleNew: 'आपके बारे में',
      step2SubtitleNew: 'आगे बढ़ने के लिए अपना खाता बनाएं या साइन इन करें।',
      step3TitleNew: 'आपका पहला तालाब',
      step3SubtitleNew: 'तालाब की जानकारी और स्थानीय तापमान के लिए स्थान जोड़ें।',
      signedInAs: (name) => `${name} के रूप में लॉग इन`,
      selectFishOrShrimpHint: 'मछली, झींगा या दोनों चुनें।',
    },
    speciesCatalog: {
      labels: {
        rohu: 'रोहू',
        catla: 'कतला',
        mrigal: 'मृगल',
        tilapia: 'तिलापिया',
        pangasius: 'पंगासियस',
        catfish: 'कैटफ़िश (मांगुर/सिंघी)',
        common_carp: 'कॉमन कार्प',
        fish_other: 'अन्य',
        vannamei: 'वन्नामेई',
        black_tiger: 'ब्लैक टाइगर',
        giant_prawn: 'विशाल मीठे पानी का झींगा (मैक्रोब्रैकियम)',
        shrimp_other: 'अन्य',
      },
      pondDisplay: {
        rohu: 'रोहू',
        catla: 'कतला',
        mrigal: 'मृगल',
        tilapia: 'तिलापिया',
        pangasius: 'पंगासियस',
        catfish: 'कैटफ़िश (मांगुर/सिंघी)',
        common_carp: 'कॉमन कार्प',
        fish_other: 'अन्य मछली',
        vannamei: 'वन्नामेई झींगा',
        black_tiger: 'ब्लैक टाइगर झींगा',
        giant_prawn: 'मीठे पानी का झींगा',
        shrimp_other: 'अन्य झींगा',
      },
    },
    detail: {
      currentNh3: 'वर्तमान विषाक्त NH₃',
      waterParams: 'ताजा पानी की जांच',
      historyTitle: '72 घंटे का NH₃ ग्राफ़ (mg/L)',
      stockAtRisk: 'स्टॉक मूल्य',
      recommendedActions: 'अनुशंसित कार्रवाई',
      logNewTest: 'नई रीडिंग दर्ज करें',
      close: 'बंद करें',
      editPond: 'तालाब बदलें',
      deletePond: 'तालाब हटाएं',
      confirmDelete: 'हटाना पक्का करें',
      cancelDelete: 'रखें',
    },
    reading: {
      title: 'तालाब के पानी की जांच',
      subtitle: 'कुल अमोनिया और pH दर्ज करें। पानी का तापमान स्थानीय मौसम से अपने आप आता है।',
      selectPond: 'तालाब चुनें',
      speciesLabel: 'प्रजाति',
      tanInput: 'कुल अमोनिया',
      tanHint: 'टेस्ट किट से',
      phInput: 'pH',
      phHint: 'pH स्ट्रिप या मीटर से',
      tempInput: 'पानी का तापमान',
      tempHint: 'मैन्युअल तापमान बदलें',
      waterTempEstimatedChip: (temp) =>
        `🌡 पानी तापमान ${temp}°C · स्थानीय मौसम से अनुमानित`,
      waterTempSavedChip: (temp) =>
        `🌡 पानी तापमान ${temp}°C · अंतिम सहेजा गया मान`,
      waterTempCustomChip: (temp) =>
        `🌡 पानी तापमान ${temp}°C · कस्टम मान`,
      waterTempLoading: 'स्थानीय मौसम से तापमान प्राप्त हो रहा है…',
      editTempLink: 'बदलें',
      useWeatherTempLink: 'मौसम मान',
      tryExample: 'उदाहरण आज़माएं',
      allValid: 'सभी मान सही लग रहे हैं',
      enterValues: 'ऊपर अमोनिया और pH दर्ज करें',
      checkPond: 'मेरा तालाब जांचें',
      noPondsTitle: 'जांच शुरू करने के लिए पहला तालाब जोड़ें',
      noPonds: 'नीचे तालाब जोड़ें और सीधे पहली रीडिंग दर्ज करें।',
      goHome: 'होम पर जाएं',
      errorTan: 'कृपया कुल अमोनिया 0 से 20 mg/L के बीच दर्ज करें।',
      errorPh: 'कृपया सही pH 4 से 11 के बीच दर्ज करें।',
      errorTemp: 'कृपया तापमान 0 से 45 °C के बीच दर्ज करें।',
    },
    result: {
      title: 'पानी जांच परिणाम',
      nh3Label: 'विषाक्त NH₃',
      totalAmmoniaLabel: 'कुल अमोनिया',
      phLabel: 'pH',
      tempLabel: 'तापमान',
      trendLabel: '6 घंटे का रुझान',
      limitLine: 'विषाक्त NH3 {x} mg/L, सीमा {y}',
      confidenceChip: 'विश्वास {n}%',
      forecastChip: '6 घं. में लगभग {z} mg/L',
      chartTitle: '48 घंटे का NH₃ और 6 घंटे का पूर्वानुमान',
      nowLabel: 'अभी',
      forecast6hLabel: '+6घं',
      addOneMore: 'रुझान देखने के लिए एक और रीडिंग जोड़ें',
      checkAnother: 'एक और रीडिंग जांचें',
      backHome: 'होम पर वापस जाएं',
    },
    alerts: {
      title: 'प्रारंभिक चेतावनी',
      subtitle: 'वे तालाब जहाँ बढ़ता NH₃ या उच्च pH स्टॉक के लिए खतरा है।',
      allClearTitle: 'सभी तालाब सुरक्षित NH₃ सीमा में हैं',
      allClearBody: 'सुबह और शाम पानी की नियमित जांच जारी रखें।',
      stockRisk: 'जोखिम में स्टॉक',
      risingFast: 'NH₃ तेजी से बढ़ रहा है',
      steadyWatch: 'बढ़ा हुआ अमोनिया — निगरानी रखें',
      actionSteps: 'तुरंत करने योग्य कदम',
      acknowledge: 'जांचा गया चिह्नित करें',
      acknowledged: 'जांचा गया',
      testNow: 'दोबारा जांचें',
      dangerSteps: [
        'अमोनिया बढ़ना रोकने के लिए 12–24 घंटे के लिए दाना तुरंत बंद करें।',
        'सभी एरेटर लगातार चलाएं और 25–30% ताजा पानी बदलें।',
        'ज़ियोलाइट या स्वीकृत प्रोबायोटिक डालें और 4 घंटे में फिर जांचें।',
      ],
      watchSteps: [
        'NH₃ कम होने तक दाने की मात्रा 30–50% घटा दें।',
        'दोपहर के उच्च pH समय में एरेटर का चलना सुनिश्चित करें।',
        'आंशिक पानी बदलने की तैयारी रखें और 6 घंटे में फिर जांचें।',
      ],
      safeTip: 'पानी की स्थिति संतुलित है। सामान्य दाना और एरेशन जारी रखें।',
    },
    profile: {
      title: 'फार्म प्रोफ़ाइल',
      subtitle: 'फार्म विवरण, भाषा और सुरक्षा सीमाएं प्रबंधित करें।',
      farmerDetails: 'किसान और फार्म विवरण',
      farmerName: 'किसान का नाम',
      farmName: 'फार्म का नाम',
      location: 'गाँव / जिला',
      saveProfile: 'प्रोफ़ाइल सहेजें',
      profileSaved: 'प्रोफ़ाइल सहेजी गई।',
      preferences: 'ऐप सेटिंग्स',
      languageLabel: 'भाषा',
      appearanceLabel: 'डिस्प्ले थीम',
      lightMode: 'लाइट',
      darkMode: 'डार्क',
      thresholdsTitle: 'NH₃ सुरक्षा सीमाएं (mg/L)',
      shrimpLimits: 'झींगा: सुरक्षित < 0.03 · निगरानी 0.03–0.06 · खतरा ≥ 0.06',
      fishLimits: 'मछली: सुरक्षित < 0.05 · निगरानी 0.05–0.10 · खतरा ≥ 0.10',
      modelDetails: {
        title: 'मॉडल विवरण',
        trainingNote: 'रैंडम फॉरेस्ट जोखिम मॉडल तैयार हो रहा है…',
        accuracy: 'सटीकता',
        treesSummary: '30 ट्री · गहराई 6 · 600 परीक्षण सैंपल',
        importanceTitle: 'प्रमुख कारकों का योगदान',
        confusionTitle: 'कन्फ़्यूज़न मैट्रिक्स (20% परीक्षण)',
        actualLabel: 'वास्तविक',
        predictedLabel: 'अनुमानित',
        footerNote: 'सिमुलेटेड और सार्वजनिक जलीय कृषि डेटा पर प्रशिक्षित।',
        features: {
          nh3: 'विषाक्त NH₃',
          tan: 'कुल अमोनिया',
          ph: 'pH',
          temp: 'तापमान',
          trend: '6 घंटे का NH₃ रुझान',
          species: 'प्रजाति',
        },
      },
      demoSection: 'नमूना तालाब',
      demoDescription: '72 घंटे की रीडिंग वाले 3 नमूना तालाब जोड़ें या केवल उन्हें हटाएं।',
      loadSample: 'नमूना तालाब लोड करें',
      removeSample: 'नमूना तालाब हटाएं',
      sampleLoaded: 'नमूना तालाब लोड किए गए।',
      sampleRemoved: 'नमूना तालाब हटा दिए गए।',
      edit: 'बदलें',
      cancel: 'रद्द करें',
      save: 'सहेजें',
      editProfile: 'प्रोफ़ाइल बदलें',
      signOut: 'साइन आउट',
      signedInNote: 'आपका डेटा इसी फ़ोन पर सहेजा जाता है।',
      farmerSection: 'किसान विवरण',
      farmSummarySection: 'फार्म सारांश',
      speciesSection: 'पाली जाने वाली प्रजातियाँ',
      mobileLabel: 'मोबाइल',
      stateDistrictLabel: 'स्थान',
      notSet: 'सेट नहीं',
      pondsUnit: (n) => `${n} तालाब`,
      savedToast: 'सहेजा गया ✓',
      resetTitle: 'सारा डेटा रीसेट करें',
      resetDescription: 'इस फ़ोन से अपना खाता, फार्म प्रोफ़ाइल, तालाब और सभी रीडिंग हटाएं।',
      resetButton: 'सारा डेटा रीसेट करें',
      resetConfirmText: 'इससे इस फ़ोन का सारा सहेजा गया डेटा हमेशा के लिए हट जाएगा। जारी रखें?',
      resetConfirmYes: 'हाँ, सब रीसेट करें',
      heroImageTitle: 'होम बैनर फ़ोटो',
      heroImageUpload: 'फ़ार्म फ़ोटो अपलोड करें',
      heroImageReset: 'तालाब चित्र उपयोग करें',
    },
    culture: {
      modeSwitch: {
        monitor: 'निगरानी',
        startCulture: 'नया पालन शुरू करें',
      },
      preparingPondsTitle: 'तैयारी में चल रहे तालाब',
      noPreparingTitle: 'अभी कोई तालाब तैयारी चरण में नहीं है',
      noPreparingBody: 'तालाब की तैयारी ट्रैक करने के लिए "जल्द शुरू होगा" के रूप में नया तालाब जोड़ें, या नीचे के टैब से चारा व अमोनिया योजना देखें।',
      addPreparingPond: '+ तैयारी वाला तालाब जोड़ें',
      openGuide: 'गाइड खोलें',
      nextThreeTasks: 'अगले 3 काम',
      allTasksDone: 'सभी तैयारी चरण पूरे — अब बीज डाल सकते हैं!',
      readyToStock: 'स्टॉकिंग के लिए तैयार',
      iveStockedButton: 'मैंने इस तालाब में बीज डाल दिया',
      stockModalTitle: 'तालाब में बीज डालने की जानकारी',
      stockModalSubtitle: (pondName) =>
        `${pondName} को सक्रिय निगरानी में ले जाने के लिए बीज डालने की तारीख और संख्या दर्ज करें।`,
      stockDateLabel: 'बीज डालने की तारीख',
      animalCountLabel: 'मछली / झींगों की संख्या',
      animalCountPlaceholder: 'जैसे 50000',
      stockErrorDate: 'कृपया सही स्टॉकिंग तारीख चुनें।',
      stockErrorCount: 'कृपया डाले गए बीज की संख्या (1 या अधिक) दर्ज करें।',
      selectPondLabel: 'तालाब',
      noPondsSelectedNote: 'अभी उदाहरण के लिए गाइड दिखाया जा रहा है। अपनी चेकलिस्ट और चारा लॉग सहेजने के लिए अपना तालाब जोड़ें।',
      preparingHintBanner: 'तैयारी में · गाइड खोलने के लिए टैप करें',
      tabs: {
        prepare: 'तैयारी',
        feed: 'चारा कैलकुलेटर',
        ammonia: 'अमोनिया कम रखें',
        watch: 'क्या ध्यान रखें',
      },
      prepare: {
        title: 'स्टॉकिंग से पहले तालाब की तैयारी',
        subtitle: 'तालाब तैयार होने पर हर काम पर टिक लगाएं।',
        progressLabel: (done, total) => `${total} में से ${done} पूरे`,
        tasks: {
          dry_sun: 'तालाब की तली को 7 से 10 दिन धूप में सुखाएं',
          remove_sludge: 'काली गाद (स्लज) बाहर निकालें',
          apply_lime: 'मिट्टी की जांच के अनुसार चूना डालें',
          fill_filter: 'बारीक जाली (फ़िल्टर) से छानकर पानी भरें',
          prepare_water: 'बीज डालने से पहले पानी तैयार करें (हरा-भूरा रंग, 30 से 40 सेमी पारदर्शिता)',
          test_aerators: 'एरेटर लगाएं और चलाकर जांच लें',
          test_before_stock: 'स्टॉकिंग से पहले अमोनिया और pH जांचें (अमोनिया लगभग शून्य हो)',
          acclimatise: 'बीज को तालाब के तापमान के अनुकूल (एक्लीमटाइज़) करें',
          stock_morning: 'सुबह के ठंडे समय में बीज छोड़ें',
        },
      },
      feed: {
        title: 'दैनिक चारा कैलकुलेटर',
        subtitle: 'प्रजाति, औसत वजन और संभावित जीवित प्रतिशत के आधार पर दैनिक चारा निकालें।',
        animalsLabel: 'मछली / झींगों की संख्या',
        avgWeightLabel: 'औसत वजन (ग्राम)',
        survivalLabel: 'जीवित रहने की दर (%)',
        rateRangeLabel: (min, max, mid) =>
          `सामान्य दर: शरीर के वजन का ${min}–${max}%/दिन (${mid}% उपयोग)`,
        mealsRangeLabel: (range) => `दिन में ${range} बार भोजन`,
        totalFeedLabel: 'कुल दैनिक चारा',
        gramsPerMealLabel: 'प्रति बार मात्रा',
        biomassLabel: 'अनुमानित बायोमास',
        timetableTitle: 'सुझावित दैनिक समय-सारणी',
        mealLabel: (n) => `भोजन ${n}`,
        reminderText:
          'चारा डालने के 1 घंटे बाद चेक ट्रे या सतह देखें। बचा हुआ चारा निकालें और अगली बार मात्रा कम करें।',
        logTodayButton: 'आज का चारा दर्ज करें',
        loggedTodayDone: 'आज का चारा सहेजा गया ✓',
        chartTitle: 'पिछले 7 दिनों का चारा (किग्रा)',
        chartEmpty: 'इस तालाब का दैनिक चारा चार्ट देखने के लिए "आज का चारा दर्ज करें" दबाएं।',
        kgUnit: 'किग्रा',
        gUnit: 'ग्रा',
      },
      keepAmmonia: {
        title: 'सप्ताह-दर-सप्ताह अमोनिया कम रखें',
        subtitle: 'तालाब तैयारी से लेकर पूरे पालन के दौरान इन नियमों का पालन करें।',
        testNow: 'अभी जांचें',
        weeks: [
          {
            title: 'स्टॉकिंग से पहले',
            badge: 'तैयारी',
            actions: [
              'शुरुआत में संतुलित और कम स्टॉकिंग घनत्व रखें',
              'स्टॉकिंग से पहले अमोनिया और pH जांचें (अमोनिया लगभग शून्य हो)',
            ],
          },
          {
            title: 'सप्ताह 1',
            badge: 'दिन 1–7',
            actions: [
              'थोड़ा-थोड़ा चारा दें और धीरे-धीरे बढ़ाएं',
              'हर सुबह और दोपहर बाद अमोनिया व pH की जांच करें',
            ],
          },
          {
            title: 'सप्ताह 2 से 4',
            badge: 'शुरुआती बढ़वार',
            actions: [
              'बादल छाए दिनों में कभी भी अधिक चारा न दें',
              'रात के समय एरेटर अधिक चलाएं',
              'बचा हुआ चारा और मृत जीव तुरंत निकालें',
              'तली में गाद कम रखें',
              'हर सुबह और दोपहर बाद अमोनिया व pH की जांच करें',
            ],
          },
          {
            title: 'महीना 2 से आगे',
            badge: 'मुख्य बढ़वार',
            actions: [
              'अमोनिया बढ़ने पर 10 से 20% पानी आंशिक रूप से बदलें',
              'स्थानीय सलाह अनुसार प्रोबायोटिक्स या बायोफ्लॉक कार्बन का उपयोग करें',
              'रात में एरेटर अधिक चलाएं और गाद कम रखें',
              'हर सुबह और दोपहर बाद अमोनिया व pH की जांच करें',
            ],
          },
        ],
      },
      whatToWatch: {
        safeRangesTitle: 'विषैली NH3 के सुरक्षित स्तर',
        groupLabel: (speciesName) => `${speciesName} तालाब की सीमाएं`,
        warningTitle: 'रोज़ देखने योग्य खतरे के संकेत',
        warningSubtitle: 'इनमें से कोई भी संकेत दिखे तो तुरंत चारा रोकें, एरेटर चलाएं और पानी की जांच करें।',
        testNow: 'अभी पानी जांचें',
        signs: [
          {
            title: 'सतह पर हांफना',
            detail: 'सुबह के समय मछली या झींगे का पानी की सतह या किनारों पर इकट्ठा होना।',
          },
          {
            title: 'चारा न खाना',
            detail: 'चेक ट्रे में चारा बचा रहना या खाने की गति कम होना।',
          },
          {
            title: 'मटमैला या झागदार पानी',
            detail: 'किनारों पर सफेद झाग या पानी का रंग अचानक गंदा व धुंधला होना।',
          },
          {
            title: 'तेज बदबू आना',
            detail: 'पानी या नीचे की मिट्टी से सड़े अंडे जैसी तेज दुर्गंध आना।',
          },
        ],
      },
    },
  },
  kn: {
    appName: 'ಆಕ್ವಾ-ಕಲ್ಟ್',
    tagline: 'ಕೊಳದ ಅಮೋನಿಯಾ ಎಚ್ಚರಿಕೆ',
    nav: {
      home: 'ಮುಖಪುಟ',
      reading: 'ಪರೀಕ್ಷೆ',
      alerts: 'ಎಚ್ಚರಿಕೆ',
      profile: 'ಪ್ರೊಫೈಲ್',
    },
    status: {
      safe: 'ಸುರಕ್ಷಿತ',
      watch: 'ನಿಗಾ',
      danger: 'ಅಪಾಯ',
    },
    species: {
      shrimp: 'ಸೀಗಡಿ',
      fish: 'ಮೀನು',
    },
    header: {
      greeting: 'ನಮಸ್ಕಾರ, {name}',
      morningGreeting: 'ಶುಭೋದಯ, {name}',
      afternoonGreeting: 'ಶುಭ ಮಧ್ಯಾಹ್ನ, {name}',
      eveningGreeting: 'ಶುಭ ಸಂಜೆ, {name}',
      morningGreetingOnly: 'ಶುಭೋದಯ',
      afternoonGreetingOnly: 'ಶುಭ ಮಧ್ಯಾಹ್ನ',
      eveningGreetingOnly: 'ಶುಭ ಸಂಜೆ',
      actionNeededOne: '1 ಕೊಳಕ್ಕೆ ತಕ್ಷಣ ಕ್ರಮ ಅಗತ್ಯವಿದೆ',
      actionNeededMany: '{n} ಕೊಳಗಳಿಗೆ ತಕ್ಷಣ ಕ್ರಮ ಅಗತ್ಯವಿದೆ',
      allSafe: 'ನಿಮ್ಮ ಎಲ್ಲಾ ಕೊಳಗಳು ಚೆನ್ನಾಗಿವೆ',
      dangerLabel: 'ಅಪಾಯ',
      watchLabel: 'ನಿಗಾ',
      safeLabel: 'ಸುರಕ್ಷಿತ',
      toggleTheme: 'ಲೈಟ್ ಅಥವಾ ಡಾರ್ಕ್ ಮೋಡ್ ಬದಲಿಸಿ',
    },
    quickActions: {
      logReading: 'ಪರೀಕ್ಷೆ ದಾಖಲು',
      voiceEntry: 'ಧ್ವನಿ ದಾಖಲು',
      addPond: 'ಕೊಳ ಸೇರಿಸಿ',
      askAi: 'AI ಸಲಹೆ',
    },
    summary: {
      pondsMonitored: 'ಕೊಳಗಳ ನಿಗಾ',
      stockWatched: 'ರಕ್ಷಿತ ಸಂಪತ್ತು',
      testsThisWeek: 'ಈ ವಾರದ ಪರೀಕ್ಷೆ',
    },
    home: {
      needsAttention: 'ಗಮನ ಅಗತ್ಯವಿರುವ ಕೊಳಗಳು',
      myPonds: 'ನಿಮ್ಮ ಕೊಳಗಳು',
      addPond: '+ ಕೊಳ ಸೇರಿಸಿ',
      noReadings: 'ಇನ್ನೂ ಪರೀಕ್ಷೆಗಳಿಲ್ಲ',
      noData: 'ಡೇಟಾ ಇಲ್ಲ',
      nh3Label: 'ವಿಷಕಾರಿ NH₃',
      tanLabel: 'TAN',
      phLabel: 'pH',
      tempLabel: 'ತಾಪಮಾನ',
      stockValue: 'ಮೀನು ಮೌಲ್ಯ',
      lastTested: 'ಪರೀಕ್ಷೆ',
      testedPrefix: 'ಪರೀಕ್ಷೆ',
      trend72h: 'ಇತ್ತೀಚಿನ ಪರೀಕ್ಷೆಗಳು',
      justNow: 'ಈಗಷ್ಟೇ',
      minsAgo: (n) => `${n} ನಿ. ಹಿಂದೆ`,
      hoursAgo: (n) => `${n} ಗಂ. ಹಿಂದೆ`,
      daysAgo: (n) => `${n} ದಿ. ಹಿಂದೆ`,
      emptyTitle: 'ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ಸೇರಿಸಿ',
      emptyBody: 'ವಿಷಕಾರಿ ಅಮೋನಿಯಾ ಮಟ್ಟವನ್ನು ತಕ್ಷಣ ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮ ಮೀನು ಅಥವಾ ಸೀಗಡಿ ಬೆಳೆಯನ್ನು ರಕ್ಷಿಸಿ.',
      addFirstPond: 'ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ಸೇರಿಸಿ',
      tapForDetails: '72 ಗಂ. ಚಾರ್ಟ್ ನೋಡಿ',
      actionDanger: 'ತಕ್ಷಣ ಆಹಾರ ನಿಲ್ಲಿಸಿ ಏರೇಶನ್ ಚಲಾಯಿಸಿ',
      actionWatch: 'ಆಹಾರ ಅರ್ಧ ಕಡಿಮೆ ಮಾಡಿ ಏರೇಟರ್ ನೋಡಿ',
      actionSafe: 'ಸಾಮಾನ್ಯ ಆಹಾರ ಮತ್ತು ಪರೀಕ್ಷೆ ಮುಂದುವರಿಸಿ',
      actionNoData: 'ಮೊದಲ ನೀರು ಪರೀಕ್ಷೆ ಈಗ ಮಾಡಿ',
      ageDays: (days) => (days === 1 ? '1 ದಿನ' : `${days} ದಿನಗಳು`),
      preparingStage: 'ಸಿದ್ಧತೆ',
    },
    didYouKnow: {
      title: 'ನಿಮಗೆ ಗೊತ್ತೇ?',
      tips: [
        'ಬಿಸಿ ಮತ್ತು ಹೆಚ್ಚು pH ಇರುವ ನೀರು ಅಮೋನಿಯಾವನ್ನು ಹೆಚ್ಚು ವಿಷಕಾರಿಯನ್ನಾಗಿ ಮಾಡುತ್ತದೆ. ಬೆಳಿಗ್ಗೆ ಸುರಕ್ಷಿತವಾಗಿದ್ದ ಮಟ್ಟ ಮಧ್ಯಾಹ್ನ ಅಪಾಯಕಾರಿಯಾಗಬಹುದು.',
        'ಹೆಚ್ಚು ಆಹಾರ ನೀಡುವುದು ಅಮೋನಿಯಾ ಹೆಚ್ಚಾಗಲು ಮುಖ್ಯ ಕಾರಣ. 30 ನಿಮಿಷಗಳಲ್ಲಿ ತಿನ್ನದ ಆಹಾರವನ್ನು ತೆಗೆದುಹಾಕಿ.',
        'ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯದಲ್ಲಿ, ಉದಾಹರಣೆಗೆ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಮಧ್ಯಾಹ್ನ ಪರೀಕ್ಷಿಸಿ, ಇದರಿಂದ ಬದಲಾವಣೆಗಳನ್ನು ಹೋಲಿಸುವುದು ಸುಲಭ.',
        'ಒಂದೇ ಬಾರಿಗೆ ಕೇವಲ 20-30% ನೀರನ್ನು ಮಾತ್ರ ಬದಲಾಯಿಸಿ. ಒಟ್ಟಿಗೆ ಹೆಚ್ಚು ನೀರು ಬದಲಿಸಿದರೆ ಮೀನು ಮತ್ತು ಸೀಗಡಿಗೆ ಆಘಾತವಾಗಬಹುದು.',
        'ಮೀನುಗಳು ಮೇಲ್ಮೈಯಲ್ಲಿ ಬಂದು ಉಸಿರಾಡುತ್ತಿದ್ದರೆ ಆಮ್ಲಜನಕ ಕಡಿಮೆ ಅಥವಾ ಅಮೋನಿಯಾ ಹೆಚ್ಚಾಗಿದೆ ಎಂದರ್ಥ. ಮೊದಲು ಏರೇಶನ್ ನೀಡಿ, ನಂತರ ಪರೀಕ್ಷಿಸಿ.',
      ],
    },
    safeRanges: {
      title: 'ಸುರಕ್ಷಿತ ಮಿತಿಗಳು',
      safe: 'ಸುರಕ್ಷಿತ',
      watch: 'ನಿಗಾ',
      danger: 'ಅಪಾಯ',
      shrimpRange1: '0–0.03',
      shrimpRange2: '0.03–0.06',
      shrimpRange3: '> 0.06',
      fishRange1: '0–0.05',
      fishRange2: '0.05–0.10',
      fishRange3: '> 0.10',
      unit: 'mg/L',
      note: 'ವಿಷಕಾರಿ NH3 ಒಟ್ಟು ಅಮೋನಿಯಾ, pH ಮತ್ತು ಉಷ್ಣಾಂಶವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.',
    },
    howItWorks: {
      title: 'ಆಕ್ವಾ-ಕಲ್ಟ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      steps: [
        'ನೀರನ್ನು ಪರೀಕ್ಷಿಸಿ',
        'ರೀಡಿಂಗ್ ನಮೂದಿಸಿ',
        'AI ಅಪಾಯ ಪರಿಶೀಲಿಸುತ್ತದೆ',
        'ಸ್ಪಷ್ಟ ಸಲಹೆ ಪಡೆಯಿರಿ',
      ],
    },
    onboarding: {
      next: 'ಮುಂದೆ',
      skip: 'ಬಿಟ್ಟುಬಿಡಿ',
      letsStart: 'ಪ್ರಾರಂಭಿಸೋಣ',
      addFirstPond: 'ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ಸೇರಿಸಿ',
      checklist: {
        hasAmmoniaKit: 'ನನ್ನ ಬಳಿ ಅಮೋನಿಯಾ ಕಿಟ್ ಇದೆ',
        hasPhTest: 'ನನ್ನ ಬಳಿ pH ಸ್ಟ್ರಿಪ್ ಅಥವಾ ಮೀಟರ್ ಇದೆ',
        willGetSoon: 'ನಾನು ಅವುಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ',
      },
      slides: [
        {
          title: 'ತಡವಾಗುವ ಮೊದಲೇ ತಿಳಿಯಿರಿ',
          body: 'ವಿಷಕಾರಿ ಅಮೋನಿಯಾ ನಿಮ್ಮ ಮೀನು ಅಥವಾ ಸೀಗಡಿಗೆ ಹಾನಿ ಮಾಡುವ ಕೆಲವು ಗಂಟೆಗಳ ಮೊದಲೇ ಆಕ್ವಾ-ಕಲ್ಟ್ ಎಚ್ಚರಿಸುತ್ತದೆ.',
        },
        {
          title: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
          body: 'ನೀರನ್ನು ಪರೀಕ್ಷಿಸಿ, ಅಮೋನಿಯಾ ಮತ್ತು pH ನಮೂದಿಸಿ, AI ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ಸ್ಪಷ್ಟ ಸಲಹೆ ನೀಡುತ್ತದೆ.',
        },
        {
          title: 'ನಿಮಗೆ ಏನು ಬೇಕು',
          body: 'ಅಮೋನಿಯಾ ಟೆಸ್ಟ್ ಕಿಟ್, pH ಸ್ಟ್ರಿಪ್ ಅಥವಾ ಮೀಟರ್, ಮತ್ತು ನಿಮ್ಮ ಫೋನ್ (ಹವಾಮಾನ ಮತ್ತು AI ಸಲಹೆಗೆ ಇಂಟರ್ನೆಟ್ ಬಳಸಲಾಗುತ್ತದೆ; ಪರೀಕ್ಷೆಗಳು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ).',
        },
        {
          title: 'ನಾವು ಏನು ಕೇಳುತ್ತೇವೆ',
          body: 'ನಿಮ್ಮ ಮೀನು ಅಥವಾ ಸೀಗಡಿ ಪ್ರಭೇದ, ಕೊಳದ ವಿವರಗಳು ಮತ್ತು ಸ್ಥಳ, ಇದರಿಂದ ನೀರಿನ ಉಷ್ಣಾಂಶ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಗುತ್ತದೆ.',
        },
        {
          title: 'ಸಿದ್ಧರಿದ್ದೀರಾ?',
          body: '3 ಸುಲಭ ಹಂತಗಳಲ್ಲಿ ನಿಮ್ಮ ಫಾರ್ಮ್ ಸೆಟ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ರಕ್ಷಿಸಿ.',
        },
      ],
    },
    addPond: {
      title: 'ಹೊಸ ಕೊಳ ಸೇರಿಸಿ',
      editTitle: 'ಕೊಳ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      firstPondTitle: 'ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ಸೇರಿಸಿ',
      subtitle: 'ಅಮೋನಿಯಾ ಮಟ್ಟವನ್ನು ಗಮನಿಸಿ ಮತ್ತು ಬೆಳೆ ರಕ್ಷಿಸಿ.',
      nameLabel: 'ಕೊಳದ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಪೂರ್ವ ಸೀಗಡಿ ಕೊಳ',
      defaultFirstName: 'ಕೊಳ 1',
      defaultNextName: (n) => `ಕೊಳ ${n}`,
      speciesLabel: 'ಪ್ರಭೇದ',
      stockLabel: 'ಸಂಪತ್ತಿನ ಮೌಲ್ಯ (₹)',
      stockPlaceholder: 'ಉದಾ: 150000',
      sizeLabel: 'ಕೊಳದ ಗಾತ್ರ',
      sizeM2: 'm²',
      sizeAcres: 'ಎಕರೆ',
      stageLabel: 'ಇದು ಈಗಾಗಲೇ ನಡೆಯುತ್ತಿದೆಯೇ ಅಥವಾ ಶೀಘ್ರದಲ್ಲೇ ಪ್ರಾರಂಭವಾಗಲಿದೆಯೇ?',
      stageGrowing: 'ಈಗಾಗಲೇ ನಡೆಯುತ್ತಿದೆ',
      stagePreparing: 'ಶೀಘ್ರ ಪ್ರಾರಂಭವಾಗಲಿದೆ',
      stockingDateLabel: 'ಮರಿ ಬಿಟ್ಟ ದಿನಾಂಕ',
      animalCountLabel: 'ಜೀವಿಗಳ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)',
      animalCountPlaceholder: 'ಉದಾ: 50000',
      locationTitle: 'ಕೊಳದ ಸ್ಥಳ',
      findLocation: 'ನನ್ನ ಸ್ಥಳ ಹುಡುಕಿ',
      findingLocation: 'ಹುಡುಕುತ್ತಿದೆ…',
      useGps: 'ನನ್ನ GPS ಬಳಸಿ',
      gettingGps: 'GPS ಪಡೆಯುತ್ತಿದೆ…',
      weatherConnectedChip: (place, temp) =>
        `📍 ${place} · ಹವಾಮಾನ ಸಂಪರ್ಕ ✓ ${Math.round(temp)}°C`,
      locationPinnedChip: (place) => `📍 ${place}`,
      gpsPlaceFallback: 'GPS ಸ್ಥಳ',
      errorLocationPlace: 'ದಯವಿಟ್ಟು ಮೊದಲು ಗ್ರಾಮ, ಜಿಲ್ಲೆ ಅಥವಾ ರಾಜ್ಯವನ್ನು ನಮೂದಿಸಿ.',
      errorLocationNotFound: 'ಆ ಸ್ಥಳ ಕಂಡುಬಂದಿಲ್ಲ. ಜಿಲ್ಲೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ GPS ಬಳಸಿ.',
      errorGps: 'GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲೆ ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ.',
      cancel: 'ರದ್ದು',
      save: 'ಕೊಳ ಉಳಿಸಿ',
      errorName: 'ದಯವಿಟ್ಟು ಕೊಳದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      errorStock: 'ದಯವಿಟ್ಟು ರೂಪಾಯಿಗಳಲ್ಲಿ ಸರಿಯಾದ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
      errorSize: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಕೊಳದ ಗಾತ್ರವನ್ನು ನಮೂದಿಸಿ.',
      errorAnimalCount: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    },
    account: {
      createTab: 'ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ',
      signInTab: 'ಸೈನ್ ಇನ್',
      createTitle: 'ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ',
      signInTitle: 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signInSubtitle: 'ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು 4-ಅಂಕಿಯ ಪಿನ್ ನಮೂದಿಸಿ.',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePlaceholder: 'ಉದಾ: ಸುರೇಶ್ ಪಾಟೀಲ್',
      mobileLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      mobilePlaceholder: '10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      pinLabel: '4-ಅಂಕಿಯ ಪಿನ್',
      pinPlaceholder: '4 ಅಂಕೆಗಳು',
      savedOnPhone: 'ನಿಮ್ಮ ಡೇಟಾ ಈ ಫೋನ್‌ನಲ್ಲಿಯೇ ಉಳಿಸಲಾಗುತ್ತದೆ.',
      createButton: 'ಖಾತೆ ರಚಿಸಿ',
      signInButton: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
      errorName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      errorMobile: 'ದಯವಿಟ್ಟು 10-ಅಂಕಿಯ ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      errorPin: 'ದಯವಿಟ್ಟು 4-ಅಂಕಿಯ ಸಂಖ್ಯೆಯ ಪಿನ್ ನಮೂದಿಸಿ.',
      errorNoAccount: 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಈ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      errorWrongPin: 'ತಪ್ಪಾದ ಪಿನ್. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errorCrypto: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪಿನ್ ಸುರಕ್ಷತೆ ಲಭ್ಯವಿಲ್ಲ.',
    },
    farmSetup: {
      stepOf: (step, total) => `ಹಂತ ${step} / ${total}`,
      step1Title: 'ನಿಮ್ಮ ಬಗ್ಗೆ',
      step1Subtitle: 'ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ಫಾರ್ಮ್ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      languageLabel: 'ಭಾಷೆ',
      stateLabel: 'ರಾಜ್ಯ',
      statePlaceholder: 'ರಾಜ್ಯ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಆಯ್ಕೆಮಾಡಿ',
      districtLabel: 'ಜಿಲ್ಲೆ',
      districtPlaceholder: 'ಉದಾ: ಮಂಡ್ಯ ಅಥವಾ ಉಡುಪಿ',
      villageLabel: 'ಗ್ರಾಮ (ಐಚ್ಛಿಕ)',
      villagePlaceholder: 'ಉದಾ: ಮದ್ದೂರು',
      errorState: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಮೂದಿಸಿ.',
      errorDistrict: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ನಮೂದಿಸಿ.',
      step2Title: 'ನಿಮ್ಮ ಫಾರ್ಮ್',
      step2Subtitle: 'ನಿಮ್ಮ ಕೊಳಗಳು ಮತ್ತು ನೀರು ಪರೀಕ್ಷೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ.',
      whatDoYouFarm: 'ನೀವು ಏನನ್ನು ಸಾಕುತ್ತೀರಿ?',
      farmTypes: {
        fish: 'ಮೀನು',
        shrimp: 'ಸೀಗಡಿ',
        both: 'ಎರಡೂ',
      },
      cultureSystemLabel: 'ಸಾಕಾಣಿಕೆ ವಿಧಾನ',
      cultureSystems: {
        earthen: 'ಮಣ್ಣಿನ ಕೊಳ',
        biofloc: 'ಬಯೋಫ್ಲಾಕ್',
        ras: 'RAS (ಮರುಬಳಕೆ)',
        cage_tank: 'ಪಂಜರ ಅಥವಾ ಟ್ಯಾಂಕ್',
      },
      numberOfPonds: 'ಕೊಳಗಳ ಸಂಖ್ಯೆ',
      howTestWater: 'ನೀರನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ?',
      testMethods: {
        liquid_kit: 'ಲಿಕ್ವಿಡ್ ಟೆಸ್ಟ್ ಕಿಟ್',
        test_strips: 'ಟೆಸ್ಟ್ ಸ್ಟ್ರಿಪ್ಸ್',
        digital_meter: 'ಡಿಜಿಟಲ್ ಮೀಟರ್',
        none_yet: 'ನಾನು ಇನ್ನೂ ಪರೀಕ್ಷಿಸುವುದಿಲ್ಲ',
      },
      step3Title: 'ನೀವು ಏನನ್ನು ಬೆಳೆಸುತ್ತೀರಿ',
      step3Subtitle: 'ನಿಮ್ಮ ಕೊಳಗಳಲ್ಲಿ ಬೆಳೆಸುವ ಎಲ್ಲಾ ಪ್ರಭೇದಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      fishGroupTitle: 'ಮೀನು',
      shrimpGroupTitle: 'ಸೀಗಡಿ ಮತ್ತು ಪ್ರಾನ್',
      errorSpecies: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಪ್ರಭೇದವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      back: 'ಹಿಂದೆ',
      next: 'ಮುಂದೆ',
      finish: 'ಮುಗಿಸಿ',
      step2TitleNew: 'ನಿಮ್ಮ ಬಗ್ಗೆ',
      step2SubtitleNew: 'ಮುಂದುವರೆಯಲು ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ ಅಥವಾ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      step3TitleNew: 'ನಿಮ್ಮ ಮೊದಲ ಕೊಳ',
      step3SubtitleNew: 'ಸ್ಥಳೀಯ ನೀರಿನ ತಾಪಮಾನಕ್ಕಾಗಿ ಕೊಳದ ವಿವರ ಮತ್ತು ಸ್ಥಳವನ್ನು ಸೇರಿಸಿ.',
      signedInAs: (name) => `${name} ಆಗಿ ಸೈನ್ ಇನ್ ಆಗಿದೆ`,
      selectFishOrShrimpHint: 'ಮೀನು, ಸೀಗಡಿ ಅಥವಾ ಎರಡನ್ನೂ ಆಯ್ಕೆಮಾಡಿ.',
    },
    speciesCatalog: {
      labels: {
        rohu: 'ರೋಹು',
        catla: 'ಕಟ್ಲಾ',
        mrigal: 'ಮೃಗಾಲ್',
        tilapia: 'ಟಿಲಾಪಿಯಾ',
        pangasius: 'ಪಂಗಾಸಿಯಸ್',
        catfish: 'ಕ್ಯಾಟ್‌ಫಿಶ್ (ಮಾಗುರ್/ಸಿಂಘಿ)',
        common_carp: 'ಕಾಮನ್ ಕಾರ್ಪ್',
        fish_other: 'ಇತರೆ',
        vannamei: 'ವನ್ನಾಮಿ',
        black_tiger: 'ಬ್ಲ್ಯಾಕ್ ಟೈಗರ್',
        giant_prawn: 'ದೊಡ್ಡ ಸಿಹಿನೀರಿನ ಸೀಗಡಿ (ಮ್ಯಾಕ್ರೋಬ್ರಾಕಿಯಂ)',
        shrimp_other: 'ಇತರೆ',
      },
      pondDisplay: {
        rohu: 'ರೋಹು',
        catla: 'ಕಟ್ಲಾ',
        mrigal: 'ಮೃಗಾಲ್',
        tilapia: 'ಟಿಲಾಪಿಯಾ',
        pangasius: 'ಪಂಗಾಸಿಯಸ್',
        catfish: 'ಕ್ಯಾಟ್‌ಫಿಶ್ (ಮಾಗುರ್/ಸಿಂಘಿ)',
        common_carp: 'ಕಾಮನ್ ಕಾರ್ಪ್',
        fish_other: 'ಇತರೆ ಮೀನು',
        vannamei: 'ವನ್ನಾಮಿ ಸೀಗಡಿ',
        black_tiger: 'ಬ್ಲ್ಯಾಕ್ ಟೈಗರ್ ಸೀಗಡಿ',
        giant_prawn: 'ಸಿಹಿನೀರಿನ ಸೀಗಡಿ',
        shrimp_other: 'ಇತರೆ ಸೀಗಡಿ',
      },
    },
    detail: {
      currentNh3: 'ಪ್ರಸ್ತುತ ವಿಷಕಾರಿ NH₃',
      waterParams: 'ಇತ್ತೀಚಿನ ನೀರಿನ ಪರೀಕ್ಷೆ',
      historyTitle: '72-ಗಂಟೆ NH₃ ಗ್ರಾಫ್ (mg/L)',
      stockAtRisk: 'ಸಂಪತ್ತಿನ ಮೌಲ್ಯ',
      recommendedActions: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮ',
      logNewTest: 'ಹೊಸ ಪರೀಕ್ಷೆ ದಾಖಲಿಸಿ',
      close: 'ಮುಚ್ಚಿ',
      editPond: 'ಕೊಳ ತಿದ್ದು',
      deletePond: 'ಕೊಳ ತೆಗೆಯಿರಿ',
      confirmDelete: 'ತೆಗೆಯುವುದನ್ನು ಖಚಿತಪಡಿಸಿ',
      cancelDelete: 'ಇರಲಿ',
    },
    reading: {
      title: 'ಕೊಳದ ನೀರು ಪರೀಕ್ಷಿಸಿ',
      subtitle: 'ಒಟ್ಟು ಅಮೋನಿಯಾ ಮತ್ತು pH ನಮೂದಿಸಿ. ನೀರಿನ ಉಷ್ಣಾಂಶ ಸ್ಥಳೀಯ ಹವಾಮಾನದಿಂದ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಗುತ್ತದೆ.',
      selectPond: 'ಕೊಳ ಆಯ್ಕೆಮಾಡಿ',
      speciesLabel: 'ಪ್ರಭೇದ',
      tanInput: 'ಒಟ್ಟು ಅಮೋನಿಯಾ',
      tanHint: 'ಟೆಸ್ಟ್ ಕಿಟ್‌ನಿಂದ',
      phInput: 'pH',
      phHint: 'pH ಸ್ಟ್ರಿಪ್ ಅಥವಾ ಮೀಟರ್‌ನಿಂದ',
      tempInput: 'ನೀರಿನ ತಾಪಮಾನ',
      tempHint: 'ಕೈಯಾರೆ ತಾಪಮಾನ ಬದಲಿಸಿ',
      waterTempEstimatedChip: (temp) =>
        `🌡 ನೀರಿನ ತಾಪಮಾನ ${temp}°C · ಸ್ಥಳೀಯ ಹವಾಮಾನದಿಂದ ಅಂದಾಜು`,
      waterTempSavedChip: (temp) =>
        `🌡 ನೀರಿನ ತಾಪಮಾನ ${temp}°C · ಕೊನೆಯ ಉಳಿಸಿದ ಮೌಲ್ಯ`,
      waterTempCustomChip: (temp) =>
        `🌡 ನೀರಿನ ತಾಪಮಾನ ${temp}°C · ಕಸ್ಟಮ್ ಮೌಲ್ಯ`,
      waterTempLoading: 'ಸ್ಥಳೀಯ ಹವಾಮಾನ ತಾಪಮಾನ ಪಡೆಯುತ್ತಿದೆ…',
      editTempLink: 'ತಿದ್ದು',
      useWeatherTempLink: 'ಹವಾಮಾನ ಮೌಲ್ಯ',
      tryExample: 'ಉದಾಹರಣೆ ಪ್ರಯತ್ನಿಸಿ',
      allValid: 'ಎಲ್ಲಾ ಮೌಲ್ಯಗಳು ಸರಿಯಾಗಿವೆ',
      enterValues: 'ಮೇಲೆ ಅಮೋನಿಯಾ ಮತ್ತು pH ನಮೂದಿಸಿ',
      checkPond: 'ನನ್ನ ಕೊಳ ಪರಿಶೀಲಿಸಿ',
      noPondsTitle: 'ಪರೀಕ್ಷಿಸಲು ನಿಮ್ಮ ಮೊದಲ ಕೊಳವನ್ನು ಸೇರಿಸಿ',
      noPonds: 'ಕೆಳಗೆ ಕೊಳವನ್ನು ಸೇರಿಸಿ ಮತ್ತು ತಕ್ಷಣ ನಿಮ್ಮ ಮೊದಲ ಪರೀಕ್ಷೆಯನ್ನು ದಾಖಲಿಸಿ.',
      goHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
      errorTan: 'ದಯವಿಟ್ಟು ಒಟ್ಟು ಅಮೋನಿಯಾವನ್ನು 0 ಮತ್ತು 20 mg/L ನಡುವೆ ನಮೂದಿಸಿ.',
      errorPh: 'ದಯವಿಟ್ಟು pH ಅನ್ನು 4 ಮತ್ತು 11 ರ ನಡುವೆ ನಮೂದಿಸಿ.',
      errorTemp: 'ದಯವಿಟ್ಟು ತಾಪಮಾನವನ್ನು 0 ಮತ್ತು 45 °C ನಡುವೆ ನಮೂದಿಸಿ.',
    },
    result: {
      title: 'ನೀರು ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ',
      nh3Label: 'ವಿಷಕಾರಿ NH₃',
      totalAmmoniaLabel: 'ಒಟ್ಟು ಅಮೋನಿಯಾ',
      phLabel: 'pH',
      tempLabel: 'ತಾಪಮಾನ',
      trendLabel: '6-ಗಂಟೆ ಟ್ರೆಂಡ್',
      limitLine: 'ವಿಷಕಾರಿ NH3 {x} mg/L, ಮಿತಿ {y}',
      confidenceChip: 'ವಿಶ್ವಾಸ {n}%',
      forecastChip: '6 ಗಂ. ನಲ್ಲಿ ಸುಮಾರು {z} mg/L',
      chartTitle: '48-ಗಂಟೆ NH₃ ಮತ್ತು 6-ಗಂಟೆ ಮುನ್ಸೂಚನೆ',
      nowLabel: 'ಈಗ',
      forecast6hLabel: '+6ಗಂ',
      addOneMore: 'ಟ್ರೆಂಡ್ ನೋಡಲು ಇನ್ನೊಂದು ಪರೀಕ್ಷೆ ಸೇರಿಸಿ',
      checkAnother: 'ಮತ್ತೊಂದು ಪರೀಕ್ಷೆ ಮಾಡಿ',
      backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    },
    alerts: {
      title: 'ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು',
      subtitle: 'ಹೆಚ್ಚುತ್ತಿರುವ NH₃ ಅಥವಾ pH ನಿಂದ ಅಪಾಯವಿರುವ ಕೊಳಗಳು.',
      allClearTitle: 'ಎಲ್ಲಾ ಕೊಳಗಳು ಸುರಕ್ಷಿತ NH₃ ಮಿತಿಯಲ್ಲಿವೆ',
      allClearBody: 'ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ನಿಯಮಿತ ನೀರಿನ ಪರೀಕ್ಷೆ ಮುಂದುವರಿಸಿ.',
      stockRisk: 'ಅಪಾಯದಲ್ಲಿರುವ ಮೌಲ್ಯ',
      risingFast: 'NH₃ ವೇಗವಾಗಿ ಏರುತ್ತಿದೆ',
      steadyWatch: 'ಹೆಚ್ಚಿದ ಅಮೋನಿಯಾ ನಿಗಾ',
      actionSteps: 'ತಕ್ಷಣದ ಕ್ರಮಗಳು',
      acknowledge: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      acknowledged: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      testNow: 'ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ',
      dangerSteps: [
        'ಅಮೋನಿಯಾ ಹೆಚ್ಚಳ ತಡೆಯಲು 12–24 ಗಂಟೆಗಳ ಕಾಲ ಆಹಾರ ನೀಡುವುದನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ.',
        'ಎಲ್ಲಾ ಏರೇಟರ್‌ಗಳನ್ನು ನಿರಂತರವಾಗಿ ಚಲಾಯಿಸಿ ಮತ್ತು 25–30% ತಾಜಾ ನೀರು ಬದಲಿಸಿ.',
        'ಜಿಯೋಲೈಟ್ ಅಥವಾ ಪ್ರೋಬಯಾಟಿಕ್ ಬಳಸಿ 4 ಗಂಟೆಯಲ್ಲಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ.',
      ],
      watchSteps: [
        'NH₃ ಕಡಿಮೆಯಾಗುವವರೆಗೆ ಆಹಾರದ ಪ್ರಮಾಣವನ್ನು 30–50% ಕಡಿಮೆ ಮಾಡಿ.',
        'ಮಧ್ಯಾಹ್ನದ pH ಏರಿಕೆ ಸಮಯದಲ್ಲಿ ಏರೇಟರ್‌ಗಳು ಸರಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿವೆಯೇ ನೋಡಿ.',
        'ಭಾಗಶಃ ನೀರು ಬದಲಾವಣೆಗೆ ಸಿದ್ಧತೆ ಮಾಡಿ ಮತ್ತು 6 ಗಂಟೆಯಲ್ಲಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ.',
      ],
      safeTip: 'ನೀರಿನ ಗುಣಮಟ್ಟ ಸಮತೋಲಿತವಾಗಿದೆ. ಸಾಮಾನ್ಯ ಆಹಾರ ಮತ್ತು ಏರೇಶನ್ ಮುಂದುವರಿಸಿ.',
    },
    profile: {
      title: 'ಫಾರ್ಮ್ ಪ್ರೊಫೈಲ್',
      subtitle: 'ಫಾರ್ಮ್ ವಿವರಗಳು, ಭಾಷೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಮಿತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
      farmerDetails: 'ರೈತ ಮತ್ತು ಫಾರ್ಮ್ ವಿವರಗಳು',
      farmerName: 'ರೈತರ ಹೆಸರು',
      farmName: 'ಫಾರ್ಮ್ ಹೆಸರು',
      location: 'ಗ್ರಾಮ / ಜಿಲ್ಲೆ',
      saveProfile: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
      profileSaved: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ.',
      preferences: 'ಆ್ಯಪ್ ಆದ್ಯತೆಗಳು',
      languageLabel: 'ಭಾಷೆ',
      appearanceLabel: 'ಡಿಸ್‌ಪ್ಲೇ ಥೀಮ್',
      lightMode: 'ಲೈಟ್',
      darkMode: 'ಡಾರ್ಕ್',
      thresholdsTitle: 'NH₃ ಸುರಕ್ಷತಾ ಮಿತಿಗಳು (mg/L)',
      shrimpLimits: 'ಸೀಗಡಿ: ಸುರಕ್ಷಿತ < 0.03 · ನಿಗಾ 0.03–0.06 · ಅಪಾಯ ≥ 0.06',
      fishLimits: 'ಮೀನು: ಸುರಕ್ಷಿತ < 0.05 · ನಿಗಾ 0.05–0.10 · ಅಪಾಯ ≥ 0.10',
      modelDetails: {
        title: 'ಮಾದರಿ ವಿವರಗಳು',
        trainingNote: 'ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ಅಪಾಯ ಮಾದರಿ ತಯಾರಾಗುತ್ತಿದೆ…',
        accuracy: 'ನಿಖರತೆ',
        treesSummary: '30 ಟ್ರೀಗಳು · ಆಳ 6 · 600 ಪರೀಕ್ಷಾ ಮಾದರಿಗಳು',
        importanceTitle: 'ಪ್ರಮುಖ ಅಂಶಗಳ ಮಹತ್ವ',
        confusionTitle: 'ಕನ್ಫ್ಯೂಷನ್ ಮ್ಯಾಟ್ರಿಕ್ಸ್ (20% ಪರೀಕ್ಷೆ)',
        actualLabel: 'ನಿಜವಾದ',
        predictedLabel: 'ಅಂದಾಜು',
        footerNote: 'ಅನುಕರಿಸಿದ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಜಲಕೃಷಿ ದತ್ತಾಂಶದಲ್ಲಿ ತರಬೇತಿ ನೀಡಲಾಗಿದೆ.',
        features: {
          nh3: 'ವಿಷಕಾರಿ NH₃',
          tan: 'ಒಟ್ಟು ಅಮೋನಿಯಾ',
          ph: 'pH',
          temp: 'ತಾಪಮಾನ',
          trend: '6-ಗಂಟೆ NH₃ ಟ್ರೆಂಡ್',
          species: 'ಪ್ರಭೇದ',
        },
      },
      demoSection: 'ಮಾದರಿ ಕೊಳಗಳು',
      demoDescription: '72 ಗಂಟೆಗಳ ಪರೀಕ್ಷೆಗಳೊಂದಿಗೆ 3 ಮಾದರಿ ಕೊಳಗಳನ್ನು ಸೇರಿಸಿ ಅಥವಾ ಅವುಗಳನ್ನು ಮಾತ್ರ ತೆಗೆಯಿರಿ.',
      loadSample: 'ಮಾದರಿ ಕೊಳಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ',
      removeSample: 'ಮಾದರಿ ಕೊಳಗಳನ್ನು ತೆಗೆಯಿರಿ',
      sampleLoaded: 'ಮಾದರಿ ಕೊಳಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.',
      sampleRemoved: 'ಮಾದರಿ ಕೊಳಗಳನ್ನು ತೆಗೆಯಲಾಗಿದೆ.',
      edit: 'ತಿದ್ದು',
      cancel: 'ರದ್ದು',
      save: 'ಉಳಿಸಿ',
      editProfile: 'ಪ್ರೊಫೈಲ್ ತಿದ್ದು',
      signOut: 'ಸೈನ್ ಔಟ್',
      signedInNote: 'ನಿಮ್ಮ ಡೇಟಾ ಈ ಫೋನ್‌ನಲ್ಲಿಯೇ ಉಳಿಸಲಾಗುತ್ತದೆ.',
      farmerSection: 'ರೈತರ ವಿವರಗಳು',
      farmSummarySection: 'ಫಾರ್ಮ್ ಸಾರಾಂಶ',
      speciesSection: 'ಬೆಳೆಸುವ ಪ್ರಭೇದಗಳು',
      mobileLabel: 'ಮೊಬೈಲ್',
      stateDistrictLabel: 'ಸ್ಥಳ',
      notSet: 'ಹೊಂದಿಸಿಲ್ಲ',
      pondsUnit: (n) => (n === 1 ? '1 ಕೊಳ' : `${n} ಕೊಳಗಳು`),
      savedToast: 'ಉಳಿಸಲಾಗಿದೆ ✓',
      resetTitle: 'ಎಲ್ಲಾ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      resetDescription: 'ಈ ಫೋನ್‌ನಿಂದ ನಿಮ್ಮ ಖಾತೆ, ಫಾರ್ಮ್ ಪ್ರೊಫೈಲ್, ಕೊಳಗಳು ಮತ್ತು ಪರೀಕ್ಷೆಗಳನ್ನು ಅಳಿಸಿ.',
      resetButton: 'ಎಲ್ಲಾ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      resetConfirmText: 'ಇದು ಈ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾದ ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುತ್ತದೆ. ಮುಂದುವರಿಸುವುದೇ?',
      resetConfirmYes: 'ಹೌದು, ಎಲ್ಲಾ ಅಳಿಸಿ',
      heroImageTitle: 'ಮುಖಪುಟ ಬ್ಯಾನರ್ ಫೋಟೋ',
      heroImageUpload: 'ಫಾರ್ಮ್ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      heroImageReset: 'ಕೊಳದ ಚಿತ್ರ ಬಳಸಿ',
    },
    culture: {
      modeSwitch: {
        monitor: 'ನಿಗಾ ಇಡಿ',
        startCulture: 'ಹೊಸ ಕೃಷಿ ಆರಂಭಿಸಿ',
      },
      preparingPondsTitle: 'ಸಿದ್ಧತೆ ಹಂತದಲ್ಲಿರುವ ಕೊಳಗಳು',
      noPreparingTitle: 'ಸದ್ಯ ಸಿದ್ಧತೆ ಹಂತದಲ್ಲಿ ಯಾವುದೇ ಕೊಳ ಇಲ್ಲ',
      noPreparingBody: 'ಕೊಳದ ಸಿದ್ಧತೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು "ಶೀಘ್ರದಲ್ಲಿ ಪ್ರಾರಂಭ" ಹಂತದ ಕೊಳವನ್ನು ಸೇರಿಸಿ, ಅಥವಾ ಆಹಾರ ಮತ್ತು ಅಮೋನಿಯಾ ಯೋಜನೆಗಾಗಿ ಕೆಳಗಿನ ಟ್ಯಾಬ್‌ಗಳನ್ನು ಬಳಸಿ.',
      addPreparingPond: '+ ಸಿದ್ಧತೆ ಕೊಳ ಸೇರಿಸಿ',
      openGuide: 'ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ',
      nextThreeTasks: 'ಮುಂದಿನ 3 ಕೆಲಸಗಳು',
      allTasksDone: 'ಎಲ್ಲಾ ಸಿದ್ಧತಾ ಹಂತಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ — ಮರಿ ಬಿಡಲು ಸಿದ್ಧ!',
      readyToStock: 'ಮರಿ ಬಿಡಲು ಸಿದ್ಧ',
      iveStockedButton: 'ನಾನು ಈ ಕೊಳಕ್ಕೆ ಮರಿ ಬಿಟ್ಟಿದ್ದೇನೆ',
      stockModalTitle: 'ಕೊಳಕ್ಕೆ ಮರಿ ಬಿಟ್ಟ ಮಾಹಿತಿ',
      stockModalSubtitle: (pondName) =>
        `${pondName} ಅನ್ನು ಸಕ್ರಿಯ ನಿಗಾ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲು ಮರಿ ಬಿಟ್ಟ ದಿನಾಂಕ ಮತ್ತು ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.`,
      stockDateLabel: 'ಮರಿ ಬಿಟ್ಟ ದಿನಾಂಕ',
      animalCountLabel: 'ಮೀನು / ಸೀಗಡಿ ಸಂಖ್ಯೆ',
      animalCountPlaceholder: 'ಉದಾ. 50000',
      stockErrorDate: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      stockErrorCount: 'ದಯವಿಟ್ಟು ಬಿಟ್ಟ ಮರಿಗಳ ಸಂಖ್ಯೆಯನ್ನು (1 ಅಥವಾ ಹೆಚ್ಚು) ನಮೂದಿಸಿ.',
      selectPondLabel: 'ಕೊಳ',
      noPondsSelectedNote: 'ಸದ್ಯ ಮಾದರಿ ಕೊಳದ ಮಾರ್ಗದರ್ಶಿ ತೋರಿಸಲಾಗುತ್ತಿದೆ. ನಿಮ್ಮ ಪಟ್ಟಿ ಮತ್ತು ಆಹಾರ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಲು ನಿಮ್ಮ ಕೊಳವನ್ನು ಸೇರಿಸಿ.',
      preparingHintBanner: 'ಸಿದ್ಧತೆ ಹಂತ · ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
      tabs: {
        prepare: 'ಸಿದ್ಧತೆ',
        feed: 'ಆಹಾರ ಲೆಕ್ಕಾಚಾರ',
        ammonia: 'ಅಮೋನಿಯಾ ಕಡಿಮೆ ಇಡಿ',
        watch: 'ಏನು ಗಮನಿಸಬೇಕು',
      },
      prepare: {
        title: 'ಮರಿ ಬಿಡುವ ಮುನ್ನ ಕೊಳದ ಸಿದ್ಧತೆ',
        subtitle: 'ಪ್ರತಿ ಹಂತ ಪೂರ್ಣಗೊಂಡಂತೆ ಗುರುತು ಹಾಕಿ.',
        progressLabel: (done, total) => `${total} ರಲ್ಲಿ ${done} ಪೂರ್ಣ`,
        tasks: {
          dry_sun: 'ಕೊಳದ ತಳವನ್ನು 7 ರಿಂದ 10 ದಿನ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ',
          remove_sludge: 'ಕಪ್ಪು ಕೆಸರನ್ನು (ಸ್ಲಡ್ಜ್) ತೆಗೆಯಿರಿ',
          apply_lime: 'ನಿಮ್ಮ ಮಣ್ಣಿಗೆ ಸಲಹೆ ಮಾಡಿದಂತೆ ಸುಣ್ಣ ಹಾಕಿ',
          fill_filter: 'ಸೂಕ್ಷ್ಮ ಜಾಲರಿಯ (ಫಿಲ್ಟರ್) ಮೂಲಕ ನೀರು ತುಂಬಿಸಿ',
          prepare_water: 'ಮರಿ ಬಿಡುವ ಮುನ್ನ ನೀರನ್ನು ಸಿದ್ಧಪಡಿಸಿ (ಹಸಿರು-ಕಂದು ಬಣ್ಣ, 30 ರಿಂದ 40 ಸೆಂ.ಮೀ ದೃಶ್ಯತೆ)',
          test_aerators: 'ಏರೇಟರ್‌ಗಳನ್ನು ಅಳವಡಿಸಿ ಪರೀಕ್ಷಿಸಿ',
          test_before_stock: 'ಮರಿ ಬಿಡುವ ಮುನ್ನ ಅಮೋನಿಯಾ ಮತ್ತು pH ಪರೀಕ್ಷಿಸಿ (ಅಮೋನಿಯಾ ಶೂನ್ಯದ ಹತ್ತಿರವಿರಬೇಕು)',
          acclimatise: 'ಮರಿಗಳನ್ನು ಕೊಳದ ನೀರಿನ ತಾಪಮಾನಕ್ಕೆ ಹೊಂದಿಸಿ',
          stock_morning: 'ಬೆಳಗಿನ ತಂಪಾದ ಸಮಯದಲ್ಲಿ ಮರಿ ಬಿಡಿ',
        },
      },
      feed: {
        title: 'ದೈನಂದಿನ ಆಹಾರ ಲೆಕ್ಕಾಚಾರ',
        subtitle: 'ಪ್ರಭೇದ, ಸರಾಸರಿ ತೂಕ ಮತ್ತು ಬದುಕುಳಿಯುವ ಪ್ರಮಾಣದ ಆಧಾರದ ಮೇಲೆ ದೈನಂದಿನ ಆಹಾರ ಲೆಕ್ಕಹಾಕುತ್ತದೆ.',
        animalsLabel: 'ಮೀನು / ಸೀಗಡಿ ಸಂಖ್ಯೆ',
        avgWeightLabel: 'ಸರಾಸರಿ ತೂಕ (ಗ್ರಾಂ)',
        survivalLabel: 'ಬದುಕುಳಿಯುವ ಪ್ರಮಾಣ (%)',
        rateRangeLabel: (min, max, mid) =>
          `ಸಾಮಾನ್ಯ ದರ: ದೇಹದ ತೂಕದ ${min}–${max}%/ದಿನ (${mid}% ಬಳಸಲಾಗಿದೆ)`,
        mealsRangeLabel: (range) => `ದಿನಕ್ಕೆ ${range} ಬಾರಿ ಆಹಾರ`,
        totalFeedLabel: 'ದಿನದ ಒಟ್ಟು ಆಹಾರ',
        gramsPerMealLabel: 'ಪ್ರತಿ ಹೊತ್ತಿಗೆ',
        biomassLabel: 'ಅಂದಾಜು ಬಯೋಮಾಸ್',
        timetableTitle: 'ಸೂಚಿತ ದೈನಂದಿನ ವೇಳಾಪಟ್ಟಿ',
        mealLabel: (n) => `ಆಹಾರ ${n}`,
        reminderText:
          'ಆಹಾರ ನೀಡಿದ 1 ಗಂಟೆಯ ನಂತರ ಫೀಡ್ ಟ್ರೇ ಅಥವಾ ಮೇಲ್ಮೈ ಪರಿಶೀಲಿಸಿ. ಉಳಿದ ಆಹಾರವನ್ನು ತೆಗೆದು ಮುಂದಿನ ಆಹಾರ ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ.',
        logTodayButton: 'ಇಂದಿನ ಆಹಾರ ದಾಖಲಿಸಿ',
        loggedTodayDone: 'ಇಂದಿನ ಆಹಾರ ದಾಖಲಾಗಿದೆ ✓',
        chartTitle: 'ಕಳೆದ 7 ದಿನಗಳ ಆಹಾರ (ಕೆಜಿ)',
        chartEmpty: 'ಈ ಕೊಳದ ದೈನಂದಿನ ಆಹಾರ ಚಾರ್ಟ್ ನೋಡಲು "ಇಂದಿನ ಆಹಾರ ದಾಖಲಿಸಿ" ಒತ್ತಿರಿ.',
        kgUnit: 'ಕೆಜಿ',
        gUnit: 'ಗ್ರಾಂ',
      },
      keepAmmonia: {
        title: 'ವಾರದಿಂದ ವಾರಕ್ಕೆ ಅಮೋನಿಯಾ ಕಡಿಮೆ ಇಡಿ',
        subtitle: 'ಸಿದ್ಧತೆಯಿಂದ ಬೆಳವಣಿಗೆಯ ಹಂತದವರೆಗೆ ಈ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ.',
        testNow: 'ಈಗ ಪರೀಕ್ಷಿಸಿ',
        weeks: [
          {
            title: 'ಮರಿ ಬಿಡುವ ಮುನ್ನ',
            badge: 'ಸಿದ್ಧತೆ',
            actions: [
              'ಮಿತವಾದ ಮತ್ತು ಸುರಕ್ಷಿತ ಸಾಂದ್ರತೆಯಲ್ಲಿ ಮರಿ ಬಿಡಿ',
              'ಮರಿ ಬಿಡುವ ಮುನ್ನ ಅಮೋನಿಯಾ ಮತ್ತು pH ಪರೀಕ್ಷಿಸಿ (ಅಮೋನಿಯಾ ಶೂನ್ಯದ ಹತ್ತಿರವಿರಬೇಕು)',
            ],
          },
          {
            title: 'ವಾರ 1',
            badge: 'ದಿನ 1–7',
            actions: [
              'ಸಣ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಆಹಾರ ನೀಡಿ ನಿಧಾನವಾಗಿ ಹೆಚ್ಚಿಸಿ',
              'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ನಂತರ ಅಮೋನಿಯಾ ಮತ್ತು pH ಪರೀಕ್ಷಿಸಿ',
            ],
          },
          {
            title: 'ವಾರ 2 ರಿಂದ 4',
            badge: 'ಆರಂಭಿಕ ಬೆಳವಣಿಗೆ',
            actions: [
              'ಮೋಡ ಕವಿದ ದಿನಗಳಲ್ಲಿ ಎಂದಿಗೂ ಹೆಚ್ಚುವರಿ ಆಹಾರ ನೀಡಬೇಡಿ',
              'ರಾತ್ರಿಯಲ್ಲಿ ಏರೇಟರ್‌ಗಳನ್ನು ಹೆಚ್ಚು ಸಮಯ ಚಲಾಯಿಸಿ',
              'ಉಳಿದ ಆಹಾರ ಮತ್ತು ಸತ್ತ ಜೀವಿಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆಯಿರಿ',
              'ತಳದಲ್ಲಿ ಕೆಸರನ್ನು ಕಡಿಮೆ ಇಡಿ',
              'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ನಂತರ ಅಮೋನಿಯಾ ಮತ್ತು pH ಪರೀಕ್ಷಿಸಿ',
            ],
          },
          {
            title: 'ತಿಂಗಳು 2 ರಿಂದ ಮುಂದೆ',
            badge: 'ಪೂರ್ಣ ಬೆಳವಣಿಗೆ',
            actions: [
              'ಅಮೋನಿಯಾ ಹೆಚ್ಚಾದಾಗ 10 ರಿಂದ 20% ಭಾಗಶಃ ನೀರು ಬದಲಿಸಿ',
              'ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ಪ್ರೋಬಯಾಟಿಕ್ ಅಥವಾ ಬಯೋಫ್ಲಾಕ್ ಕಾರ್ಬನ್ ಬಳಸಿ',
              'ರಾತ್ರಿಯಲ್ಲಿ ಏರೇಟರ್‌ಗಳನ್ನು ಹೆಚ್ಚು ಚಲಾಯಿಸಿ ಮತ್ತು ಕೆಸರು ಕಡಿಮೆ ಇಡಿ',
              'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ನಂತರ ಅಮೋನಿಯಾ ಮತ್ತು pH ಪರೀಕ್ಷಿಸಿ',
            ],
          },
        ],
      },
      whatToWatch: {
        safeRangesTitle: 'ವಿಷಕಾರಿ NH3 ಸುರಕ್ಷಿತ ಮಿತಿಗಳು',
        groupLabel: (speciesName) => `${speciesName} ಕೊಳದ ಮಿತಿಗಳು`,
        warningTitle: 'ಪ್ರತಿದಿನ ಗಮನಿಸಬೇಕಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
        warningSubtitle: 'ಈ ಚಿಹ್ನೆಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಕಂಡುಬಂದರೆ ಆಹಾರ ನಿಲ್ಲಿಸಿ, ಏರೇಶನ್ ಹೆಚ್ಚಿಸಿ ಮತ್ತು ತಕ್ಷಣ ನೀರು ಪರೀಕ್ಷಿಸಿ.',
        testNow: 'ಈಗ ನೀರು ಪರೀಕ್ಷಿಸಿ',
        signs: [
          {
            title: 'ಮೇಲ್ಮೈಯಲ್ಲಿ ಉಸಿರಾಟ',
            detail: 'ಮುಂಜಾನೆ ಮೀನು ಅಥವಾ ಸೀಗಡಿ ನೀರಿನ ಮೇಲ್ಮೈ ಅಥವಾ ದಂಡೆಯ ಬಳಿ ಗುಂಪುಗಟ್ಟುವುದು.',
          },
          {
            title: 'ಆಹಾರ ತಿನ್ನದಿರುವುದು',
            detail: 'ಚೆಕ್ ಟ್ರೇಗಳಲ್ಲಿ ಆಹಾರ ಉಳಿಯುವುದು ಅಥವಾ ತಿನ್ನುವ ಚುರುಕುತನ ಕಡಿಮೆಯಾಗುವುದು.',
          },
          {
            title: 'ಮಂಜು ಅಥವಾ ನೊರೆ ನೀರು',
            detail: 'ದಂಡೆಯಲ್ಲಿ ಬಿಳಿ ನೊರೆ ಅಥವಾ ನೀರಿನ ಬಣ್ಣ ಹಠಾತ್ತಾಗಿ ಮಸುಕಾಗುವುದು.',
          },
          {
            title: 'ಕೆಟ್ಟ ವಾಸನೆ',
            detail: 'ನೀರು ಅಥವಾ ತಳದ ಕೆಸರಿನಿಂದ ಕೊಳೆತ ಮೊಟ್ಟೆಯಂತಹ ಕೆಟ್ಟ ವಾಸನೆ ಬರುವುದು.',
          },
        ],
      },
    },
  },
};

export function formatTimeSince(timestamp: number | null, t: Translations): string {
  if (!timestamp) return t.home.noReadings;
  const diffMs = Math.max(0, Date.now() - timestamp);
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return t.home.justNow;
  if (mins < 60) return t.home.minsAgo(mins);
  const hours = Math.floor(mins / 60);
  if (hours < 24) return t.home.hoursAgo(hours);
  const days = Math.floor(hours / 24);
  return t.home.daysAgo(days);
}
