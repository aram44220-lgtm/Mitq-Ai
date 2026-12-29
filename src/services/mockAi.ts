import type { Language } from '../types/app';

interface MockAiResponse {
  content: string;
  suggestedFollowUps: string[];
  isDemo: true;
}

function pick<T>(lang: Language, map: { hy: T; ru: T; en: T }): T {
  return map[lang] ?? map.en;
}

/**
 * Local rule-based educational assistant (demo engine).
 * Strictly respects the active UI language (`hy`, `ru`, `en`).
 */
export function generateMockAiReply(
  query: string,
  language: Language,
  hasAttachment?: boolean
): MockAiResponse {
  const q = query.trim().toLowerCase();

  const defaultFollowUps = pick(language, {
    hy: ['Բացատրի՛ր Պյութագորասի թեորեմը', 'Օգնի՛ր լուծել հավասարումը', 'Ստեղծի՛ր մինի-թեստ'],
    ru: ['Объясни теорему Пифагора', 'Помоги решить уравнение', 'Составь мини-тест'],
    en: ['Explain the Pythagorean theorem', 'Help me solve an equation', 'Give me a mini quiz'],
  });

  if (hasAttachment && q.length === 0) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Ստացա Ձեր կցած պատկերը (տեղային դեմո ռեժիմում նկարի ավտոմատ վերլուծությունը անջատված է)։ Գրեք խնդրի պայմանը կամ թեմայի անունը, և ես քայլ առ քայլ կբացատրեմ։',
        ru: 'Я получил ваше изображение (в локальном демо-режиме распознавание фото отключено). Напишите условие задачи или тему, и я разберу её по шагам!',
        en: 'I received your attached image (image recognition is disabled in local demo mode). Type the question or topic from the photo so I can explain it step by step!',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Pythagoras theorem
  if (q.includes('պյութագոր') || q.includes('пифагор') || q.includes('pythagor')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Պյութագորասի թեորեմը․\n\nՈւղղանկյուն եռանկյան ներքնաձիգի քառակուսին հավասար է էջերի քառակուսիների գումարին․\n\na² + b² = c²\n\nՕրինակ՝ եթե էջերն են 6 սմ և 8 սմ․\nc² = 6² + 8² = 36 + 64 = 100\nc = √100 = 10 սմ։\n\nՀուշում․ հաճախ են հանդիպում (3, 4, 5) և (5, 12, 13) եռյակները։',
        ru: 'Теорема Пифагора:\n\nВ прямоугольном треугольнике квадрат гипотенузы равен сумме квадратов катетов:\n\na² + b² = c²\n\nПример: если катеты равны 6 см и 8 см:\nc² = 6² + 8² = 36 + 64 = 100\nc = √100 = 10 см.\n\nПодсказка: запомни пифагоровы тройки (3, 4, 5) и (5, 12, 13).',
        en: 'Pythagorean Theorem:\n\nIn a right triangle, the square of the hypotenuse equals the sum of the squares of the two legs:\n\na² + b² = c²\n\nExample: if the legs are 6 cm and 8 cm:\nc² = 6² + 8² = 36 + 64 = 100\nc = √100 = 10 cm.\n\nTip: common triples are (3, 4, 5) and (5, 12, 13).',
      }),
      suggestedFollowUps: pick(language, {
        hy: ['Օգնի՛ր լուծել հավասարումը', 'Բացատրի՛ր Նյուտոնի երկրորդ օրենքը'],
        ru: ['Помоги решить уравнение', 'Объясни второй закон Ньютона'],
        en: ['Help me solve an equation', 'Explain Newton’s second law'],
      }),
    };
  }

  // Equation / quadratic
  if (
    q.includes('հավասար') ||
    q.includes('լուծել') ||
    q.includes('уравнен') ||
    q.includes('equation') ||
    q.includes('x²') ||
    q.includes('x^2')
  ) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Հավասարում լուծելու պարզ ուղեցույց․\n\n1. Գծային հավասարում (2x + 6 = 14)\n• Թվերը տեղափոխիր աջ կողմ․ 2x = 14 - 6 = 8\n• Բաժանիր գործակցի վրա․ x = 4\n\n2. Քառակուսային հավասարում (ax² + bx + c = 0)\n• Հաշվիր տարբերակիչը․ D = b² - 4ac\n• Գտիր արմատները․ x₁,₂ = (-b ± √D) / (2a)\n\nՈւղարկիր քո հավասարումը՝ միասին ստուգենք։',
        ru: 'Как решать уравнения по шагам:\n\n1. Линейное уравнение (2x + 6 = 14)\n• Перенеси числа вправо со сменой знака: 2x = 14 - 6 = 8\n• Раздели на коэффициент: x = 4\n\n2. Квадратное уравнение (ax² + bx + c = 0)\n• Вычисли дискриминант: D = b² - 4ac\n• Найди корни: x₁,₂ = (-b ± √D) / (2a)\n\nНапиши своё уравнение — разберём вместе!',
        en: 'Step-by-step equation guide:\n\n1. Linear equation (2x + 6 = 14)\n• Move constants to the right: 2x = 14 - 6 = 8\n• Divide by the coefficient: x = 4\n\n2. Quadratic equation (ax² + bx + c = 0)\n• Compute discriminant: D = b² - 4ac\n• Find roots: x₁,₂ = (-b ± √D) / (2a)\n\nSend your equation and we can work through it!',
      }),
      suggestedFollowUps: pick(language, {
        hy: ['Բացատրի՛ր Պյութագորասի թեորեմը', 'Ստեղծի՛ր մինի-թեստ'],
        ru: ['Объясни теорему Пифагора', 'Составь мини-тест'],
        en: ['Explain the Pythagorean theorem', 'Give me a mini quiz'],
      }),
    };
  }

  // Armenian history
  if (
    q.includes('պատմությ') ||
    q.includes('մաշտոց') ||
    q.includes('գրեր') ||
    q.includes('տիգրան') ||
    q.includes('ավարայր') ||
    q.includes('истори') ||
    q.includes('history')
  ) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Հայոց պատմության առանցքային տարեթվեր․\n\n• 301 թ․ — Քրիստոնեությունը ընդունվեց որպես պետական կրոն (Տրդատ III Մեծ և Գրիգոր Լուսավորիչ)։\n• 405 թ․ — Մեսրոպ Մաշտոցը ստեղծեց հայոց 36 տառերից բաղկացած այբուբենը։\n• 451 թ․ — Ավարայրի ճակատամարտում Վարդան Մամիկոնյանի գլխավորությամբ հայերը պաշտպանեցին հավատքն ու ինքնությունը։',
        ru: 'Ключевые даты истории Армении:\n\n• 301 г. — принятие христианства как государственной религии (Трдат III Великий и Григорий Просветитель).\n• 405 г. — Месроп Маштоц создал армянский алфавит из 36 букв.\n• 451 г. — Аварайрская битва под предводительством Вардана Мамиконяна за веру и самобытность.',
        en: 'Key milestones in Armenian history:\n\n• 301 AD — Christianity adopted as the state religion (King Tiridates III and Gregory the Illuminator).\n• 405 AD — Mesrop Mashtots created the 36-letter Armenian alphabet.\n• 451 AD — Battle of Avarayr led by Vardan Mamikonyan to defend faith and identity.',
      }),
      suggestedFollowUps: pick(language, {
        hy: ['Ստեղծի՛ր մինի-թեստ', 'Բացատրի՛ր հայոց լեզվի ուղղագրությունը'],
        ru: ['Составь мини-тест', 'Расскажи про орфографию армянского языка'],
        en: ['Give me a mini quiz', 'Explain Armenian spelling rules'],
      }),
    };
  }

  // Chemistry
  if (
    q.includes('քիմի') ||
    q.includes('ատոմ') ||
    q.includes('մոլեկուլ') ||
    q.includes('թթու') ||
    q.includes('хими') ||
    q.includes('chem') ||
    q.includes('ph') ||
    q.includes('atom')
  ) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Քիմիայի հիմունքներ․\n\n• Ատոմը բաղկացած է միջուկից (պրոտոններ +, նեյտրոններ 0) և էլեկտրոնային թաղանթից (−)։\n• Զանգվածային թիվը՝ A = Z + N (պրոտոններ + նեյտրոններ)։\n• pH սանդղակ․ 0–6 (թթվային), 7 (չեզոք), 8–14 (հիմնային)։\n• Մոլի քանակը՝ n = m / M (գ / (գ/մոլ))։',
        ru: 'Основы химии:\n\n• Атом состоит из ядра (протоны +, нейтроны 0) и электронов (−).\n• Массовое число: A = Z + N (протоны + нейтроны).\n• Шкала pH: 0–6 (кислая), 7 (нейтральная), 8–14 (щелочная).\n• Количество вещества: n = m / M (моль).',
        en: 'Chemistry fundamentals:\n\n• An atom has a nucleus (protons +, neutrons 0) and electrons (−).\n• Mass number: A = Z + N (protons + neutrons).\n• pH scale: 0–6 (acidic), 7 (neutral), 8–14 (basic).\n• Amount of substance: n = m / M (moles).',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Geography
  if (
    q.includes('աշխարհագր') ||
    q.includes('սևան') ||
    q.includes('արագած') ||
    q.includes('географ') ||
    q.includes('севан') ||
    q.includes('geograph') ||
    q.includes('sevan')
  ) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Հայաստանի աշխարհագրության հիմնական փաստերը․\n\n• Ամենաբարձր գագաթը՝ Արագած (4090 մ)։\n• Ամենամեծ լիճը՝ Սևան (ծովի մակարդակից մոտ 1900 մ, դուրս է հոսում Հրազդան գետը)։\n• Ամենաերկար գետը՝ Արաքս։\n• Հայաստանի տարածքը՝ 29,743 կմ²։',
        ru: 'Главные факты по географии Армении:\n\n• Высшая точка — гора Арагац (4090 м).\n• Крупнейшее озеро — Севан (около 1900 м над уровнем моря, вытекает река Раздан).\n• Главная река — Аракс.\n• Площадь Армении — 29 743 км².',
        en: 'Key facts about Armenia’s geography:\n\n• Highest peak — Mount Aragats (4,090 m).\n• Largest lake — Lake Sevan (~1,900 m elevation; drained by the Hrazdan River).\n• Major river — Aras (Araxes).\n• Area of Armenia — 29,743 km².',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Programming / Informatics
  if (
    q.includes('ծրագրավ') ||
    q.includes('python') ||
    q.includes('javascript') ||
    q.includes('rust') ||
    q.includes('կոդ') ||
    q.includes('ալգորիթմ') ||
    q.includes('программир') ||
    q.includes('код') ||
    q.includes('coding') ||
    q.includes('code') ||
    q.includes('algorithm') ||
    q.includes('informatic')
  ) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Ծրագրավորում և ինֆորմատիկա․\n\n«Ծրագրավորում» բաժնում կարող ես ուսումնասիրել 30 լեզու (1945–2016)՝ տեսությամբ, ամբողջական տեղեկատուով, կոդի օրինակներով և պրակտիկ խնդիրներով։\n\nԱրագ հուշում․ սկսիր Python-ից (պարզ սինտաքս) կամ C-ից (հիշողության խորքային ըմբռնում)։',
        ru: 'Программирование и информатика:\n\nВ разделе «Программирование» собраны 30 языков (1945–2016) — с теорией, полным справочником синтаксиса, примерами кода и практическими задачами.\n\nСовет: для старта отлично подходят Python (простой синтаксис) или C (понимание памяти).',
        en: 'Programming & Informatics:\n\nOpen the Programming section to explore 30 languages (1945–2016) with theory, a full syntax reference handbook, code specimens, and hands-on practice.\n\nTip: start with Python for clarity, or C to understand memory and systems deeply.',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Quiz generation request
  if (q.includes('թեստ') || q.includes('հարց') || q.includes('тест') || q.includes('quiz')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Արագ ինքնաստուգման մինի-թեստ․\n\n1. Քանի՞ տառ ունի ժամանակակից հայոց այբուբենը (39)\n2. 12² արժեքը (144)\n3. Ո՞ր գետն է դուրս հոսում Սևանա լճից (Հրազդան)\n4. Ֆոտոսինթեզի ընթացքում ո՞ր գազն է անջատվում (Թթվածին)\n5. Նյուտոնի II օրենքը (F = m·a)',
        ru: 'Мини-тест для самопроверки:\n\n1. Сколько букв в современном армянском алфавите? (39)\n2. Чему равно 12²? (144)\n3. Какая река вытекает из озера Севан? (Раздан)\n4. Какой газ выделяется при фотосинтезе? (Кислород)\n5. Формула второго закона Ньютона? (F = m·a)',
        en: 'Quick self-check mini quiz:\n\n1. How many letters are in the modern Armenian alphabet? (39)\n2. What is 12²? (144)\n3. Which river flows out of Lake Sevan? (Hrazdan)\n4. Which gas is released during photosynthesis? (Oxygen)\n5. Newton’s second law formula? (F = m·a)',
      }),
      suggestedFollowUps: pick(language, {
        hy: ['Բացատրի՛ր Նյուտոնի երկրորդ օրենքը', 'Բացատրի՛ր ֆոտոսինթեզը'],
        ru: ['Объясни второй закон Ньютона', 'Объясни фотосинтез'],
        en: ['Explain Newton’s second law', 'Explain photosynthesis'],
      }),
    };
  }

  // Physics
  if (q.includes('ֆիզիկ') || q.includes('նյուտոն') || q.includes('արագացում') || q.includes('физик') || q.includes('ньютон') || q.includes('physics') || q.includes('newton')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Նյուտոնի օրենքները համառոտ․\n\n1. Իներցիայի օրենք — եթե համազոր ուժը 0 է, մարմինը պահպանում է դադարը կամ հավասարաչափ շարժումը։\n2. Հիմնական օրենք — F = m · a (Ուժ = Զանգված × Արագացում)։\n3. Ազդման և հակազդման օրենք — մարմիններն իրար վրա ազդում են հավասար և հակառակ ուղղված ուժերով։',
        ru: 'Законы Ньютона кратко:\n\n1. Закон инерции: если сумма сил равна 0, тело сохраняет покой или равномерное прямолинейное движение.\n2. Основной закон: F = m · a (Сила = Масса × Ускорение).\n3. Действие и противодействие: тела действуют друг на друга с равными по модулю и противоположными по направлению силами.',
        en: 'Newton’s Laws of Motion:\n\n1. Inertia: if net force is zero, an object keeps its velocity (or stays at rest).\n2. Second law: F = m · a (Force = Mass × Acceleration).\n3. Third law: every action has an equal and opposite reaction.',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Biology
  if (q.includes('կենսաբան') || q.includes('ֆոտոսինթեզ') || q.includes('բջիջ') || q.includes('биолог') || q.includes('фотосинтез') || q.includes('biology') || q.includes('photosynthesis')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Ֆոտոսինթեզը պարզ բառերով․\n\nԲույսերը քլորոպլաստներում արևի լույսի շնորհիվ վերցնում են ջուր և ածխաթթու գազ, և ստանում են գլյուկոզ ու թթվածին։\n\nԲանաձևը՝ 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
        ru: 'Фотосинтез простыми словами:\n\nВ хлоропластах под действием солнечного света растения поглощают воду и углекислый газ, образуя глюкозу и кислород.\n\nУравнение: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
        en: 'Photosynthesis made simple:\n\nInside chloroplasts, sunlight drives plants to convert water and carbon dioxide into glucose and oxygen.\n\nEquation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Armenian language
  if (q.includes('լեզու') || q.includes('ուղղագր') || q.includes('բութ') || q.includes('կետադր') || q.includes('орфограф') || q.includes('armenian spelling')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Հայոց լեզվի կարևոր կանոն․\n\n• Օ / Ո — բառասկզբում լսվող «օ»-ն գրվում է «օ», բացառությամբ «ով» և «ովքեր» բառերի։\n• Բարդ բառերում արմատի սկզբնատառ «օ»-ն պահպանվում է (կեսօր, անօգուտ, միջօրե)։\n• Բութը (՝) դրվում է զեղչված ստորոգյալի և բացահայտիչների դեպքում։',
        ru: 'Важное правило армянского языка:\n\n• Օ / Ո — в начале слова звук «о» пишется как «օ», кроме слов «ով» (кто) и «ովքեր» (кто во мн. ч.).\n• В сложных словах начальная «օ» корня сохраняется (կեսօր, անօգուտ, միջօրե).\n• Բութ (՝) ставится при пропущенном сказуемом и некоторых обособлениях.',
        en: 'Key Armenian spelling rule:\n\n• Օ / Ո — an initial “o” sound is spelled with «օ», except in «ով» (who) and «ովքեր».\n• In compound words, the root’s initial «օ» is kept (կեսօր, անօգուտ, միջօրե).\n• The punctuation mark բութ (՝) marks omitted verbs and appositives.',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // English
  if (q.includes('անգլերեն') || q.includes('english') || q.includes('present') || q.includes('английск')) {
    return {
      isDemo: true,
      content: pick(language, {
        hy: 'Present Simple vs Present Continuous․\n\n• Present Simple — կրկնվող սովորություններ․ «I study every day.»\n• Present Continuous — հենց հիմա կատարվող գործողություն․ «I am studying right now.»\n\nՀուշում․ he/she/it դեպքում Present Simple-ում մի մոռացիր -s վերջավորությունը։',
        ru: 'Present Simple и Present Continuous:\n\n• Present Simple — регулярные действия и привычки: «I study every day.»\n• Present Continuous — действие прямо сейчас: «I am studying right now.»\n\nПодсказка: в Present Simple для he/she/it добавляй окончание -s.',
        en: 'Present Simple vs Present Continuous:\n\n• Present Simple — habits and routines: “I study every day.”\n• Present Continuous — actions happening right now: “I am studying right now.”\n\nTip: remember the -s ending for he/she/it in Present Simple.',
      }),
      suggestedFollowUps: defaultFollowUps.slice(0, 2),
    };
  }

  // Default contextual reply strictly in selected language
  return {
    isDemo: true,
    content: pick(language, {
      hy: `Շատ լավ հարց է՝ «${query.trim()}» թեմայով։\n\nՏեղային դեմո ռեժիմում ես կարող եմ բացատրել մաթեմատիկայի, ֆիզիկայի, քիմիայի, կենսաբանության, աշխարհագրության, հայոց լեզվի, հայոց պատմության, անգլերենի և ծրագրավորման թեմաները։\n\nԸնտրիր առաջարկվող հարցերից մեկը կամ գրիր առարկայի անունը։`,
      ru: `Отличный вопрос о «${query.trim()}»!\n\nВ локальном демо-режиме я разбираю математику, физику, химию, биологию, географию, историю Армении, армянский и английский языки, а также программирование.\n\nВыберите одну из подсказок ниже или назовите конкретную тему!`,
      en: `Great question about "${query.trim()}"!\n\nIn local demo mode, I cover Math, Physics, Chemistry, Biology, Geography, Armenian History, Armenian Language, English, and Programming.\n\nTap one of the suggested prompts below or ask about a specific concept!`,
    }),
    suggestedFollowUps: defaultFollowUps,
  };
}
