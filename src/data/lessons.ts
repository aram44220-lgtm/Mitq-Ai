import type { Lesson, LocalizedText } from '../types/app';

const L = (hy: string, ru: string, en: string): LocalizedText => ({ hy, ru, en });

export const LESSONS: Lesson[] = [
  // MATHEMATICS (2 lessons)
  {
    id: 'math-1',
    subjectId: 'math',
    chapter: L('Երկրաչափություն', 'Геометрия', 'Geometry'),
    order: 1,
    title: L('Պյութագորասի թեորեմը', 'Теорема Пифагора', 'Pythagorean Theorem'),
    durationMinutes: 15,
    explanation: [
      L(
        'Ուղղանկյուն եռանկյան մեջ ուղիղ անկյան դիմացի կողմը կոչվում է ներքնաձիգ (c), իսկ մյուս երկու կողմերը՝ էջեր (a և b)։',
        'В прямоугольном треугольнике сторона напротив прямого угла называется гипотенузой (c), а две другие стороны — катетами (a и b).',
        'In a right triangle, the side opposite the right angle is the hypotenuse (c), and the two adjacent sides are the legs (a and b).'
      ),
      L(
        'Ներքնաձիգի քառակուսին հավասար է էջերի քառակուսիների գումարին։ Սա օգնում է գտնել անհայտ կողմը, տարածությունն ու անկյունագիծը։',
        'Квадрат гипотенузы равен сумме квадратов катетов. Это позволяет находить расстояния, высоты и диагонали.',
        'The square of the hypotenuse equals the sum of the squares of the legs, letting you compute distances, heights, and diagonals.'
      ),
    ],
    formulas: ['a² + b² = c²', 'c = √(a² + b²)', 'a = √(c² − b²)'],
    keyConcepts: [
      L('Կիրառվում է միայն ուղղանկյուն եռանկյունների համար', 'Работает только для прямоугольных треугольников', 'Applies strictly to right triangles'),
      L('Հաճախակի եռյակներ՝ (3, 4, 5), (5, 12, 13), (8, 15, 17)', 'Пифагоровы тройки: (3, 4, 5), (5, 12, 13), (8, 15, 17)', 'Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17)'),
      L('Հակադարձ թեորեմը ստուգում է՝ արդյոք անկյունը 90° է', 'Обратная теорема проверяет, прямой ли угол', 'The converse verifies whether an angle is 90°'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Ներքնաձիգի հաշվարկ', 'Пример 1. Нахождение гипотенузы', 'Example 1. Finding the hypotenuse'),
        problem: L('Էջերն են 6 սմ և 8 սմ։ Գտեք ներքնաձիգը։', 'Катеты равны 6 см и 8 см. Найдите гипотенузу.', 'Legs are 6 cm and 8 cm. Find the hypotenuse.'),
        solution: L('c² = 36 + 64 = 100 ⇒ c = 10 սմ։', 'c² = 36 + 64 = 100 ⇒ c = 10 см.', 'c² = 36 + 64 = 100 ⇒ c = 10 cm.'),
      },
    ],
    summary: L(
      'Հիշեք՝ ներքնաձիգը միշտ ամենաերկար կողմն է և գտնվում է 90° անկյան դիմաց։',
      'Помните: гипотенуза всегда самая длинная сторона и лежит напротив угла 90°.',
      'Remember: the hypotenuse is always the longest side and sits opposite the 90° angle.'
    ),
  },
  {
    id: 'math-2',
    subjectId: 'math',
    chapter: L('Հանրահաշիվ', 'Алгебра', 'Algebra'),
    order: 2,
    title: L('Քառակուսային հավասարումներ', 'Квадратные уравнения', 'Quadratic Equations'),
    durationMinutes: 18,
    explanation: [
      L(
        'Քառակուսային հավասարումն ունի ax² + bx + c = 0 տեսքը, որտեղ a ≠ 0։',
        'Квадратное уравнение имеет вид ax² + bx + c = 0, где a ≠ 0.',
        'A quadratic equation has the standard form ax² + bx + c = 0 with a ≠ 0.'
      ),
      L(
        'Արմատների քանակը որոշվում է տարբերակիչով՝ D = b² − 4ac։ Եթե D > 0՝ երկու արմատ, D = 0՝ մեկ արմատ, D < 0՝ իրական արմատ չկա։',
        'Число корней определяет дискриминант D = b² − 4ac: при D > 0 — два корня, D = 0 — один, D < 0 — действительных корней нет.',
        'The discriminant D = b² − 4ac tells you the number of real roots: 2 if D > 0, 1 if D = 0, and none if D < 0.'
      ),
    ],
    formulas: ['ax² + bx + c = 0', 'D = b² − 4ac', 'x₁,₂ = (−b ± √D) / (2a)'],
    keyConcepts: [
      L('Վիետի թեորեմ․ x₁ + x₂ = −b/a, x₁·x₂ = c/a', 'Теорема Виета: x₁ + x₂ = −b/a, x₁·x₂ = c/a', 'Vieta’s formulas: x₁ + x₂ = −b/a, x₁·x₂ = c/a'),
      L('Գրաֆիկը պարաբոլ է', 'График квадратичной функции — парабола', 'The graph of a quadratic is a parabola'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Լուծել x² − 5x + 6 = 0', 'Пример 1. Решить x² − 5x + 6 = 0', 'Example 1. Solve x² − 5x + 6 = 0'),
        problem: L('Հաշվեք D-ն և արմատները։', 'Найдите дискриминант и корни.', 'Compute D and find both roots.'),
        solution: L('D = 25 − 24 = 1 ⇒ x₁ = 2, x₂ = 3։', 'D = 25 − 24 = 1 ⇒ x₁ = 2, x₂ = 3.', 'D = 25 − 24 = 1 ⇒ x₁ = 2, x₂ = 3.'),
      },
    ],
    summary: L(
      'Ամեն քառակուսային հավասարում սկսեք D-ի հաշվարկից կամ Վիետի թեորեմից։',
      'Начинайте с вычисления дискриминанта или быстрой проверки по теореме Виета.',
      'Start every quadratic by checking the discriminant or factoring with Vieta’s formulas.'
    ),
  },

  // ARMENIAN LANGUAGE (2 lessons)
  {
    id: 'arm-1',
    subjectId: 'armenian_lang',
    chapter: L('Ուղղագրություն', 'Орфография', 'Spelling'),
    order: 1,
    title: L('Օ-ի և Ո-ի ուղղագրությունը', 'Правописание օ и ո', 'Spelling Rules for օ and ո'),
    durationMinutes: 12,
    explanation: [
      L(
        'Բառասկզբում լսվող [օ] հնչյունը գրվում է «օ», բացառությամբ «ով» և «ովքեր» բառերի։',
        'В начале слова звук [о] пишется как «օ», за исключением слов «ով» (кто) и «ովքեր».',
        'At the beginning of a word, the “o” sound is spelled «օ», except in «ով» (who) and «ովքեր».'
      ),
      L(
        'Բարդ բառերում արմատի սկզբնատառ «օ»-ն պահպանվում է՝ կեսօր, անօգուտ, միջօրե։',
        'В сложных словах начальная буква «օ» корня сохраняется: կեսօր, անօգուտ, միջօրե.',
        'In compound words, the root’s initial «օ» stays intact: կեսօր, անօգուտ, միջօրե.'
      ),
    ],
    keyConcepts: [
      L('Բառասկզբում [վո] հնչյունը գրվում է «ո» (որս, ոսկի)', 'В начале слова звук [во] пишется как «ո» (որս, ոսկի)', 'Initial “vo” sound is written «ո» (որս, ոսկի)'),
      L('Բացառություններ՝ ով, ովքեր', 'Исключения: ով, ովքեր', 'Exceptions: ով, ովքեր'),
    ],
    examples: [
      {
        title: L('Բարդ բառեր', 'Сложные слова', 'Compound words'),
        problem: L('Ինչպե՞ս գրել՝ ան(օ/ո)գուտ, կես(օ/ո)ր', 'Как написать: ան(օ/ո)գուտ, կես(օ/ո)ր?', 'Choose օ or ո: ան(օ/ո)գուտ, կես(օ/ո)ր'),
        solution: L('անօգուտ, կեսօր (արմատի սկզբնատառը «օ» է)։', 'անօգուտ, կեսօր (сохраняется «օ» корня).', 'անօգուտ, կեսօր (the root begins with օ).'),
      },
    ],
    summary: L(
      'Միշտ գտեք բառի արմատները, որպեսզի չսխալվեք օ-ի և ո-ի միջև։',
      'Всегда выделяйте корень слова, чтобы безошибочно выбирать «օ» или «ո».',
      'Always identify the root morpheme to choose correctly between օ and ո.'
    ),
  },
  {
    id: 'arm-2',
    subjectId: 'armenian_lang',
    chapter: L('Կետադրություն', 'Пунктуация', 'Punctuation'),
    order: 2,
    title: L('Բութ, շեշտ և պարույկ', 'Буд, шешт и паруйк', 'Armenian Punctuation Marks'),
    durationMinutes: 14,
    explanation: [
      L(
        'Հայերենն ունի յուրահատուկ կետադրական նշաններ, որոնք դրվում են հենց բառի վրա կամ կողքին։',
        'Армянский язык имеет уникальные знаки препинания, которые часто ставятся прямо над гласной.',
        'Armenian uses distinctive inline punctuation marks placed directly above the stressed vowel.'
      ),
      L(
        'Պարույկը (՞) հարցական նշան է, շեշտը (՛)՝ հրամայական/կոչական, իսկ բութը (՝) ցույց է տալիս դադար կամ զեղչված բառ։',
        'Պարույկ (՞) — вопросительный знак, շեշտ (՛) — интонационное ударение, բութ (՝) — пауза или пропуск сказуемого.',
        'Պարույկ (՞) marks questions, շեշտ (՛) marks imperatives/vocatives, and բութ (՝) indicates pauses or omitted verbs.'
      ),
    ],
    keyConcepts: [
      L('Վերջակետ (։) — նախադասության ավարտ', 'Վերջակետ (։) — точка в конце предложения', 'Վերջակետ (։) — Armenian period'),
      L('Բութ (՝) — դադար և բացահայտիչ', 'Բութ (՝) — обособление и тире', 'Բութ (՝) — separation/pause mark'),
    ],
    examples: [
      {
        title: L('Հարցական նախադասություն', 'Вопросительное предложение', 'Question mark placement'),
        problem: L('Որտե՞ղ է դրվում պարույկը «Ե՞րբ ես գալիս» նախադասության մեջ։', 'Где ставится «՞» в фразе «Ե՞րբ ես գալիս»?', 'Where does «՞» go in “Ե՞րբ ես գալիս”?'),
        solution: L('Հենց հարցական բառի շեշտված ձայնավորի վրա՝ «Ե՞րբ»։', 'Над ударной гласной вопросительного слова: «Ե՞րբ».', 'Directly above the stressed vowel of the question word: «Ե՞րբ».'),
      },
    ],
    summary: L(
      'Հայերենի կետադրությունն արտահայտում է խոսքի կենդանի հնչերանգը։',
      'Армянская пунктуация точно передаёт интонацию живой речи.',
      'Armenian punctuation encodes the exact intonation of spoken language.'
    ),
  },

  // ARMENIAN HISTORY (2 lessons)
  {
    id: 'hist-1',
    subjectId: 'armenian_history',
    chapter: L('Հին դարեր', 'Древность', 'Ancient Era'),
    order: 1,
    title: L('Տիգրան II Մեծ և Մեծ Հայք', 'Тигран II Великий и Великая Армения', 'Tigranes the Great & Greater Armenia'),
    durationMinutes: 16,
    explanation: [
      L(
        'Տիգրան II Մեծը (մ.թ.ա. 95–55 թթ․) Մեծ Հայքը դարձրեց տարածաշրջանի հզորագույն կայսրությունը։',
        'Тигран II Великий (95–55 гг. до н. э.) превратил Великую Армению в могущественную державу от моря до моря.',
        'Tigranes II the Great (95–55 BC) expanded Greater Armenia into a major power stretching between seas.'
      ),
      L(
        'Նա հիմնադրեց Տիգրանակերտ մայրաքաղաքը, զարգացրեց առևտուրը, արհեստները և հելլենիստական մշակույթը։',
        'Он основал столицу Тигранакерт и активно развивал торговлю, ремёсла и культуру.',
        'He founded the capital Tigranocerta, boosting regional trade, crafts, and Hellenistic culture.'
      ),
    ],
    keyConcepts: [
      L('Գահակալություն՝ մ.թ.ա. 95–55 թթ․', 'Годы правления: 95–55 до н. э.', 'Reign: 95–55 BC'),
      L('Մայրաքաղաք՝ Տիգրանակերտ', 'Столица: Тигранакерт', 'Capital: Tigranocerta'),
    ],
    examples: [
      {
        title: L('Պատմական փաստ', 'Исторический факт', 'Historical takeaway'),
        problem: L('Ո՞ր արքայատոհմին էր պատկանում Տիգրան Մեծը։', 'К какой династии принадлежал Тигран Великий?', 'Which dynasty did Tigranes belong to?'),
        solution: L('Արտաշեսյանների արքայատոհմին։', 'К династии Арташесидов.', 'The Artaxiad Dynasty.'),
      },
    ],
    summary: L(
      'Տիգրան Մեծի ժամանակաշրջանը հայոց պետականության ոսկե էջերից է։',
      'Эпоха Тиграна Великого стала вершиной могущества античной Армении.',
      'The reign of Tigranes the Great represents a golden age of ancient Armenian statehood.'
    ),
  },
  {
    id: 'hist-2',
    subjectId: 'armenian_history',
    chapter: L('Միջնադար', 'Средневековье', 'Medieval Era'),
    order: 2,
    title: L('Մեսրոպ Մաշտոց և գրերի գյուտը (405 թ․)', 'Месроп Маштоц и алфавит (405 г.)', 'Mesrop Mashtots & the Alphabet (405 AD)'),
    durationMinutes: 15,
    explanation: [
      L(
        '405 թ․ Մեսրոպ Մաշտոցը ստեղծեց հայոց 36 տառերից բաղկացած այբուբենը՝ Վռամշապուհ արքայի և Սահակ Պարթևի աջակցությամբ։',
        'В 405 году Месроп Маштоц создал армянский алфавит из 36 букв при поддержке царя Врамшапуха и католикоса Саака Партева.',
        'In 405 AD, Mesrop Mashtots invented the 36-letter Armenian alphabet with support from King Vramshapuh and Catholicos Sahak.'
      ),
      L(
        'Սկսվեց «Ոսկե դարը»․ հայերեն թարգմանվեցին գրքեր, բացվեցին դպրոցներ, զարգացավ պատմագրությունը։',
        'Начался «Золотой век» армянской литературы: открывались школы, переводились книги, писалась национальная история.',
        'This sparked the Golden Age of Armenian scholarship, translations, schools, and historiography.'
      ),
    ],
    keyConcepts: [
      L('Սկզբնական քանակ՝ 36 տառ (այսօր՝ 39)', 'Изначально 36 букв (сегодня 39)', 'Initially 36 letters (39 today)'),
      L('Առաջին թարգմանված նախադասությունը՝ «Ճանաչել զիմաստութիւն...»', 'Первая фраза: «Познать мудрость и наставление...»', 'First line: “To know wisdom and instruction…”'),
    ],
    examples: [
      {
        title: L('Ժամանակագրություն', 'Хронология', 'Timeline check'),
        problem: L('Ե՞րբ ստեղծվեց հայոց այբուբենը։', 'В каком году создан армянский алфавит?', 'When was the Armenian alphabet created?'),
        solution: L('405 թ․ (301 թ․ քրիստոնեության ընդունումից ~104 տարի անց)։', 'В 405 году (спустя 104 года после принятия христианства).', 'In 405 AD (104 years after 301 AD).'),
      },
    ],
    summary: L(
      'Հայոց գիրը պահպանեց ազգային ինքնությունն ու մշակույթը դարերի ընթացքում։',
      'Алфавит стал главным культурным щитом и основой армянского образования.',
      'The alphabet safeguarded Armenian identity and scholarship for over sixteen centuries.'
    ),
  },

  // PHYSICS (2 lessons)
  {
    id: 'phys-1',
    subjectId: 'physics',
    chapter: L('Մեխանիկա', 'Механика', 'Mechanics'),
    order: 1,
    title: L('Նյուտոնի շարժման օրենքները', 'Законы движения Ньютона', 'Newton’s Laws of Motion'),
    durationMinutes: 16,
    explanation: [
      L(
        'Իսահակ Նյուտոնի երեք օրենքները նկարագրում են մարմինների շարժման և ուժերի փոխազդեցության հիմքը։',
        'Три закона Исаака Ньютона лежат в основе классической механики и описывают связь силы и движения.',
        'Isaac Newton’s three laws form the foundation of classical mechanics, connecting force and motion.'
      ),
      L(
        'Երկրորդ օրենքը (F = m·a) ցույց է տալիս, որ արագացումն ուղիղ համեմատական է ուժին և հակադարձ՝ զանգվածին։',
        'Второй закон (F = m·a): ускорение прямо пропорционально силе и обратно пропорционально массе.',
        'The second law (F = m·a) states acceleration is proportional to net force and inversely proportional to mass.'
      ),
    ],
    formulas: ['F = m · a', 'F₁₂ = −F₂₁', 'a = (v − v₀) / t'],
    keyConcepts: [
      L('1-ին օրենք՝ իներցիա', '1-й закон: инерция', '1st law: inertia'),
      L('2-րդ օրենք՝ դինամիկա (F = ma)', '2-й закон: F = ma', '2nd law: F = ma'),
      L('3-րդ օրենք՝ ազդում և հակազդում', '3-й закон: действие и противодействие', '3rd law: action and reaction'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Ուժի հաշվարկ', 'Пример 1. Расчёт силы', 'Example 1. Finding force'),
        problem: L('4 կգ մարմինը շարժվում է 3 մ/վ² արագացմամբ։ Գտեք ուժը։', 'Тело массой 4 кг движется с ускорением 3 м/с². Найдите силу.', 'A 4 kg object accelerates at 3 m/s². Find the net force.'),
        solution: L('F = 4 × 3 = 12 Ն։', 'F = 4 × 3 = 12 Н.', 'F = 4 × 3 = 12 N.'),
      },
    ],
    summary: L(
      'Միշտ ստուգեք SI միավորները՝ զանգվածը կգ, արագացումը մ/վ², ուժը՝ Ն։',
      'Всегда переводите величины в СИ: масса в кг, ускорение в м/с², сила в Н.',
      'Always convert to SI units: kg for mass, m/s² for acceleration, and newtons for force.'
    ),
  },
  {
    id: 'phys-2',
    subjectId: 'physics',
    chapter: L('Էլեկտրականություն', 'Электричество', 'Electricity'),
    order: 2,
    title: L('Օհմի օրենքը և շղթաներ', 'Закон Ома и электрические цепи', 'Ohm’s Law & Simple Circuits'),
    durationMinutes: 14,
    explanation: [
      L(
        'Հոսանքի ուժը (I) շղթայի տեղամասում ուղիղ համեմատական է լարմանը (U) և հակադարձ համեմատական՝ դիմադրությանը (R)։',
        'Сила тока (I) на участке цепи прямо пропорциональна напряжению (U) и обратно пропорциональна сопротивлению (R).',
        'Electric current (I) through a conductor is directly proportional to voltage (U) and inversely proportional to resistance (R).'
      ),
    ],
    formulas: ['I = U / R', 'U = I · R', 'P = U · I', 'R_series = R₁ + R₂'],
    keyConcepts: [
      L('Լարում՝ Վոլտ (V), Հոսանք՝ Ամպեր (A), Դիմադրություն՝ Օհմ (Ω)', 'Напряжение — В, ток — А, сопротивление — Ом', 'Voltage: Volts (V), Current: Amps (A), Resistance: Ohms (Ω)'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Հոսանքի ուժ', 'Пример 1. Расчёт тока', 'Example 1. Calculating current'),
        problem: L('U = 12 V, R = 4 Ω։ Գտեք I-ն։', 'Дано: U = 12 В, R = 4 Ом. Найдите силу тока.', 'Given U = 12 V and R = 4 Ω, find current I.'),
        solution: L('I = 12 / 4 = 3 A։', 'I = 12 / 4 = 3 А.', 'I = 12 / 4 = 3 A.'),
      },
    ],
    summary: L(
      'Հաջորդական միացման ժամանակ դիմադրությունները գումարվում են։',
      'При последовательном соединении сопротивления складываются.',
      'In a series circuit, resistances add directly together.'
    ),
  },

  // CHEMISTRY (2 rich lessons!)
  {
    id: 'chem-1',
    subjectId: 'chemistry',
    chapter: L('Անօրգանական քիմիա', 'Неорганическая химия', 'Inorganic Chemistry'),
    order: 1,
    title: L('Ատոմի կառուցվածքը և պարբերական օրենքը', 'Строение атома и таблица Менделеева', 'Atomic Structure & Periodic Law'),
    durationMinutes: 17,
    explanation: [
      L(
        'Ատոմը բաղկացած է դրական լիցքավորված միջուկից (պրոտոններ p⁺ և չեզոք նեյտրոններ n⁰) և նրա շուրջ շարժվող էլեկտրոններից (e⁻)։',
        'Атом состоит из положительно заряженного ядра (протоны p⁺ и нейтроны n⁰) и электронной оболочки (e⁻).',
        'An atom contains a dense nucleus of protons (p⁺) and neutrons (n⁰), surrounded by orbiting electrons (e⁻).'
      ),
      L(
        'Քիմիական տարրի կարգաթիվը (Z) ցույց է տալիս պրոտոնների քանակը։ Արտաքին շերտի էլեկտրոնները որոշում են տարրի վալենտականությունն ու ռեակցիունակությունը։',
        'Порядковый номер элемента (Z) равен числу протонов. Внешние (валентные) электроны определяют химическую активность и вид связи.',
        'The atomic number (Z) equals the proton count. Valence electrons in the outer shell determine bonding and reactivity.'
      ),
    ],
    formulas: ['A = Z + N', 'Z = protons = electrons (neutral atom)', 'e⁻ shell max = 2n²'],
    keyConcepts: [
      L('Իզոտոպներ․ նույն Z, տարբեր N (օրինակ՝ ¹²C և ¹⁴C)', 'Изотопы: одинаковое Z, разное N (пример: ¹²C и ¹⁴C)', 'Isotopes share Z but differ in neutron count N (e.g. ¹²C, ¹⁴C)'),
      L('Պարբերությունը ցույց է տալիս էներգետիկ շերտերի թիվը', 'Номер периода равен числу электронных слоёв', 'Period number equals the number of electron shells'),
      L('Խումբը (A) ցույց է տալիս արտաքին էլեկտրոնների թիվը', 'Номер группы (A) — число валентных электронов', 'Main group number indicates valence electrons'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Նատրիում (Na)', 'Пример 1. Натрий (Na)', 'Example 1. Sodium (Na)'),
        problem: L('Na ունի Z = 11, A = 23։ Քանի՞ պրոտոն, էլեկտրոն և նեյտրոն ունի։', 'У Na Z = 11 и A = 23. Найдите число p⁺, e⁻ и n⁰.', 'Sodium has Z = 11 and A = 23. Find p⁺, e⁻, and n⁰.'),
        solution: L('11 պրոտոն, 11 էլեկտրոն, 23 − 11 = 12 նեյտրոն։', '11 протонов, 11 электронов, 23 − 11 = 12 нейтронов.', '11 protons, 11 electrons, and 23 − 11 = 12 neutrons.'),
      },
    ],
    summary: L(
      'Ատոմի էլեկտրոնային կառուցվածքն է բացատրում ողջ պարբերական համակարգը։',
      'Понимание электронных оболочек объясняет свойства всех 118 химических элементов.',
      'Electron shells explain the periodic trends across all 118 elements.'
    ),
  },
  {
    id: 'chem-2',
    subjectId: 'chemistry',
    chapter: L('Լուծույթներ և ռեակցիաներ', 'Растворы и реакции', 'Solutions & Reactions'),
    order: 2,
    title: L('Թթուներ, հիմքեր, աղեր և pH սանդղակ', 'Кислоты, основания, соли и pH', 'Acids, Bases, Salts & pH'),
    durationMinutes: 16,
    explanation: [
      L(
        'Թթուները ջրում անջատում են H⁺ իոններ (pH < 7), հիմքերը՝ OH⁻ իոններ (pH > 7), իսկ մաքուր ջուրը չեզոք է (pH = 7)։',
        'Кислоты в растворе дают ионы H⁺ (pH < 7), щёлочи — OH⁻ (pH > 7), а чистая вода нейтральна (pH = 7).',
        'Acids release H⁺ ions in water (pH < 7), bases release OH⁻ ions (pH > 7), and pure water is neutral (pH = 7).'
      ),
      L(
        'Թթվի և հիմքի փոխազդեցությունը կոչվում է չեզոքացման ռեակցիա՝ ստացվում է աղ և ջուր։',
        'Реакция между кислотой и основанием называется нейтрализацией: образуются соль и вода.',
        'Mixing an acid and a base produces a neutralization reaction yielding salt and water.'
      ),
    ],
    formulas: ['HCl + NaOH → NaCl + H₂O', 'pH = −log₁₀[H⁺]', 'n = m / M'],
    keyConcepts: [
      L('Լակմուս․ թթվում՝ կարմիր, հիմքում՝ կապույտ', 'Лакмус: в кислоте красный, в щёлочи синий', 'Litmus turns red in acid, blue in base'),
      L('Ուժեղ թթուներ՝ HCl, H₂SO₄, HNO₃', 'Сильные кислоты: HCl, H₂SO₄, HNO₃', 'Strong acids: HCl, H₂SO₄, HNO₃'),
    ],
    examples: [
      {
        title: L('Օրինակ 1․ Մոլի քանակ', 'Пример 1. Количество вещества', 'Example 1. Moles calculation'),
        problem: L('Քանի՞ մոլ է 36 գ ջուրը (M(H₂O) = 18 գ/մոլ)։', 'Сколько молей в 36 г воды (M = 18 г/моль)?', 'How many moles are in 36 g of water (M = 18 g/mol)?'),
        solution: L('n = 36 / 18 = 2 մոլ։', 'n = 36 / 18 = 2 моль.', 'n = 36 / 18 = 2 mol.'),
      },
    ],
    summary: L(
      'Չեզոքացումը միշտ տալիս է աղ + ջուր, իսկ մոլերը հաշվում ենք n = m / M բանաձևով։',
      'Нейтрализация всегда даёт соль и воду; количество вещества считается по n = m / M.',
      'Neutralization yields salt + water, and stoichiometry begins with n = m / M.'
    ),
  },

  // BIOLOGY (2 rich lessons!)
  {
    id: 'bio-1',
    subjectId: 'biology',
    chapter: L('Բջջաբանություն', 'Цитология', 'Cell Biology'),
    order: 1,
    title: L('Բջջի կառուցվածքը և ֆոտոսինթեզը', 'Строение клетки и фотосинтез', 'Cell Structure & Photosynthesis'),
    durationMinutes: 16,
    explanation: [
      L(
        'Բջիջը բոլոր կենդանի օրգանիզմների կառուցվածքային և գործառույթային միավորն է։ Կորիզը պահպանում է ԴՆԹ-ն, իսկ միտոքոնդրիան արտադրում է ԱՏՖ էներգիա։',
        'Клетка — основа всей жизни. Ядро хранит генетический код (ДНК), рибосомы собирают белки, а митохондрии синтезируют энергию АТФ.',
        'The cell is the basic unit of life: the nucleus stores DNA, ribosomes build proteins, and mitochondria generate ATP.'
      ),
      L(
        'Բույսերի քլորոպլաստներում արևի լույսի էներգիայով ջուրն ու ածխաթթու գազը վերածվում են գլյուկոզի և թթվածնի։',
        'В хлоропластах растений свет превращает воду и CO₂ в глюкозу и необходимый всем живым существам кислород.',
        'Inside plant chloroplasts, sunlight converts water and CO₂ into glucose and breathable oxygen.'
      ),
    ],
    formulas: ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'],
    keyConcepts: [
      L('Միտոքոնդրիա — բջջի էներգետիկ կայան', 'Митохондрия — энергетическая станция', 'Mitochondria — ATP powerhouses'),
      L('Քլորոֆիլ — կանաչ պիգմենտ, որը կլանում է լույսը', 'Хлорофилл — зелёный пигмент фотосинтеза', 'Chlorophyll — light-absorbing green pigment'),
    ],
    examples: [
      {
        title: L('Համեմատություն', 'Сравнение', 'Comparison'),
        problem: L('Ո՞ր օրգանոիդներն են հանդիպում միայն բուսական բջջում։', 'Какие структуры есть только у растений?', 'Which structures exist only in plant cells?'),
        solution: L('Քլորոպլաստները, բջջապատը (ցելյուլոզա) և խոշոր վակուոլը։', 'Хлоропласты, клеточная стенка и крупная вакуоль.', 'Chloroplasts, cellulose cell wall, and large central vacuole.'),
      },
    ],
    summary: L(
      'Ֆոտոսինթեզը պահպանում է Երկրի թթվածնի մակարդակը և ստեղծում սննդային շղթայի հիմքը։',
      'Фотосинтез поддерживает кислородную атмосферу и кормит все экосистемы Земли.',
      'Photosynthesis sustains Earth’s oxygen and powers global food webs.'
    ),
  },
  {
    id: 'bio-2',
    subjectId: 'biology',
    chapter: L('Գենետիկա', 'Генетика', 'Genetics'),
    order: 2,
    title: L('ԴՆԹ, ՌՆԹ և ժառանգականություն', 'ДНК, РНК и наследственность', 'DNA, RNA & Inheritance'),
    durationMinutes: 17,
    explanation: [
      L(
        'ԴՆԹ-ն կրկնակի պարույր է, որի մեջ ժառանգական տեղեկատվությունը գրված է չորս ազոտային հիմքերով՝ A, T, G, C։',
        'ДНК — двойная спираль, в которой генетический код записан четырьмя основаниями: A, T, G, C.',
        'DNA is a double helix encoding genetic instructions using four bases: A, T, G, and C.'
      ),
      L(
        'Կոմպլեմենտարության կանոնով A-ն միշտ միանում է T-ին (ՌՆԹ-ում՝ U-ին), իսկ G-ն՝ C-ին։',
        'По правилу комплементарности A всегда соединяется с T (в РНК — с U), а G — с C.',
        'By base pairing, A pairs with T (U in RNA) and G pairs with C.'
      ),
    ],
    formulas: ['DNA: A ↔ T,  G ↔ C', 'RNA: A ↔ U,  G ↔ C'],
    keyConcepts: [
      L('Գենը ԴՆԹ-ի հատված է, որը կոդավորում է մեկ սպիտակուց', 'Ген — участок ДНК, кодирующий один белок', 'A gene is a DNA segment coding for a protein'),
      L('Մարդն ունի 46 քրոմոսոմ (23 զույգ)', 'У человека 46 хромосом (23 пары)', 'Humans have 46 chromosomes (23 pairs)'),
    ],
    examples: [
      {
        title: L('Օրինակ․ Կոմպլեմենտար շղթա', 'Пример: комплементарная цепь', 'Example: complementary strand'),
        problem: L('Եթե ԴՆԹ-ի մեկ շղթան է ATGCGA, ո՞րն է երկրորդը։', 'Если одна цепь ДНК — ATGCGA, какая вторая?', 'If one DNA strand is ATGCGA, what is its pair?'),
        solution: L('TACGCT։', 'TACGCT.', 'TACGCT.'),
      },
    ],
    summary: L(
      'Ամեն օրգանիզմի հատկանիշները կախված են ԴՆԹ → ՌՆԹ → Սպիտակուց շղթայից։',
      'Все признаки организма реализуются по схеме ДНК → РНК → Белок.',
      'Traits are expressed through the central dogma: DNA → RNA → Protein.'
    ),
  },

  // GEOGRAPHY (2 rich lessons!)
  {
    id: 'geo-1',
    subjectId: 'geography',
    chapter: L('Հայաստանի աշխարհագրություն', 'География Армении', 'Geography of Armenia'),
    order: 1,
    title: L('Լեռներ, լճեր և գետեր․ Հայաստան', 'Горы, озёра и реки Армении', 'Mountains, Lakes & Rivers of Armenia'),
    durationMinutes: 15,
    explanation: [
      L(
        'Հայաստանը լեռնային երկիր է՝ միջին բարձրությունը ծովի մակարդակից մոտ 1800 մ է։ Ամենաբարձր գագաթը հանգած հրաբուխ Արագածն է (4090 մ)։',
        'Армения — высокогорная страна со средней высотой около 1800 м над уровнем моря. Высшая точка — гора Арагац (4090 м).',
        'Armenia is a mountainous country averaging ~1,800 m elevation, crowned by Mount Aragats (4,090 m).'
      ),
      L(
        'Սևանա լիճը տարածաշրջանի խոշորագույն քաղցրահամ լիճն է։ Նրա մեջ թափվում է 28 գետ, իսկ դուրս է հոսում միայն Հրազդանը։',
        'Озеро Севан — крупнейшее высокогорное пресное озеро Кавказа. В него впадает 28 рек, а вытекает лишь Раздан.',
        'Lake Sevan is the Caucasus’s largest freshwater alpine lake; 28 rivers flow in, and only the Hrazdan flows out.'
      ),
    ],
    keyConcepts: [
      L('ՀՀ տարածքը՝ 29,743 կմ²', 'Площадь Армении: 29 743 км²', 'Area: 29,743 km²'),
      L('Հիմնական գետերը՝ Արաքս, Հրազդան, Դեբեդ, Որոտան', 'Главные реки: Аракс, Раздан, Дебед, Воротан', 'Major rivers: Aras, Hrazdan, Debed, Vorotan'),
    ],
    examples: [
      {
        title: L('Հարց ինքնաստուգման', 'Вопрос для проверки', 'Quick check'),
        problem: L('Ո՞ր գետն է անցնում Երևանով։', 'Какая река протекает через Ереван?', 'Which river runs through Yerevan?'),
        solution: L('Հրազդան գետը, որը սկիզբ է առնում Սևանա լճից։', 'Река Раздан, вытекающая из озера Севан.', 'The Hrazdan River, originating at Lake Sevan.'),
      },
    ],
    summary: L(
      'Արագածը, Սևանն ու Հրազդանը Հայաստանի ֆիզիկական աշխարհագրության երեք գլխավոր խորհրդանիշներն են։',
      'Арагац, Севан и Раздан — три главных природных символа географии Армении.',
      'Aragats, Sevan, and Hrazdan define Armenia’s natural geography.'
    ),
  },
  {
    id: 'geo-2',
    subjectId: 'geography',
    chapter: L('Ընդհանուր երկրագիտություն', 'Общая география', 'Physical Geography'),
    order: 2,
    title: L('Երկրի շերտերը և կլիմայական գոտիները', 'Строение Земли и климатические пояса', 'Earth Layers & Climate Zones'),
    durationMinutes: 15,
    explanation: [
      L(
        'Երկիր մոլորակն ունի չորս հիմնական շերտ՝ երկրակեղև, պատյան (մանտիա), արտաքին հեղուկ և ներքին պինդ միջուկ։',
        'Земля состоит из коры, мантии, жидкого внешнего ядра и твёрдого внутреннего ядра.',
        'Earth has four primary layers: crust, mantle, liquid outer core, and solid inner core.'
      ),
      L(
        'Արևի ճառագայթների անկման անկյունը ձևավորում է հասարակածային, արևադարձային, բարեխառն և բևեռային կլիմայական գոտիները։',
        'Угол падения солнечных лучей формирует экваториальный, тропический, умеренный и полярный пояса.',
        'Solar incidence angle shapes equatorial, tropical, temperate, and polar climate belts.'
      ),
    ],
    keyConcepts: [
      L('Սալերի տեկտոնիկա — լեռների և երկրաշարժերի պատճառ', 'Движение литосферных плит вызывает горы и землетрясения', 'Plate tectonics drive mountains and earthquakes'),
      L('Մայրցամաքներ՝ 6 (Եվրասիա, Աֆրիկա, Հս. և Հվ. Ամերիկա, Անտարկտիդա, Ավստրալիա)', '6 материков на Земле', 'Six major continents worldwide'),
    ],
    examples: [
      {
        title: L('Կլիմայի վերլուծություն', 'Анализ климата', 'Climate check'),
        problem: L('Ո՞ր գոտում է գտնվում Հայաստանը։', 'В каком климатическом поясе лежит Армения?', 'Which climate zone contains Armenia?'),
        solution: L('Մերձարևադարձային և բարեխառն անցումային լեռնային գոտում։', 'В субтропическом поясе с горной поясностью.', 'Subtropical latitude strongly shaped by alpine elevation.'),
      },
    ],
    summary: L(
      'Ռելիեֆը, բարձրությունն ու լայնությունը միասին ձևավորում են ցանկացած տարածքի կլիման։',
      'Климат любой страны определяется широтой, высотой и рельефом.',
      'Latitude, elevation, and relief combine to shape regional climate.'
    ),
  },

  // INFORMATICS (2 lessons)
  {
    id: 'inf-1',
    subjectId: 'informatics',
    chapter: L('Թվային համակարգեր', 'Системы счисления', 'Number Systems'),
    order: 1,
    title: L('Երկուական համակարգ և տվյալների չափում', 'Двоичная система и единицы памяти', 'Binary Numbers & Data Units'),
    durationMinutes: 14,
    explanation: [
      L(
        'Համակարգիչներն օգտագործում են երկուական (0 և 1) համակարգը, քանի որ տրանզիստորները հեշտությամբ պահում են երկու վիճակ՝ անջատված/միացված։',
        'Компьютеры хранят всё в двоичном виде (0 и 1), так как транзистор имеет два надёжных состояния: выключен/включён.',
        'Computers store all data in binary (0 and 1) because transistors reliably represent off/on states.'
      ),
    ],
    formulas: ['1 byte = 8 bits', '10₁₀ = 1010₂', '255₁₀ = 11111111₂'],
    keyConcepts: [
      L('1 բայթը կարող է պահել 2⁸ = 256 արժեք', '1 байт кодирует 2⁸ = 256 значений', 'One byte encodes 2⁸ = 256 values'),
      L('Տասնվեցական (hex) համակարգը հարմար է գույների համար (#7566E8)', 'Шестнадцатеричная система (hex) компактно записывает байты и цвета', 'Hexadecimal compactly represents bytes and RGB colors'),
    ],
    examples: [
      {
        title: L('Փոխակերպում', 'Перевод числа', 'Conversion'),
        problem: L('Գրեք 13-ը երկուական համակարգում։', 'Переведите 13 в двоичную систему.', 'Convert 13 to binary.'),
        solution: L('13 = 8 + 4 + 1 ⇒ 1101₂։', '13 = 8 + 4 + 1 ⇒ 1101₂.', '13 = 8 + 4 + 1 ⇒ 1101₂.'),
      },
    ],
    summary: L(
      'Յուրաքանչյուր բիթը կրկնապատկում է հնարավոր վիճակների քանակը։',
      'Каждый дополнительный бит удваивает число возможных состояний.',
      'Each extra bit doubles the number of distinct values you can represent.'
    ),
  },
  {
    id: 'inf-2',
    subjectId: 'informatics',
    chapter: L('Ալգորիթմներ', 'Алгоритмы', 'Algorithms'),
    order: 2,
    title: L('Ալգորիթմի բարդություն (Big-O)', 'Сложность алгоритмов (Big-O)', 'Algorithm Complexity (Big-O)'),
    durationMinutes: 16,
    explanation: [
      L(
        'Big-O նշումը ցույց է տալիս, թե որքան արագ է մեծանում ալգորիթմի քայլերի քանակը մուտքային տվյալների աճի հետ։',
        'Нотация Big-O описывает, как растёт число операций при увеличении объёма данных n.',
        'Big-O notation measures how an algorithm’s runtime grows as the input size n increases.'
      ),
    ],
    keyConcepts: [
      L('O(log n) երկուական որոնումը 1,000,000 տարր գտնում է ~20 քայլում', 'Бинарный поиск O(log n) находит элемент среди миллиона за ~20 шагов', 'Binary search O(log n) finds 1 in a million items in ~20 steps'),
      L('O(n²) ալգորիթմները դանդաղում են մեծ զանգվածներում', 'Алгоритмы O(n²) резко замедляются на больших массивах', 'O(n²) algorithms become slow on large datasets'),
    ],
    examples: [
      {
        title: L('Որոնման ընտրություն', 'Выбор поиска', 'Choosing a search'),
        problem: L('Եթե ցուցակը տեսակավորված է, ո՞ր որոնումն է ավելի արագ։', 'Какой поиск быстрее в отсортированном списке?', 'Which search is faster on a sorted array?'),
        solution: L('Երկուական որոնումը՝ O(log n)։', 'Бинарный поиск — O(log n).', 'Binary search at O(log n).'),
      },
    ],
    summary: L(
      'Ճիշտ տվյալների կառուցվածքն ու ալգորիթմը տալիս են հսկայական արագացում։',
      'Выбор правильного алгоритма часто важнее скорости самого процессора.',
      'Smart algorithms outperform brute-force hardware scaling.'
    ),
  },

  // ARMENIAN LITERATURE (2 lessons)
  {
    id: 'lit-1',
    subjectId: 'armenian_lit',
    chapter: L('XIX դար', 'XIX век', '19th Century'),
    order: 1,
    title: L('Հովհաննես Թումանյան․ քառյակներ և պոեմներ', 'Ованес Туманян: поэмы и четверостишия', 'Hovhannes Tumanyan: Poems & Quatrains'),
    durationMinutes: 14,
    explanation: [
      L(
        'Հովհաննես Թումանյանը «Ամենայն հայոց բանաստեղծն» է։ Նրա ստեղծագործությունները պարզ են, խորիմաստ և ժողովրդական ոգով հարուստ։',
        'Ованес Туманян — величайший поэт Армении, мастер баллад, сказок, поэм («Ануш») и философских четверостиший.',
        'Hovhannes Tumanyan, celebrated as the Poet of All Armenians, fused folk clarity with deep philosophy across ballads, tales, and quatrains.'
      ),
    ],
    keyConcepts: [
      L('«Անուշ» պոեմ, «Թմկաբերդի առումը», «Գիքորը»', '«Ануш», «Взятие Тмкаберда», «Гикор»', '“Anush”, “The Capture of Tmkaberd”, “Gikor”'),
      L('Քառյակներում ամփոփված է կյանքի իմաստությունը', 'Четверостишия отражают философию жизни и природы', 'His quatrains distill profound life wisdom'),
    ],
    examples: [
      {
        title: L('Վերլուծություն', 'Анализ', 'Analysis'),
        problem: L('Ո՞ր ժանրում է գրված «Գիքորը»։', 'В каком жанре написан «Гикор»?', 'What genre is “Gikor”?'),
        solution: L('Պատմվածք՝ նվիրված սոցիալական անարդարությանն ու մանկությանը։', 'Рассказ о детстве и социальной несправедливости.', 'A short story depicting childhood and social hardship.'),
      },
    ],
    summary: L(
      'Թումանյանի խոսքը համամարդկային է և միշտ արդիական։',
      'Творчество Туманяна объединяет национальные корни и общечеловеческие ценности.',
      'Tumanyan’s voice remains timeless, bridging Armenian heritage and universal empathy.'
    ),
  },
  {
    id: 'lit-2',
    subjectId: 'armenian_lit',
    chapter: L('XX դար', 'XX век', '20th Century'),
    order: 2,
    title: L('Եղիշե Չարենց․ հայրենասիրական պոեզիա', 'Егише Чаренц: поэзия XX века', 'Yeghishe Charents: Modern Poetry'),
    durationMinutes: 14,
    explanation: [
      L(
        'Եղիշե Չարենցը նոր շունչ բերեց հայ պոեզիային։ Նրա «Ես իմ անուշ Հայաստանի» բանաստեղծությունը դարձել է հայ ժողովրդի հոգևոր հիմնը։',
        'Егише Чаренц обновил армянскую поэзию XX века. Его стихотворение «Я мою сладкую Армению…» стало духовным гимном народа.',
        'Yeghishe Charents revolutionized 20th-century Armenian verse; “I Love My Sweet Armenia” endures as a cultural anthem.'
      ),
    ],
    keyConcepts: [
      L('Պատկերավոր լեզու և ռիթմիկ բազմազանություն', 'Яркая образность и обновление ритмики', 'Vivid imagery and bold rhythmic innovation'),
    ],
    examples: [
      {
        title: L('Ստեղծագործություն', 'Произведение', 'Notable work'),
        problem: L('Ո՞րն է Չարենցի ամենահայտնի բանաստեղծությունը։', 'Назовите самое известное стихотворение Чаренца.', 'Name Charents’s most iconic poem.'),
        solution: L('«Ես իմ անուշ Հայաստանի» (1920 թ․)։', '«Я мою сладкую Армению…» (1920).', '“I Love My Sweet Armenia” (1920).'),
      },
    ],
    summary: L(
      'Չարենցը հայ գրականության ամենավառ նորարարներից է։',
      'Чаренц соединил глубокую любовь к родине с современной европейской поэтикой.',
      'Charents bridged deep love of homeland with bold modernist poetry.'
    ),
  },

  // ENGLISH (2 lessons)
  {
    id: 'eng-1',
    subjectId: 'english',
    chapter: L('Քերականություն', 'Грамматика', 'Grammar'),
    order: 1,
    title: L('Present Simple և Present Continuous', 'Present Simple и Present Continuous', 'Present Simple vs Continuous'),
    durationMinutes: 14,
    explanation: [
      L(
        'Present Simple-ը նկարագրում է սովորություններ և ընդհանուր փաստեր (I study every day), իսկ Present Continuous-ը՝ հենց հիմա կատարվող գործողություններ (I am studying right now)։',
        'Present Simple описывает привычки и факты (I study every day), а Present Continuous — действие прямо сейчас (I am studying now).',
        'Present Simple describes habits and facts (I study every day), while Present Continuous describes actions happening right now (I am studying now).'
      ),
    ],
    formulas: ['Present Simple: S + V(s/es)', 'Present Continuous: S + am/is/are + V-ing'],
    keyConcepts: [
      L('He / She / It դեպքում ավելացնում ենք -s վերջավորությունը', 'Для he/she/it добавляем окончание -s', 'Add -s/-es for he/she/it in Present Simple'),
      L('Ստուգող բառեր՝ every day, usually vs. now, at the moment', 'Маркеры: every day, usually / now, at the moment', 'Clues: every day, usually vs. now, right now'),
    ],
    examples: [
      {
        title: L('Ընտրել ճիշտ ձևը', 'Выбор формы', 'Choose the right tense'),
        problem: L('Listen! She (plays / is playing) the piano.', 'Listen! She (plays / is playing) the piano.', 'Listen! She (plays / is playing) the piano.'),
        solution: L('is playing («Listen!»-ը ցույց է տալիս հենց հիմա կատարվող գործողություն)։', 'is playing (слово Listen! указывает на текущий момент).', 'is playing (“Listen!” signals right now).'),
      },
    ],
    summary: L(
      'Հարցրեք ինքներդ Ձեզ՝ սա սովորությո՞ւն է, թե՞ հենց հիմա է կատարվում։',
      'Спросите себя: это регулярная привычка или действие прямо в эту секунду?',
      'Ask yourself: is it a repeated habit or happening this very moment?'
    ),
  },
  {
    id: 'eng-2',
    subjectId: 'english',
    chapter: L('Քերականություն', 'Грамматика', 'Grammar'),
    order: 2,
    title: L('Past Simple և Present Perfect', 'Past Simple и Present Perfect', 'Past Simple vs Present Perfect'),
    durationMinutes: 15,
    explanation: [
      L(
        'Past Simple-ն օգտագործվում է անցյալում հստակ ժամանակով ավարտված գործողությունների համար (yesterday, in 2020)։',
        'Past Simple используют для завершённых действий с точным временем в прошлом (yesterday, in 2020).',
        'Use Past Simple for finished actions tied to a specific past time (yesterday, in 2020).'
      ),
      L(
        'Present Perfect-ն ընդգծում է փորձը կամ արդյունքը ներկայի համար (I have finished my homework)։',
        'Present Perfect подчёркивает опыт или результат, важный сейчас (I have finished my homework).',
        'Use Present Perfect for life experience or results relevant right now (I have finished my homework).'
      ),
    ],
    formulas: ['Past Simple: S + V2 / V-ed', 'Present Perfect: S + have/has + V3'],
    keyConcepts: [
      L('Երբ կա yesterday / last year / ago → Past Simple', 'Если есть yesterday / last year → Past Simple', 'Finished time marker → Past Simple'),
      L('Երբ կա already / just / yet / ever → Present Perfect', 'Если есть already / just / yet → Present Perfect', 'already / just / yet / ever → Present Perfect'),
    ],
    examples: [
      {
        title: L('Օրինակ', 'Пример', 'Example'),
        problem: L('I (saw / have seen) this film yesterday.', 'I (saw / have seen) this film yesterday.', 'I (saw / have seen) this film yesterday.'),
        solution: L('saw (կա հստակ անցյալ ժամանակ՝ yesterday)։', 'saw (указано точное время yesterday).', 'saw (specific time marker “yesterday”).'),
      },
    ],
    summary: L(
      'Հստակ անցյալ ժամանակի դեպքում միշտ ընտրեք Past Simple։',
      'Если время события названо точно — используйте Past Simple.',
      'Whenever a finished time is stated, always pick Past Simple.'
    ),
  },
];

export function getLessonsBySubject(subjectId: string): Lesson[] {
  return LESSONS.filter((l) => l.subjectId === subjectId).sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}
