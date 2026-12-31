import type { GradeLevel, Language } from '../types/app';

export interface Translations {
  appName: string;
  appSubtitle: string;
  nav: {
    home: string;
    subjects: string;
    ai: string;
    exams: string;
    profile: string;
    homework: string;
    programming: string;
    languages: string;
    settings: string;
  };
  common: {
    viewAll: string;
    start: string;
    continue: string;
    back: string;
    next: string;
    skip: string;
    save: string;
    cancel: string;
    delete: string;
    reset: string;
    close: string;
    search: string;
    all: string;
    completed: string;
    lessons: string;
    minutes: string;
    hours: string;
    days: string;
    retry: string;
    submit: string;
    done: string;
    edit: string;
    add: string;
    emptyTitle: string;
    emptySubtitle: string;
    demoNotice: string;
    serverNotice: string;
    offlineBanner: string;
    installApp: string;
    installIosTitle: string;
    installIosBody: string;
  };
  home: {
    greetingPrefix: string;
    greetingSubtitle: string;
    aiCardTitle: string;
    aiCardSubtitle: string;
    aiCardCta: string;
    dailyProgressTitle: string;
    lessonsLabel: string;
    studyTimeLabel: string;
    streakLabel: string;
    subjectsTitle: string;
    dailyChallengeTitle: string;
    dailyChallengeSubtitle: string;
    recentActivityTitle: string;
    quickToolsTitle: string;
    homeworkSubtitle: string;
    programmingSubtitle: string;
    completedToday: string;
  };
  onboarding: {
    s1Title: string;
    s1Subtitle: string;
    s2Title: string;
    s2Subtitle: string;
    s3Title: string;
    s3Subtitle: string;
    s4Title: string;
    s4Subtitle: string;
    s5Title: string;
    s5Subtitle: string;
    enterApp: string;
    yourNameLabel: string;
    yourNamePlaceholder: string;
    selectedCount: string;
  };
  subjects: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterStem: string;
    filterHumanities: string;
    filterLanguages: string;
    chapters: string;
    lessonsCount: string;
    progressLabel: string;
    bookmarked: string;
    upcoming: string;
    completeLesson: string;
    lessonCompleted: string;
    keyConcepts: string;
    formulas: string;
    examples: string;
    summary: string;
    prevLesson: string;
    nextLesson: string;
    askAiAboutLesson: string;
    bookmarkSaved: string;
    bookmarkRemoved: string;
    noMatches: string;
    tabLessons: string;
    tabReference: string;
    referenceSubtitle: string;
    keyFactsLabel: string;
    formulasTableLabel: string;
    tabSolver: string;
    solverTitle: string;
    solverSubtitle: string;
    solverPlaceholder: string;
    solverButton: string;
    solverBusy: string;
    solverExamplesLabel: string;
    solverAnswerLabel: string;
    solverCopy: string;
    solverCopied: string;
    solverPoweredBy: string;
    solverErrorInvalid: string;
    solverErrorNoResult: string;
    solverErrorUnavailable: string;
    solverErrorSession: string;
    solverErrorRateLimited: string;
    solverErrorNotConfigured: string;
  };
  ai: {
    title: string;
    subtitle: string;
    greeting: string;
    inputPlaceholder: string;
    send: string;
    newChat: string;
    history: string;
    suggestedTitle: string;
    attachImage: string;
    takePhoto: string;
    typing: string;
    demoBadge: string;
    emptyInputError: string;
    imageOnlyPrompt: string;
    imageError: string;
    imageTooLargeError: string;
    requestFailed: string;
    ocrBadge: string;
    clearHistory: string;
    prompts: string[];
  };
  exams: {
    title: string;
    subtitle: string;
    difficultyEasy: string;
    difficultyMedium: string;
    difficultyHard: string;
    questionsCount: string;
    durationLabel: string;
    bestScore: string;
    notAttempted: string;
    instructionsTitle: string;
    startTest: string;
    questionProgress: string;
    finishTest: string;
    resultsTitle: string;
    scoreLabel: string;
    correctLabel: string;
    incorrectLabel: string;
    timeSpentLabel: string;
    explanationsTitle: string;
    previousResults: string;
    avgScore: string;
    testsCompleted: string;
  };
  homework: {
    title: string;
    subtitle: string;
    addTask: string;
    taskPlaceholder: string;
    duePlaceholder: string;
    pending: string;
    doneTab: string;
    askAi: string;
    priorityLow: string;
    priorityMedium: string;
    priorityHigh: string;
    noTasks: string;
    todayDefault: string;
    priorityAria: string;
  };
  profile: {
    title: string;
    editProfile: string;
    nameLabel: string;
    gradeLabel: string;
    languageLabel: string;
    totalStudyTime: string;
    completedLessons: string;
    completedTests: string;
    currentStreak: string;
    achievements: string;
    settingsBtn: string;
    profileSaved: string;
    badgeStreak: string;
    badgeLessons: string;
    badgeQuiz: string;
  };
  settings: {
    title: string;
    language: string;
    theme: string;
    lightMode: string;
    darkMode: string;
    notifications: string;
    sound: string;
    dailyGoal: string;
    dailyGoalLessons: string;
    dailyGoalMinutes: string;
    clearProgress: string;
    clearProgressConfirm: string;
    resetOnboarding: string;
    aboutTitle: string;
    aboutBody: string;
    confirmAction: string;
  };
  notifications: {
    title: string;
    markAllRead: string;
    empty: string;
  };
  auth: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    loginTitle: string;
    loginSubtitle: string;
    registerTab: string;
    loginTab: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    gradeLabel: string;
    registerSubmit: string;
    loginSubmit: string;
    forgotPassword: string;
    resetTitle: string;
    resetSubtitle: string;
    sendReset: string;
    resetSentMessage: string;
    backToLogin: string;
    haveAccount: string;
    noAccount: string;
    showPassword: string;
    hidePassword: string;
    strengthWeak: string;
    strengthMedium: string;
    strengthStrong: string;
    signOut: string;
    accountSectionTitle: string;
    firebaseReadyNote: string;
    errors: {
      invalid_email: string;
      weak_password: string;
      password_mismatch: string;
      missing_name: string;
      email_exists: string;
      invalid_credentials: string;
      account_not_found: string;
      storage_error: string;
    };
  };
  programming: {
    kicker: string;
    title: string;
    subtitle: string;
    statLanguages: string;
    statSpan: string;
    statCompleted: string;
    timelineLabel: string;
    filterEraLabel: string;
    eraAll: string;
    eraPioneers: string;
    eraFoundations: string;
    eraWeb: string;
    eraModern: string;
    searchPlaceholder: string;
    paradigmLabel: string;
    paradigmAll: string;
    paradigms: {
      imperative: string;
      functional: string;
      oop: string;
      systems: string;
      logic: string;
      scripting: string;
      query: string;
      concurrent: string;
    };
    noResults: string;
    markRead: string;
    theoryCompleted: string;
    specEra: string;
    specParadigm: string;
    specTyping: string;
    specExtension: string;
    tabTheory: string;
    tabPractice: string;
    tabQuiz: string;
    goToPractice: string;
    copyCode: string;
    copied: string;
    outputLabel: string;
    sectionOverview: string;
    sectionHistory: string;
    sectionPhilosophy: string;
    sectionModernUse: string;
    sectionStrengths: string;
    sectionTradeoffs: string;
    askAiNote: string;
    askAiButton: string;
    challengeSolved: string;
    safeCheckNote: string;
    hintButton: string;
    showSolution: string;
    expectedLabel: string;
    checkSolution: string;
    checkPassed: string;
    checkIncomplete: string;
    missingTokens: string;
    runBusy: string;
    runLiveBadge: string;
    runExitLabel: string;
    runTimeLabel: string;
    runOutputMismatch: string;
    runErrorLabel: string;
    runCompileLabel: string;
    runNoOutput: string;
    runFallbackStatic: string;
    tabReference: string;
    refContents: string;
    refCheatsheet: string;
    refKeyword: string;
    refDescription: string;
    refIntro: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hy: {
    appName: 'Mitq AI',
    appSubtitle: 'Միտք AI',
    nav: {
      home: 'Գլխավոր',
      subjects: 'Առարկաներ',
      ai: 'AI Օգնական',
      exams: 'Քննություններ',
      profile: 'Պրոֆիլ',
      homework: 'Տնային աշխ.',
      programming: 'Ծրագրավորում',
      languages: 'Լեզուներ',
      settings: 'Կարգավորումներ',
    },
    common: {
      viewAll: 'Բոլորը',
      start: 'Սկսել',
      continue: 'Շարունակել',
      back: 'Հետ',
      next: 'Առաջ',
      skip: 'Բաց թողնել',
      save: 'Պահպանել',
      cancel: 'Չեղարկել',
      delete: 'Ջնջել',
      reset: 'Վերականգնել',
      close: 'Փակել',
      search: 'Որոնել',
      all: 'Բոլորը',
      completed: 'Ավարտված',
      lessons: 'Դասեր',
      minutes: 'ր',
      hours: 'ժ',
      days: 'օր',
      retry: 'Կրկին փորձել',
      submit: 'Հանձնել',
      done: 'Պատրաստ է',
      edit: 'Խմբագրել',
      add: 'Ավելացնել',
      emptyTitle: 'Տվյալներ դեռ չկան',
      emptySubtitle: 'Սկսեք ուսումնական գործընթացը արդյունքները տեսնելու համար։',
      demoNotice: 'Ցուցադրական տեղային AI շարժիչ · պատասխանները պահվում են սարքում',
      serverNotice: 'AI սերվերը միացված է · պատասխանները մշակվում են անվտանգ backend-ում',
      offlineBanner: 'Անցանց ռեժիմ · Օգտագործվում են պահված տվյալները',
      installApp: 'Տեղադրել հավելվածը',
      installIosTitle: 'Տեղադրել iPhone / iPad-ում',
      installIosBody: '1. Սեղմեք «Կիսվել» (Share) կոճակը Safari-ում։\n2. Ընտրեք «Ավելացնել գլխավոր էկրանին»։',
    },
    home: {
      greetingPrefix: 'Բարի գալուստ,',
      greetingSubtitle: 'Այսօր ևս մեկ քայլ դեպի գիտելիքդ։',
      aiCardTitle: 'Ունե՞ս բարդ հարց',
      aiCardSubtitle: 'Հարցրու Mitq AI-ին և ստացիր պարզ բացատրություն։',
      aiCardCta: 'Հարցնել AI-ին',
      dailyProgressTitle: 'Օրվա առաջընթաց',
      lessonsLabel: 'Դասեր',
      studyTimeLabel: 'Ուսման ժամանակ',
      streakLabel: 'Շաբաթվա շարք',
      subjectsTitle: 'Առարկաներ',
      dailyChallengeTitle: 'Օրվա մարտահրավեր',
      dailyChallengeSubtitle: 'Կարո՞ղ ես ճիշտ պատասխանել 5 հարցի',
      recentActivityTitle: 'Վերջին ակտիվություն',
      quickToolsTitle: 'Ուսումնական գործիքներ',
      homeworkSubtitle: 'Առաջադրանքների և գրաֆիկի վերահսկում',
      programmingSubtitle: '30 լեզու՝ 1945-ից մինչև մեր օրեր',
      completedToday: 'Ավարտված է այսօր',
    },
    onboarding: {
      s1Title: 'Սովորելը կարող է ավելի հեշտ լինել',
      s1Subtitle: 'Mitq AI-ն օգնում է Հայաստանի աշակերտներին և ուսանողներին հասկանալ բարդ թեմաները, պատրաստվել քննություններին և սովորել ավելի արդյունավետ։',
      s2Title: 'Ընտրեք ինտերֆեյսի լեզուն',
      s2Subtitle: 'Հայերենը հիմնական լեզուն է։ Կարող եք փոխել ցանկացած պահի կարգավորումներում։',
      s3Title: 'Ձեր ուսումնական մակարդակը',
      s3Subtitle: 'Նշեք անունը և դասարանը՝ առաջարկները հարմարեցնելու համար։',
      s4Title: 'Ընտրեք հետաքրքրող առարկաները',
      s4Subtitle: 'Կարող եք նշել մի քանի առարկա՝ գլխավոր էկրանին առաջնահերթ տեսնելու համար։',
      s5Title: 'Ամեն ինչ պատրաստ է',
      s5Subtitle: 'Ձեր անձնական ուսումնական միջավայրը կարգավորված է։ Սկսենք նոր գիտելիքների ճանապարհը։',
      enterApp: 'Մուտք գործել Mitq AI',
      yourNameLabel: 'Ձեր անունը',
      yourNamePlaceholder: 'Օրինակ՝ Արամ',
      selectedCount: 'ընտրված առարկա',
    },
    subjects: {
      title: 'Առարկաներ',
      subtitle: 'Ընտրեք առարկան՝ դասերը և թեստերը ուսումնասիրելու համար',
      searchPlaceholder: 'Որոնել առարկա...',
      filterAll: 'Բոլորը',
      filterStem: 'Բնագիտական',
      filterHumanities: 'Հումանիտար',
      filterLanguages: 'Լեզուներ',
      chapters: 'Բաժիններ',
      lessonsCount: 'դաս',
      progressLabel: 'Առաջընթաց',
      bookmarked: 'Պահպանված',
      upcoming: 'Շուտով',
      completeLesson: 'Ավարտել դասը',
      lessonCompleted: 'Դասն ավարտված է',
      keyConcepts: 'Կարևոր հասկացություններ',
      formulas: 'Բանաձևեր և կանոններ',
      examples: 'Գործնական օրինակներ',
      summary: 'Գիտելիքի ամփոփում',
      prevLesson: 'Նախորդ դասը',
      nextLesson: 'Հաջորդ դասը',
      askAiAboutLesson: 'Հարցնել AI-ին այս թեմայով',
      bookmarkSaved: 'Պահպանվեց ընտրյալներում',
      bookmarkRemoved: 'Հեռացվեց ընտրյալներից',
      noMatches: 'Առարկա չի գտնվել',
      tabLessons: 'Դասեր',
      tabReference: 'Տեղեկատու',
      referenceSubtitle: 'Կարճ ու ամբողջական տեղեկատու՝ հիմնական թեմաներով, աղյուսակներով և բանաձևերով։',
      keyFactsLabel: 'Հիմնական կետեր',
      formulasTableLabel: 'Բանաձևեր և սահմանումներ',
      tabSolver: 'STEM լուծիչ',
      solverTitle: 'Wolfram|Alpha լուծիչ',
      solverSubtitle: 'Մուտքագրիր մաթեմատիկական, ֆիզիկական կամ քիմիական հարցում և ստացիր ճշգրիտ պատասխան։',
      solverPlaceholder: 'Օրինակ՝ solve x^2 - 5x + 6 = 0',
      solverButton: 'Լուծել',
      solverBusy: 'Լուծվում է…',
      solverExamplesLabel: 'Փորձիր օրինակ',
      solverAnswerLabel: 'Պատասխան',
      solverCopy: 'Պատճենել',
      solverCopied: 'Պատճենված է',
      solverPoweredBy: 'Աշխատում է Wolfram|Alpha-ով',
      solverErrorInvalid: 'Մուտքագրիր հարցում մինչև 500 նշան։',
      solverErrorNoResult: 'Wolfram|Alpha-ն չհասկացավ հարցումը։ Փորձիր ավելի պարզ ձևակերպել։',
      solverErrorUnavailable: 'Լուծիչը հիմա հասանելի չէ։ Փորձիր մի փոքր ուշ։',
      solverErrorSession: 'Լուծիչից օգտվելու համար մուտք գործիր հաշիվ։',
      solverErrorRateLimited: 'Հարցումների սահմանաչափը լրացել է։ Փորձիր մի փոքր ուշ։',
      solverErrorNotConfigured: 'Wolfram|Alpha-ն դեռ կարգավորված չէ սերվերի վրա։',
    },
    ai: {
      title: 'AI Օգնական',
      subtitle: 'Ձեր խելացի ուսումնական զրուցընկերը',
      greeting: 'Բարև։ Ես Mitq AI-ն եմ։ Ի՞նչ ենք այսօր սովորելու։',
      inputPlaceholder: 'Գրեք հարցը կամ տնային առաջադրանքը...',
      send: 'Ուղարկել',
      newChat: 'Նոր զրույց',
      history: 'Պատմություն',
      suggestedTitle: 'Առաջարկվող հարցեր',
      attachImage: 'Կցել ֆայլ',
      takePhoto: 'Լուսանկարել',
      typing: 'Միտք AI-ն մտածում է...',
      demoBadge: 'Տեղային դեմո',
      emptyInputError: 'Խնդրում ենք մուտքագրել հարց։',
      imageOnlyPrompt: 'Վերլուծի՛ր կցված նկարը և օգնի՛ր լուծել դրա վրա պատկերված առաջադրանքը։',
      imageError: 'Չհաջողվեց մշակել նկարը։ Փորձի՛ր այլ լուսանկար կամ գրի՛ր հարցը տեքստով։',
      imageTooLargeError: 'Նկարը շատ մեծ է։ Փորձի՛ր ավելի փոքր լուսանկար։',
      requestFailed: 'Չհաջողվեց ստանալ AI-ի պատասխանը։ Ստուգի՛ր կապը և backend-ի կարգավորումները։',
      ocrBadge: 'Տեքստը ճանաչված է լուսանկարից',
      clearHistory: 'Մաքրել զրույցը',
      prompts: [
        'Բացատրի՛ր Պյութագորասի թեորեմը',
        'Օգնի՛ր լուծել հավասարումը',
        'Բացատրի՛ր հայոց պատմության այս թեման',
        'Ստեղծի՛ր 10 հարցից բաղկացած թեստ',
      ],
    },
    exams: {
      title: 'Քննություններ և թեստեր',
      subtitle: 'Պատրաստվեք ստուգողականներին և պետական քննություններին',
      difficultyEasy: 'Հեշտ',
      difficultyMedium: 'Միջին',
      difficultyHard: 'Բարդ',
      questionsCount: 'հարց',
      durationLabel: 'Տևողություն',
      bestScore: 'Լավագույն արդյունք',
      notAttempted: 'Դեռ չի լրացվել',
      instructionsTitle: 'Թեստի հրահանգներ',
      startTest: 'Սկսել թեստը',
      questionProgress: 'Հարց',
      finishTest: 'Ավարտել թեստը',
      resultsTitle: 'Թեստի արդյունքները',
      scoreLabel: 'Արդյունք',
      correctLabel: 'Ճիշտ',
      incorrectLabel: 'Սխալ',
      timeSpentLabel: 'Ծախսված ժամանակ',
      explanationsTitle: 'Պատասխանների բացատրություններ',
      previousResults: 'Նախորդ արդյունքներ',
      avgScore: 'Միջին միավոր',
      testsCompleted: 'Ավարտված թեստեր',
    },
    homework: {
      title: 'Տնային առաջադրանքներ',
      subtitle: 'Կազմակերպեք օրվա անելիքները և ուսման գրաֆիկը',
      addTask: 'Նոր առաջադրանք',
      taskPlaceholder: 'Օրինակ՝ Լուծել Հանրահաշվի էջ 42-ի վարժությունները',
      duePlaceholder: 'Օրինակ՝ Այսօր, 18:00',
      pending: 'Ընթացիկ',
      doneTab: 'Ավարտված',
      askAi: 'Օգնություն AI-ից',
      priorityLow: 'Ցածր',
      priorityMedium: 'Միջին',
      priorityHigh: 'Կարևոր',
      noTasks: 'Այս ցուցակում առաջադրանքներ չկան։',
      todayDefault: 'Այսօր',
      priorityAria: 'Առաջնահերթություն',
    },
    profile: {
      title: 'Պրոֆիլ',
      editProfile: 'Խմբագրել պրոֆիլը',
      nameLabel: 'Անուն',
      gradeLabel: 'Դասարան / մակարդակ',
      languageLabel: 'Լեզու',
      totalStudyTime: 'Ընդհանուր ժամանակ',
      completedLessons: 'Ավարտված դասեր',
      completedTests: 'Ավարտված թեստեր',
      currentStreak: 'Ընթացիկ շարք',
      achievements: 'Նվաճումներ',
      settingsBtn: 'Կարգավորումներ',
      profileSaved: 'Պրոֆիլը թարմացվեց',
      badgeStreak: '7-օրյա շարք',
      badgeLessons: 'Առաջին դասերը',
      badgeQuiz: 'Թեստերի վարպետ',
    },
    settings: {
      title: 'Կարգավորումներ',
      language: 'Լեզու',
      theme: 'Տեսք',
      lightMode: 'Լուսավոր',
      darkMode: 'Մութ',
      notifications: 'Ծանուցումներ',
      sound: 'Ձայնային էֆեկտներ',
      dailyGoal: 'Օրվա նպատակ',
      dailyGoalLessons: 'Դասեր օրական',
      dailyGoalMinutes: 'Րոպեներ օրական',
      clearProgress: 'Մաքրել առաջընթացը',
      clearProgressConfirm: 'Ջնջե՞լ ավարտված դասերն ու թեստերի արդյունքները։',
      resetOnboarding: 'Կրկին ցուցադրել մուտքի էկրանները',
      aboutTitle: 'Mitq AI-ի մասին',
      aboutBody: 'Mitq AI-ն (Միտք AI) ժամանակակից ուսումնական հարթակ է՝ ստեղծված Հայաստանի դպրոցականների և ուսանողների համար։ Բոլոր տվյալները պահվում են տեղում՝ Ձեր սարքի մեջ։',
      confirmAction: 'Հաստատել',
    },
    notifications: {
      title: 'Ծանուցումներ',
      markAllRead: 'Կարդալ բոլորը',
      empty: 'Նոր ծանուցումներ չկան',
    },
    auth: {
      heroBadge: 'Հայաստանի ուսումնական հարթակ',
      heroTitle: 'Քո խելացի ուսումնական օգնականը',
      heroSubtitle: 'Ստեղծիր անձնական հաշիվ՝ դասերը, թեստերն ու առաջընթացը պահպանելու համար։',
      registerTitle: 'Ստեղծել հաշիվ',
      registerSubtitle: 'Միացիր Mitq AI-ին ընդամենը մեկ րոպեում',
      loginTitle: 'Մուտք գործել',
      loginSubtitle: 'Բարի վերադարձ։ Շարունակիր ուսումը',
      registerTab: 'Գրանցում',
      loginTab: 'Մուտք',
      nameLabel: 'Անուն',
      namePlaceholder: 'Օրինակ՝ Արամ',
      emailLabel: 'Էլ․ հասցե',
      emailPlaceholder: 'student@mitq.am',
      passwordLabel: 'Գաղտնաբառ',
      passwordPlaceholder: 'Առնվազն 6 նիշ',
      confirmPasswordLabel: 'Կրկնել գաղտնաբառը',
      confirmPasswordPlaceholder: 'Կրկնեք գաղտնաբառը',
      gradeLabel: 'Դասարան / մակարդակ',
      registerSubmit: 'Ստեղծել հաշիվ',
      loginSubmit: 'Մուտք գործել',
      forgotPassword: 'Մոռացե՞լ եք գաղտնաբառը',
      resetTitle: 'Գաղտնաբառի վերականգնում',
      resetSubtitle: 'Մուտքագրեք Ձեր էլ․ հասցեն՝ վերականգնման հրահանգները ստանալու համար',
      sendReset: 'Ուղարկել հղումը',
      resetSentMessage: 'Հարցումը գրանցված է տեղային ռեժիմում։ Երբ Firebase-ը միացվի, վերականգնման նամակն ավտոմատ կուղարկվի։',
      backToLogin: 'Վերադառնալ մուտքի էկրան',
      haveAccount: 'Արդեն ունե՞ք հաշիվ',
      noAccount: 'Դեռ հաշիվ չունե՞ք',
      showPassword: 'Ցույց տալ գաղտնաբառը',
      hidePassword: 'Թաքցնել գաղտնաբառը',
      strengthWeak: 'Թույլ',
      strengthMedium: 'Միջին',
      strengthStrong: 'Ապահով',
      signOut: 'Դուրս գալ',
      accountSectionTitle: 'Հաշիվ',
      firebaseReadyNote: 'Տեղային պահպանումը ակտիվ է · պատրաստ է Firebase սինխրոնիզացիային',
      errors: {
        invalid_email: 'Խնդրում ենք մուտքագրել ճիշտ էլ․ հասցե։',
        weak_password: 'Գաղտնաբառը պետք է ունենա առնվազն 6 նիշ։',
        password_mismatch: 'Գաղտնաբառերը չեն համընկնում։',
        missing_name: 'Խնդրում ենք մուտքագրել Ձեր անունը։',
        email_exists: 'Այս էլ․ հասցեով հաշիվ արդեն գոյություն ունի։',
        invalid_credentials: 'Սխալ էլ․ հասցե կամ գաղտնաբառ։',
        account_not_found: 'Այս էլ․ հասցեով հաշիվ չի գտնվել։ Ստեղծեք նոր հաշիվ։',
        storage_error: 'Չհաջողվեց պահպանել տվյալները սարքում։',
      },
    },
    programming: {
      kicker: 'Կոդի ատլաս · 1945–2016',
      title: 'Ծրագրավորման լեզուներ',
      subtitle: 'Տեսություն, պատմական ժամանակագրություն, կոդի օրինակներ և պրակտիկա՝ հնագույն պիոներներից մինչև ժամանակակից լեզուներ։',
      statLanguages: 'Լեզուներ',
      statSpan: 'Պատմություն',
      statCompleted: 'Ավարտված',
      timelineLabel: 'Պատմական ժամանակագրություն',
      filterEraLabel: 'Ըստ դարաշրջանի',
      eraAll: 'Բոլորը',
      eraPioneers: 'Պիոներներ',
      eraFoundations: 'Հիմքեր',
      eraWeb: '90-ականներ',
      eraModern: 'Ժամանակակից',
      searchPlaceholder: 'Որոնել լեզու, տարի կամ հեղինակ...',
      paradigmLabel: 'Պարադիգմա',
      paradigmAll: 'Բոլոր պարադիգմաները',
      paradigms: {
        imperative: 'Իմպերատիվ',
        functional: 'Ֆունկցիոնալ',
        oop: 'OOP',
        systems: 'Համակարգային',
        logic: 'Տրամաբանական',
        scripting: 'Սկրիպտային',
        query: 'Հարցումների',
        concurrent: 'Զուգահեռ',
      },
      noResults: 'Ոչինչ չի գտնվել',
      markRead: 'Նշել տեսությունը կարդացված',
      theoryCompleted: 'Տեսությունն ավարտված է',
      specEra: 'Դարաշրջան',
      specParadigm: 'Պարադիգմա',
      specTyping: 'Տիպավորում',
      specExtension: 'Ընդլայնում',
      tabTheory: 'Տեսություն',
      tabPractice: 'Պրակտիկա',
      tabQuiz: 'Ստուգում',
      goToPractice: 'Անցնել պրակտիկայի',
      copyCode: 'Պատճենել',
      copied: 'Պատճենված է',
      outputLabel: 'Արդյունք',
      sectionOverview: 'Ընդհանուր ակնարկ',
      sectionHistory: 'Պատմական համատեքստ',
      sectionPhilosophy: 'Փիլիսոփայություն և մոտեցում',
      sectionModernUse: 'Որտեղ է կիրառվում այսօր',
      sectionStrengths: 'Ուժեղ կողմեր',
      sectionTradeoffs: 'Սահմանափակումներ',
      askAiNote: 'Ուզո՞ւմ եք ավելի խորը բացատրություն կամ լրացուցիչ օրինակ։',
      askAiButton: 'Հարցնել Mitq AI-ին',
      challengeSolved: 'Խնդիրը լուծված է',
      safeCheckNote: 'Կոդը կատարվում է իրական Paiza.io միջավայրում աջակցվող լեզուների համար; պատմական կամ անհասանելի լեզուները ստուգվում են տեղային անվտանգ ստուգիչով։',
      hintButton: 'Հուշում',
      showSolution: 'Ցույց տալ լուծումը',
      expectedLabel: 'Սպասվող արդյունք',
      checkSolution: 'Ստուգել կոդը',
      checkPassed: 'Գերազանց է։ Բոլոր պահանջները բավարարված են',
      checkIncomplete: 'Դեռ ամբողջական չէ',
      missingTokens: 'Պակասում են հետևյալ տարրերը',
      runBusy: 'Կատարվում է…',
      runLiveBadge: 'Իրական կատարում · Paiza.io',
      runExitLabel: 'Ելքի կոդ',
      runTimeLabel: 'Ժամանակ',
      runOutputMismatch: 'Ծրագրի արդյունքը դեռ չի համընկնում սպասվողի հետ։',
      runErrorLabel: 'Սխալների արտածում',
      runCompileLabel: 'Կոմպիլյատոր',
      runNoOutput: '(արդյունք չկա)',
      runFallbackStatic: 'Իրական կատարիչը հասանելի չէ․ կոդը ստուգվեց տեղային անվտանգ ստուգիչով։',
      tabReference: 'Տեղեկատու',
      refContents: 'Բաժիններ',
      refCheatsheet: 'Արագ ուղեցույց',
      refKeyword: 'Հրաման / Սինտաքս',
      refDescription: 'Նշանակություն',
      refIntro: 'Ամբողջական տեղեկատու՝ փոփոխականներից մինչև կառուցվածքներ և մուտք/ելք։',
    },
  },
  ru: {
    appName: 'Mitq AI',
    appSubtitle: 'Mitq AI',
    nav: {
      home: 'Главная',
      subjects: 'Предметы',
      ai: 'AI Помощник',
      exams: 'Экзамены',
      profile: 'Профиль',
      homework: 'Домашка',
      programming: 'Программирование',
      languages: 'Языки',
      settings: 'Настройки',
    },
    common: {
      viewAll: 'Все',
      start: 'Начать',
      continue: 'Продолжить',
      back: 'Назад',
      next: 'Далее',
      skip: 'Пропустить',
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      reset: 'Сбросить',
      close: 'Закрыть',
      search: 'Поиск',
      all: 'Все',
      completed: 'Завершено',
      lessons: 'Уроки',
      minutes: 'м',
      hours: 'ч',
      days: 'дн',
      retry: 'Повторить',
      submit: 'Сдать',
      done: 'Готово',
      edit: 'Изменить',
      add: 'Добавить',
      emptyTitle: 'Пока нет данных',
      emptySubtitle: 'Начните обучение, чтобы увидеть статистику.',
      demoNotice: 'Локальный демо-движок · данные сохраняются на устройстве',
      serverNotice: 'AI-сервер подключён · ответы обрабатываются защищённым backend',
      offlineBanner: 'Офлайн-режим · Используются сохранённые данные',
      installApp: 'Установить приложение',
      installIosTitle: 'Установка на iPhone / iPad',
      installIosBody: '1. Нажмите «Поделиться» (Share) в Safari.\n2. Выберите «На экран «Домой»».',
    },
    home: {
      greetingPrefix: 'Добро пожаловать,',
      greetingSubtitle: 'Сегодня ещё один шаг к знаниям!',
      aiCardTitle: 'Есть сложный вопрос?',
      aiCardSubtitle: 'Спроси Mitq AI и получи простое объяснение.',
      aiCardCta: 'Спросить AI',
      dailyProgressTitle: 'Прогресс за день',
      lessonsLabel: 'Уроки',
      studyTimeLabel: 'Время учёбы',
      streakLabel: 'Серия дней',
      subjectsTitle: 'Предметы',
      dailyChallengeTitle: 'Вызов дня',
      dailyChallengeSubtitle: 'Сможешь правильно ответить на 5 вопросов?',
      recentActivityTitle: 'Недавняя активность',
      quickToolsTitle: 'Инструменты учёбы',
      homeworkSubtitle: 'Контроль заданий и расписания',
      programmingSubtitle: '30 языков: от 1945 года до наших дней',
      completedToday: 'Завершено сегодня',
    },
    onboarding: {
      s1Title: 'Учиться можно проще',
      s1Subtitle: 'Mitq AI помогает школьникам и студентам Армении понимать сложные темы, готовиться к экзаменам и учиться эффективнее.',
      s2Title: 'Выберите язык интерфейса',
      s2Subtitle: 'Армянский выбран по умолчанию. Язык можно сменить в настройках.',
      s3Title: 'Ваш учебный уровень',
      s3Subtitle: 'Укажите имя и класс для персональных рекомендаций.',
      s4Title: 'Выберите интересные предметы',
      s4Subtitle: 'Отметьте несколько предметов для быстрого доступа.',
      s5Title: 'Всё готово',
      s5Subtitle: 'Ваша личная среда обучения настроена. Начнём!',
      enterApp: 'Войти в Mitq AI',
      yourNameLabel: 'Ваше имя',
      yourNamePlaceholder: 'Например, Арам',
      selectedCount: 'предметов выбрано',
    },
    subjects: {
      title: 'Предметы',
      subtitle: 'Выберите предмет для изучения уроков и тестов',
      searchPlaceholder: 'Поиск предмета...',
      filterAll: 'Все',
      filterStem: 'Точные науки',
      filterHumanities: 'Гуманитарные',
      filterLanguages: 'Языки',
      chapters: 'Главы',
      lessonsCount: 'ур.',
      progressLabel: 'Прогресс',
      bookmarked: 'Сохранённые',
      upcoming: 'Скоро',
      completeLesson: 'Завершить урок',
      lessonCompleted: 'Урок завершён',
      keyConcepts: 'Ключевые понятия',
      formulas: 'Формулы и правила',
      examples: 'Примеры',
      summary: 'Итог урока',
      prevLesson: 'Предыдущий урок',
      nextLesson: 'Следующий урок',
      askAiAboutLesson: 'Спросить AI по теме',
      bookmarkSaved: 'Добавлено в закладки',
      bookmarkRemoved: 'Удалено из закладок',
      noMatches: 'Предметы не найдены',
      tabLessons: 'Уроки',
      tabReference: 'Справочник',
      referenceSubtitle: 'Подробный справочник с ключевыми правилами, таблицами и формулами.',
      keyFactsLabel: 'Главные факты',
      formulasTableLabel: 'Формулы и определения',
      tabSolver: 'STEM-решатель',
      solverTitle: 'Решатель Wolfram|Alpha',
      solverSubtitle: 'Введи математический, физический или химический запрос и получи точный ответ.',
      solverPlaceholder: 'Например: solve x^2 - 5x + 6 = 0',
      solverButton: 'Решить',
      solverBusy: 'Решаем…',
      solverExamplesLabel: 'Попробуй пример',
      solverAnswerLabel: 'Ответ',
      solverCopy: 'Копировать',
      solverCopied: 'Скопировано',
      solverPoweredBy: 'Работает на Wolfram|Alpha',
      solverErrorInvalid: 'Введи запрос длиной до 500 символов.',
      solverErrorNoResult: 'Wolfram|Alpha не понял запрос. Попробуй сформулировать проще.',
      solverErrorUnavailable: 'Решатель сейчас недоступен. Попробуй чуть позже.',
      solverErrorSession: 'Чтобы пользоваться решателем, войди в аккаунт.',
      solverErrorRateLimited: 'Лимит запросов исчерпан. Попробуй чуть позже.',
      solverErrorNotConfigured: 'Wolfram|Alpha ещё не настроен на сервере.',
    },
    ai: {
      title: 'AI Помощник',
      subtitle: 'Ваш умный учебный собеседник',
      greeting: 'Привет! Я Mitq AI. Что мы сегодня изучаем?',
      inputPlaceholder: 'Напишите вопрос или задание...',
      send: 'Отправить',
      newChat: 'Новый чат',
      history: 'История',
      suggestedTitle: 'Подсказки',
      attachImage: 'Файл',
      takePhoto: 'Фото',
      typing: 'Mitq AI печатает...',
      demoBadge: 'Локальное демо',
      emptyInputError: 'Пожалуйста, введите вопрос.',
      imageOnlyPrompt: 'Разбери прикреплённое изображение и помоги решить задачу на нём.',
      imageError: 'Не удалось обработать изображение. Попробуй другое фото или напиши вопрос текстом.',
      imageTooLargeError: 'Изображение слишком большое. Попробуй фото меньшего размера.',
      requestFailed: 'Не удалось получить ответ AI. Проверь подключение и настройки backend.',
      ocrBadge: 'Текст распознан с фото',
      clearHistory: 'Очистить чат',
      prompts: [
        'Объясни теорему Пифагора',
        'Помоги решить уравнение',
        'Расскажи ключевые события истории Армении',
        'Составь короткий тест на 5 вопросов',
      ],
    },
    exams: {
      title: 'Экзамены и тесты',
      subtitle: 'Готовьтесь к контрольным и экзаменам',
      difficultyEasy: 'Лёгкий',
      difficultyMedium: 'Средний',
      difficultyHard: 'Сложный',
      questionsCount: 'вопр.',
      durationLabel: 'Длительность',
      bestScore: 'Лучший результат',
      notAttempted: 'Не пройден',
      instructionsTitle: 'Инструкции',
      startTest: 'Начать тест',
      questionProgress: 'Вопрос',
      finishTest: 'Завершить тест',
      resultsTitle: 'Результаты теста',
      scoreLabel: 'Результат',
      correctLabel: 'Верно',
      incorrectLabel: 'Неверно',
      timeSpentLabel: 'Затрачено',
      explanationsTitle: 'Разбор ответов',
      previousResults: 'История результатов',
      avgScore: 'Средний балл',
      testsCompleted: 'Пройдено тестов',
    },
    homework: {
      title: 'Домашние задания',
      subtitle: 'Управляйте расписанием и задачами',
      addTask: 'Новое задание',
      taskPlaceholder: 'Например: Решить задачи со стр. 42',
      duePlaceholder: 'Например: Сегодня, 18:00',
      pending: 'Текущие',
      doneTab: 'Выполнено',
      askAi: 'Помощь AI',
      priorityLow: 'Низкий',
      priorityMedium: 'Средний',
      priorityHigh: 'Важно',
      noTasks: 'В этом списке пока нет заданий.',
      todayDefault: 'Сегодня',
      priorityAria: 'Приоритет',
    },
    profile: {
      title: 'Профиль',
      editProfile: 'Редактировать профиль',
      nameLabel: 'Имя',
      gradeLabel: 'Класс / уровень',
      languageLabel: 'Язык',
      totalStudyTime: 'Общее время',
      completedLessons: 'Пройдено уроков',
      completedTests: 'Пройдено тестов',
      currentStreak: 'Текущая серия',
      achievements: 'Достижения',
      settingsBtn: 'Настройки',
      profileSaved: 'Профиль обновлён',
      badgeStreak: 'Серия 7 дней',
      badgeLessons: 'Первые уроки',
      badgeQuiz: 'Мастер тестов',
    },
    settings: {
      title: 'Настройки',
      language: 'Язык',
      theme: 'Тема',
      lightMode: 'Светлая',
      darkMode: 'Тёмная',
      notifications: 'Уведомления',
      sound: 'Звук',
      dailyGoal: 'Дневная цель',
      dailyGoalLessons: 'Уроков в день',
      dailyGoalMinutes: 'Минут в день',
      clearProgress: 'Сбросить прогресс',
      clearProgressConfirm: 'Удалить завершённые уроки и результаты тестов?',
      resetOnboarding: 'Показать обучение снова',
      aboutTitle: 'О Mitq AI',
      aboutBody: 'Mitq AI — современное учебное приложение для школьников и студентов Армении. Все данные хранятся локально на вашем устройстве.',
      confirmAction: 'Подтвердить',
    },
    notifications: {
      title: 'Уведомления',
      markAllRead: 'Прочитать все',
      empty: 'Новых уведомлений нет',
    },
    auth: {
      heroBadge: 'Учебная платформа Армении',
      heroTitle: 'Ваш умный учебный помощник',
      heroSubtitle: 'Создайте личный аккаунт, чтобы сохранять уроки, тесты и весь учебный прогресс.',
      registerTitle: 'Создать аккаунт',
      registerSubtitle: 'Присоединяйтесь к Mitq AI за минуту',
      loginTitle: 'Вход в аккаунт',
      loginSubtitle: 'С возвращением! Продолжим обучение',
      registerTab: 'Регистрация',
      loginTab: 'Вход',
      nameLabel: 'Имя',
      namePlaceholder: 'Например, Арам',
      emailLabel: 'Электронная почта',
      emailPlaceholder: 'student@mitq.am',
      passwordLabel: 'Пароль',
      passwordPlaceholder: 'Минимум 6 символов',
      confirmPasswordLabel: 'Повторите пароль',
      confirmPasswordPlaceholder: 'Введите пароль ещё раз',
      gradeLabel: 'Класс / уровень',
      registerSubmit: 'Создать аккаунт',
      loginSubmit: 'Войти',
      forgotPassword: 'Забыли пароль?',
      resetTitle: 'Восстановление пароля',
      resetSubtitle: 'Введите ваш email для получения инструкции по сбросу',
      sendReset: 'Отправить ссылку',
      resetSentMessage: 'Запрос сохранён локально. После подключения Firebase письма для сброса будут отправляться автоматически.',
      backToLogin: 'Вернуться ко входу',
      haveAccount: 'Уже есть аккаунт?',
      noAccount: 'Нет аккаунта?',
      showPassword: 'Показать пароль',
      hidePassword: 'Скрыть пароль',
      strengthWeak: 'Слабый',
      strengthMedium: 'Средний',
      strengthStrong: 'Надёжный',
      signOut: 'Выйти из аккаунта',
      accountSectionTitle: 'Аккаунт',
      firebaseReadyNote: 'Локальное хранилище активно · готово к подключению Firebase',
      errors: {
        invalid_email: 'Пожалуйста, введите корректный email.',
        weak_password: 'Пароль должен содержать минимум 6 символов.',
        password_mismatch: 'Пароли не совпадают.',
        missing_name: 'Пожалуйста, введите ваше имя.',
        email_exists: 'Аккаунт с таким email уже существует.',
        invalid_credentials: 'Неверный email или пароль.',
        account_not_found: 'Аккаунт с таким email не найден. Создайте новый аккаунт.',
        storage_error: 'Не удалось сохранить данные на устройстве.',
      },
    },
    programming: {
      kicker: 'Атлас кода · 1945–2016',
      title: 'Языки программирования',
      subtitle: 'Теория, история, реальные примеры кода и практика — от первых пионеров 1940-х до современных языков.',
      statLanguages: 'Языков',
      statSpan: 'Охват',
      statCompleted: 'Пройдено',
      timelineLabel: 'Хронология развития',
      filterEraLabel: 'Эпоха',
      eraAll: 'Все',
      eraPioneers: 'Пионеры',
      eraFoundations: 'Основы',
      eraWeb: '90-е',
      eraModern: 'Современные',
      searchPlaceholder: 'Поиск по названию, году или автору...',
      paradigmLabel: 'Парадигма',
      paradigmAll: 'Все парадигмы',
      paradigms: {
        imperative: 'Императивный',
        functional: 'Функциональный',
        oop: 'ООП',
        systems: 'Системный',
        logic: 'Логический',
        scripting: 'Скриптовый',
        query: 'Запросы БД',
        concurrent: 'Конкурентный',
      },
      noResults: 'Ничего не найдено',
      markRead: 'Отметить теорию прочитанной',
      theoryCompleted: 'Теория изучена',
      specEra: 'Эпоха',
      specParadigm: 'Парадигма',
      specTyping: 'Типизация',
      specExtension: 'Расширение',
      tabTheory: 'Теория',
      tabPractice: 'Практика',
      tabQuiz: 'Проверка',
      goToPractice: 'Перейти к практике',
      copyCode: 'Копировать',
      copied: 'Скопировано',
      outputLabel: 'Вывод',
      sectionOverview: 'О языке',
      sectionHistory: 'Исторический контекст',
      sectionPhilosophy: 'Философия и модель работы',
      sectionModernUse: 'Где применяется сегодня',
      sectionStrengths: 'Сильные стороны',
      sectionTradeoffs: 'Ограничения',
      askAiNote: 'Нужен дополнительный пример или разбор сложных деталей?',
      askAiButton: 'Спросить Mitq AI',
      challengeSolved: 'Задача решена',
      safeCheckNote: 'Код выполняется в реальной среде Paiza.io для поддерживаемых языков; исторические или недоступные языки проверяются безопасным локальным анализатором.',
      hintButton: 'Подсказка',
      showSolution: 'Показать решение',
      expectedLabel: 'Ожидаемый вывод',
      checkSolution: 'Проверить код',
      checkPassed: 'Отлично! Все требования выполнены',
      checkIncomplete: 'Пока не все элементы на месте',
      missingTokens: 'Не хватает',
      runBusy: 'Выполняется…',
      runLiveBadge: 'Реальный запуск · Paiza.io',
      runExitLabel: 'Код выхода',
      runTimeLabel: 'Время',
      runOutputMismatch: 'Вывод программы пока не совпадает с ожидаемым.',
      runErrorLabel: 'Поток ошибок',
      runCompileLabel: 'Компилятор',
      runNoOutput: '(нет вывода)',
      runFallbackStatic: 'Живой запуск недоступен — код проверен безопасным локальным анализатором.',
      tabReference: 'Справочник',
      refContents: 'Разделы',
      refCheatsheet: 'Шпаргалка по синтаксису',
      refKeyword: 'Конструкция',
      refDescription: 'Назначение',
      refIntro: 'Полный справочник по языку: типы, условия, циклы, функции, структуры и ввод-вывод.',
    },
  },
  en: {
    appName: 'Mitq AI',
    appSubtitle: 'Mitq AI',
    nav: {
      home: 'Home',
      subjects: 'Subjects',
      ai: 'AI Helper',
      exams: 'Exams',
      profile: 'Profile',
      homework: 'Homework',
      programming: 'Programming',
      languages: 'Languages',
      settings: 'Settings',
    },
    common: {
      viewAll: 'View all',
      start: 'Start',
      continue: 'Continue',
      back: 'Back',
      next: 'Next',
      skip: 'Skip',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      reset: 'Reset',
      close: 'Close',
      search: 'Search',
      all: 'All',
      completed: 'Completed',
      lessons: 'Lessons',
      minutes: 'm',
      hours: 'h',
      days: 'd',
      retry: 'Retry',
      submit: 'Submit',
      done: 'Done',
      edit: 'Edit',
      add: 'Add',
      emptyTitle: 'No data yet',
      emptySubtitle: 'Start studying to see your progress here.',
      demoNotice: 'Local demo engine · all data is saved on device',
      serverNotice: 'AI server connected · responses are handled by the secure backend',
      offlineBanner: 'Offline mode · Using cached data',
      installApp: 'Install App',
      installIosTitle: 'Install on iPhone / iPad',
      installIosBody: '1. Tap the Share button in Safari.\n2. Select Add to Home Screen.',
    },
    home: {
      greetingPrefix: 'Welcome,',
      greetingSubtitle: 'One more step toward knowledge today.',
      aiCardTitle: 'Got a tough question?',
      aiCardSubtitle: 'Ask Mitq AI and get a clear explanation.',
      aiCardCta: 'Ask AI',
      dailyProgressTitle: 'Daily progress',
      lessonsLabel: 'Lessons',
      studyTimeLabel: 'Study time',
      streakLabel: 'Day streak',
      subjectsTitle: 'Subjects',
      dailyChallengeTitle: 'Daily challenge',
      dailyChallengeSubtitle: 'Can you answer 5 questions right?',
      recentActivityTitle: 'Recent activity',
      quickToolsTitle: 'Study tools',
      homeworkSubtitle: 'Track tasks and schedule',
      programmingSubtitle: '30 languages from 1945 to today',
      completedToday: 'Completed today',
    },
    onboarding: {
      s1Title: 'Learning can be easier',
      s1Subtitle: 'Mitq AI helps students in Armenia master difficult subjects, prepare for exams, and study smarter.',
      s2Title: 'Choose your language',
      s2Subtitle: 'Armenian is selected by default. You can change it anytime in Settings.',
      s3Title: 'Your education level',
      s3Subtitle: 'Enter your name and grade so we can tailor lessons.',
      s4Title: 'Select your subjects',
      s4Subtitle: 'Pick the subjects you want to prioritize on your dashboard.',
      s5Title: 'You are all set',
      s5Subtitle: 'Your personal study space is ready. Let us begin.',
      enterApp: 'Enter Mitq AI',
      yourNameLabel: 'Your name',
      yourNamePlaceholder: 'e.g. Aram',
      selectedCount: 'subjects selected',
    },
    subjects: {
      title: 'Subjects',
      subtitle: 'Pick a subject to explore lessons and tests',
      searchPlaceholder: 'Search subjects...',
      filterAll: 'All',
      filterStem: 'STEM',
      filterHumanities: 'Humanities',
      filterLanguages: 'Languages',
      chapters: 'Chapters',
      lessonsCount: 'lessons',
      progressLabel: 'Progress',
      bookmarked: 'Saved',
      upcoming: 'Coming soon',
      completeLesson: 'Complete lesson',
      lessonCompleted: 'Lesson completed',
      keyConcepts: 'Key concepts',
      formulas: 'Formulas & rules',
      examples: 'Examples',
      summary: 'Lesson summary',
      prevLesson: 'Previous',
      nextLesson: 'Next',
      askAiAboutLesson: 'Ask AI about this topic',
      bookmarkSaved: 'Saved to bookmarks',
      bookmarkRemoved: 'Removed from bookmarks',
      noMatches: 'No subjects found',
      tabLessons: 'Lessons',
      tabReference: 'Reference',
      referenceSubtitle: 'Comprehensive handbook with core concepts, tables, and formulas.',
      keyFactsLabel: 'Key facts',
      formulasTableLabel: 'Formulas & definitions',
      tabSolver: 'STEM solver',
      solverTitle: 'Wolfram|Alpha solver',
      solverSubtitle: 'Enter a math, physics, or chemistry query and get an exact answer.',
      solverPlaceholder: 'e.g. solve x^2 - 5x + 6 = 0',
      solverButton: 'Solve',
      solverBusy: 'Solving…',
      solverExamplesLabel: 'Try an example',
      solverAnswerLabel: 'Answer',
      solverCopy: 'Copy',
      solverCopied: 'Copied',
      solverPoweredBy: 'Powered by Wolfram|Alpha',
      solverErrorInvalid: 'Enter a query up to 500 characters long.',
      solverErrorNoResult: 'Wolfram|Alpha did not understand the query. Try a simpler wording.',
      solverErrorUnavailable: 'The solver is unavailable right now. Please try again shortly.',
      solverErrorSession: 'Sign in to your account to use the solver.',
      solverErrorRateLimited: 'The request limit was reached. Please try again shortly.',
      solverErrorNotConfigured: 'Wolfram|Alpha is not configured on the server yet.',
    },
    ai: {
      title: 'AI Helper',
      subtitle: 'Your friendly local study companion',
      greeting: 'Hi! I am Mitq AI. What are we studying today?',
      inputPlaceholder: 'Type a question or homework task...',
      send: 'Send',
      newChat: 'New chat',
      history: 'History',
      suggestedTitle: 'Suggested prompts',
      attachImage: 'Attach',
      takePhoto: 'Camera',
      typing: 'Mitq AI is typing...',
      demoBadge: 'Local demo',
      emptyInputError: 'Please enter a question.',
      imageOnlyPrompt: 'Analyze the attached image and help me solve the task shown.',
      imageError: 'Could not process the image. Try another photo or type your question as text.',
      imageTooLargeError: 'The image is too large. Try a smaller photo.',
      requestFailed: 'Could not get an AI reply. Check your connection and backend configuration.',
      ocrBadge: 'Text read from photo',
      clearHistory: 'Clear chat',
      prompts: [
        'Explain the Pythagorean theorem',
        'Help me solve an equation',
        'Summarize a key event in Armenian history',
        'Create a short 5-question quiz',
      ],
    },
    exams: {
      title: 'Exams & Quizzes',
      subtitle: 'Prepare for school tests and national exams',
      difficultyEasy: 'Easy',
      difficultyMedium: 'Medium',
      difficultyHard: 'Hard',
      questionsCount: 'questions',
      durationLabel: 'Duration',
      bestScore: 'Best score',
      notAttempted: 'Not taken',
      instructionsTitle: 'Instructions',
      startTest: 'Start test',
      questionProgress: 'Question',
      finishTest: 'Finish test',
      resultsTitle: 'Test results',
      scoreLabel: 'Score',
      correctLabel: 'Correct',
      incorrectLabel: 'Incorrect',
      timeSpentLabel: 'Time spent',
      explanationsTitle: 'Answer explanations',
      previousResults: 'Previous results',
      avgScore: 'Avg score',
      testsCompleted: 'Tests taken',
    },
    homework: {
      title: 'Homework',
      subtitle: 'Organize your daily assignments and schedule',
      addTask: 'New task',
      taskPlaceholder: 'e.g. Solve algebra exercises on page 42',
      duePlaceholder: 'e.g. Today, 18:00',
      pending: 'Pending',
      doneTab: 'Completed',
      askAi: 'Ask AI',
      priorityLow: 'Low',
      priorityMedium: 'Medium',
      priorityHigh: 'High',
      noTasks: 'No tasks in this list.',
      todayDefault: 'Today',
      priorityAria: 'Priority',
    },
    profile: {
      title: 'Profile',
      editProfile: 'Edit profile',
      nameLabel: 'Name',
      gradeLabel: 'Grade / level',
      languageLabel: 'Language',
      totalStudyTime: 'Total time',
      completedLessons: 'Lessons done',
      completedTests: 'Tests done',
      currentStreak: 'Current streak',
      achievements: 'Achievements',
      settingsBtn: 'Settings',
      profileSaved: 'Profile updated',
      badgeStreak: '7-day streak',
      badgeLessons: 'First lessons',
      badgeQuiz: 'Quiz master',
    },
    settings: {
      title: 'Settings',
      language: 'Language',
      theme: 'Appearance',
      lightMode: 'Light',
      darkMode: 'Dark',
      notifications: 'Notifications',
      sound: 'Sound effects',
      dailyGoal: 'Daily goal',
      dailyGoalLessons: 'Lessons per day',
      dailyGoalMinutes: 'Minutes per day',
      clearProgress: 'Clear progress',
      clearProgressConfirm: 'Reset completed lessons and quiz history?',
      resetOnboarding: 'Show onboarding again',
      aboutTitle: 'About Mitq AI',
      aboutBody: 'Mitq AI is a modern learning app designed for students in Armenia. All progress and chats are stored locally on your device.',
      confirmAction: 'Confirm',
    },
    notifications: {
      title: 'Notifications',
      markAllRead: 'Mark all read',
      empty: 'No new notifications',
    },
    auth: {
      heroBadge: 'Learning platform for Armenia',
      heroTitle: 'Your smart study companion',
      heroSubtitle: 'Create your account to keep your lessons, quizzes, and progress organized.',
      registerTitle: 'Create account',
      registerSubtitle: 'Join Mitq AI in under a minute',
      loginTitle: 'Sign in',
      loginSubtitle: 'Welcome back! Continue learning',
      registerTab: 'Sign up',
      loginTab: 'Sign in',
      nameLabel: 'Name',
      namePlaceholder: 'e.g. Aram',
      emailLabel: 'Email',
      emailPlaceholder: 'student@mitq.am',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      confirmPasswordLabel: 'Confirm password',
      confirmPasswordPlaceholder: 'Re-enter your password',
      gradeLabel: 'Grade / level',
      registerSubmit: 'Create account',
      loginSubmit: 'Sign in',
      forgotPassword: 'Forgot password?',
      resetTitle: 'Reset password',
      resetSubtitle: 'Enter your email address to receive reset instructions',
      sendReset: 'Send reset link',
      resetSentMessage: 'Request recorded locally. Once Firebase is connected, reset emails will be sent automatically.',
      backToLogin: 'Back to sign in',
      haveAccount: 'Already have an account?',
      noAccount: 'Need an account?',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      strengthWeak: 'Weak',
      strengthMedium: 'Medium',
      strengthStrong: 'Strong',
      signOut: 'Sign out',
      accountSectionTitle: 'Account',
      firebaseReadyNote: 'Local storage active · ready for Firebase Cloud Sync',
      errors: {
        invalid_email: 'Please enter a valid email address.',
        weak_password: 'Password must be at least 6 characters long.',
        password_mismatch: 'Passwords do not match.',
        missing_name: 'Please enter your name.',
        email_exists: 'An account with this email already exists.',
        invalid_credentials: 'Incorrect email or password.',
        account_not_found: 'No account found for this email. Create a new one.',
        storage_error: 'Could not save data on this device.',
      },
    },
    programming: {
      kicker: 'Code Atlas · 1945–2016',
      title: 'Programming Languages',
      subtitle: 'Theory, timeline, annotated code specimens, and hands-on practice spanning early pioneers to modern systems.',
      statLanguages: 'Languages',
      statSpan: 'Span',
      statCompleted: 'Completed',
      timelineLabel: 'Historical Timeline',
      filterEraLabel: 'Era',
      eraAll: 'All',
      eraPioneers: 'Pioneers',
      eraFoundations: 'Foundations',
      eraWeb: '1990s',
      eraModern: 'Modern',
      searchPlaceholder: 'Search language, year, or creator...',
      paradigmLabel: 'Paradigm',
      paradigmAll: 'All paradigms',
      paradigms: {
        imperative: 'Imperative',
        functional: 'Functional',
        oop: 'OOP',
        systems: 'Systems',
        logic: 'Logic',
        scripting: 'Scripting',
        query: 'Query',
        concurrent: 'Concurrent',
      },
      noResults: 'No languages match your filters',
      markRead: 'Mark theory complete',
      theoryCompleted: 'Theory completed',
      specEra: 'Era',
      specParadigm: 'Paradigm',
      specTyping: 'Typing',
      specExtension: 'Extension',
      tabTheory: 'Theory',
      tabPractice: 'Practice',
      tabQuiz: 'Quiz',
      goToPractice: 'Try practice lab',
      copyCode: 'Copy',
      copied: 'Copied',
      outputLabel: 'Output',
      sectionOverview: 'Overview',
      sectionHistory: 'Historical Context',
      sectionPhilosophy: 'Philosophy & Mental Model',
      sectionModernUse: 'Where It Lives Today',
      sectionStrengths: 'Strengths',
      sectionTradeoffs: 'Trade-offs',
      askAiNote: 'Want deeper intuition or another code example?',
      askAiButton: 'Ask Mitq AI',
      challengeSolved: 'Challenge solved',
      safeCheckNote: 'Code runs live on Paiza.io for supported languages; historic or unavailable ones fall back to the safe local syntax checker.',
      hintButton: 'Hint',
      showSolution: 'Show solution',
      expectedLabel: 'Expected output',
      checkSolution: 'Check solution',
      checkPassed: 'Great work! All checks passed',
      checkIncomplete: 'Not quite complete yet',
      missingTokens: 'Missing elements',
      runBusy: 'Running…',
      runLiveBadge: 'Live run · Paiza.io',
      runExitLabel: 'Exit code',
      runTimeLabel: 'Time',
      runOutputMismatch: 'Program output does not match the expected output yet.',
      runErrorLabel: 'Error output',
      runCompileLabel: 'Compiler',
      runNoOutput: '(no output)',
      runFallbackStatic: 'Live runner unavailable — checked safely with the local syntax analyser.',
      tabReference: 'Reference',
      refContents: 'Contents',
      refCheatsheet: 'Syntax cheatsheet',
      refKeyword: 'Construct',
      refDescription: 'Purpose',
      refIntro: 'Complete language reference covering types, control flow, loops, functions, data structures, and I/O.',
    },
  },
};

export const GRADE_LABELS: Record<GradeLevel, Record<Language, string>> = {
  grade_5_7: {
    hy: '5–7-րդ դասարան',
    ru: '5–7 класс',
    en: 'Grades 5–7',
  },
  grade_8_9: {
    hy: '8–9-րդ դասարան',
    ru: '8–9 класс',
    en: 'Grades 8–9',
  },
  grade_10_12: {
    hy: '10–12-րդ դասարան',
    ru: '10–12 класс',
    en: 'Grades 10–12',
  },
  university: {
    hy: 'Ուսանող',
    ru: 'Студент',
    en: 'University student',
  },
};

export const LANGUAGE_OPTIONS: { code: Language; label: string; native: string }[] = [
  { code: 'hy', label: 'Armenian', native: 'Հայերեն' },
  { code: 'ru', label: 'Russian', native: 'Русский' },
  { code: 'en', label: 'English', native: 'English' },
];
