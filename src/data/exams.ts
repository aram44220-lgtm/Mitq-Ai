import type { Exam, LocalizedText, QuizQuestion, SubjectId } from '../types/app';
import { SUBJECT_REFERENCES } from './subjectReference';

const L = (hy: string, ru: string, en: string): LocalizedText => ({ hy, ru, en });

const BASE_EXAMS: Exam[] = [
  {
    id: 'daily-challenge',
    subjectId: 'math',
    isDailyChallenge: true,
    difficulty: 'easy',
    durationMinutes: 5,
    title: L('Օրվա մարտահրավեր', 'Вызов дня', 'Daily Challenge'),
    description: L(
      '5 արագ հարց տարբեր առարկաներից՝ շարքդ պահպանելու համար։',
      '5 быстрых вопросов из разных предметов для сохранения вашей серии.',
      '5 quick questions across core subjects to keep your streak alive.'
    ),
    questions: [
      {
        id: 'dc-1',
        subjectId: 'math',
        question: L('Ուղղանկյուն եռանկյան էջերն են 6 և 8 սմ։ Գտեք ներքնաձիգը։', 'Катеты прямоугольного треугольника 6 и 8 см. Найдите гипотенузу.', 'A right triangle has legs of 6 cm and 8 cm. What is the hypotenuse?'),
        options: ['9', '10', '12', '14'],
        correctIndex: 1,
        explanation: L('c = √(6² + 8²) = √100 = 10։', 'c = √(6² + 8²) = √100 = 10.', 'c = √(6² + 8²) = √100 = 10.'),
      },
      {
        id: 'dc-2',
        subjectId: 'armenian_history',
        question: L('Ո՞ր թվականին Մեսրոպ Մաշտոցը ստեղծեց հայոց այբուբենը։', 'В каком году Месроп Маштоц создал армянский алфавит?', 'In which year did Mesrop Mashtots create the Armenian alphabet?'),
        options: ['301', '405', '451', '491'],
        correctIndex: 1,
        explanation: L('Հայոց գրերը ստեղծվել են 405 թ․։', 'Алфавит был создан в 405 году.', 'The Armenian alphabet was created in 405 AD.'),
      },
      {
        id: 'dc-3',
        subjectId: 'chemistry',
        question: L('Ո՞ր արժեքն է համապատասխանում չեզոք pH միջավայրին։', 'Какое значение pH соответствует нейтральной среде?', 'Which pH value represents a neutral solution?'),
        options: ['0', '5', '7', '14'],
        correctIndex: 2,
        explanation: L('Մաքուր ջրի չեզոք pH-ը հավասար է 7-ի։', 'Нейтральный pH чистой воды равен 7.', 'Pure water is neutral at pH 7.'),
      },
      {
        id: 'dc-4',
        subjectId: 'geography',
        question: L('Ո՞ր գետն է դուրս հոսում Սևանա լճից։', 'Какая река вытекает из озера Севан?', 'Which river flows out of Lake Sevan?'),
        options: [L('Արաքս', 'Аракс', 'Aras'), L('Հրազդան', 'Раздан', 'Hrazdan'), L('Դեբեդ', 'Дебед', 'Debed'), L('Ախուրյան', 'Ахурян', 'Akhuryan')],
        correctIndex: 1,
        explanation: L('Սևանա լճից դուրս հոսող միակ գետը Հրազդանն է։', 'Единственная река, вытекающая из Севана — Раздан.', 'The Hrazdan River is Lake Sevan’s sole outflow.'),
      },
      {
        id: 'dc-5',
        subjectId: 'physics',
        question: L('Նյուտոնի երկրորդ օրենքի բանաձևը՝', 'Формула второго закона Ньютона:', 'Newton’s second law formula is:'),
        options: ['F = m / a', 'F = m · a', 'F = v · t', 'F = p · s'],
        correctIndex: 1,
        explanation: L('Ուժը հավասար է զանգվածի և արագացման արտադրյալին։', 'Сила равна произведению массы на ускорение.', 'Force equals mass multiplied by acceleration.'),
      },
    ],
  },
  {
    id: 'exam-math',
    subjectId: 'math',
    difficulty: 'medium',
    durationMinutes: 10,
    title: L('Մաթեմատիկա · Հանրահաշիվ և Երկրաչափություն', 'Математика · Алгебра и геометрия', 'Math · Algebra & Geometry'),
    description: L('Ստուգեք գիտելիքները հավասարումների և թեորեմների մասին։', 'Проверьте знание квадратных уравнений и теорем.', 'Test your skills with quadratics and triangles.'),
    questions: [
      {
        id: 'em-1',
        subjectId: 'math',
        question: L('Լուծեք x² − 5x + 6 = 0 հավասարումը։', 'Решите уравнение x² − 5x + 6 = 0.', 'Solve x² − 5x + 6 = 0.'),
        options: ['1, 6', '2, 3', '−2, −3', '3, 5'],
        correctIndex: 1,
        explanation: L('2+3=5 և 2·3=6։', 'По теореме Виета: 2+3=5 и 2·3=6.', 'By Vieta: 2+3=5 and 2·3=6.'),
      },
      {
        id: 'em-2',
        subjectId: 'math',
        question: L('sin 30° արժեքը հավասար է՝', 'Чему равен sin 30°?', 'What is sin 30°?'),
        options: ['1/2', '√3/2', '1', '0'],
        correctIndex: 0,
        explanation: L('sin 30° = 0.5 (կես)։', 'Табличное значение sin 30° = 1/2.', 'Standard angle value: sin 30° = 1/2.'),
      },
    ],
  },
  {
    id: 'exam-armenian',
    subjectId: 'armenian_lang',
    difficulty: 'easy',
    durationMinutes: 8,
    title: L('Հայոց լեզու · Ուղղագրություն', 'Армянский язык · Орфография', 'Armenian Language · Spelling'),
    description: L('Օ/Ո կանոններ և հայերենի կետադրություն։', 'Правила правописания օ/ո и пунктуации.', 'Practice օ/ո spelling rules and punctuation.'),
    questions: [
      {
        id: 'ea-1',
        subjectId: 'armenian_lang',
        question: L('Ո՞ր բառն է ճիշտ գրված։', 'Какое слово написано верно?', 'Which word is spelled correctly?'),
        options: ['անոգուտ', 'անօգուտ', 'կեսոր', 'օվքեր'],
        correctIndex: 1,
        explanation: L('Արմատի սկզբնատառ «օ»-ն պահպանվում է՝ անօգուտ։', 'Начальная «օ» корня сохраняется: անօգուտ.', 'Root-initial օ is preserved in անօգուտ.'),
      },
      {
        id: 'ea-2',
        subjectId: 'armenian_lang',
        question: L('Քանի՞ հոլով ունի հայերենը։', 'Сколько падежей в армянском языке?', 'How many noun cases does Armenian have?'),
        options: ['5', '6', '7', '8'],
        correctIndex: 2,
        explanation: L('Ժամանակակից հայերենն ունի 7 հոլով։', 'В современном армянском языке 7 падежей.', 'Modern Armenian has 7 grammatical cases.'),
      },
    ],
  },
  {
    id: 'exam-chemistry',
    subjectId: 'chemistry',
    difficulty: 'medium',
    durationMinutes: 8,
    title: L('Քիմիա · Ատոմներ և լուծույթներ', 'Химия · Атомы и растворы', 'Chemistry · Atoms & Solutions'),
    description: L('Պարբերական աղյուսակ, կապեր, մոլեր և pH սանդղակ։', 'Таблица Менделеева, химические связи, моли и pH.', 'Periodic table, chemical bonds, moles, and pH.'),
    questions: [
      {
        id: 'ec-1',
        subjectId: 'chemistry',
        question: L('Ի՞նչ կապ է NaCl-ում (նատրիումի քլորիդ)։', 'Какой тип связи в молекуле NaCl?', 'What type of bond is in NaCl?'),
        options: [L('Մետաղական', 'Металлическая', 'Metallic'), L('Իոնային', 'Ионная', 'Ionic'), L('Կովալենտային ոչ բևեռային', 'Ковалентная неполярная', 'Nonpolar covalent'), L('Ջրածնային', 'Водородная', 'Hydrogen')],
        correctIndex: 1,
        explanation: L('Մետաղի (Na) և ոչ մետաղի (Cl) միջև առաջանում է իոնային կապ։', 'Между металлом Na и неметаллом Cl образуется ионная связь.', 'A metal (Na) and nonmetal (Cl) form an ionic bond.'),
      },
      {
        id: 'ec-2',
        subjectId: 'chemistry',
        question: L('Քանի՞ մոլ է 36 գ ջուրը (M = 18 գ/մոլ)։', 'Сколько моль в 36 г воды (M = 18 г/моль)?', 'How many moles are in 36 g of H₂O (M = 18 g/mol)?'),
        options: ['1', '2', '3', '18'],
        correctIndex: 1,
        explanation: L('n = m / M = 36 / 18 = 2 մոլ։', 'n = m / M = 36 / 18 = 2 моль.', 'n = m / M = 36 / 18 = 2 mol.'),
      },
    ],
  },
  {
    id: 'exam-biology',
    subjectId: 'biology',
    difficulty: 'easy',
    durationMinutes: 8,
    title: L('Կենսաբանություն · Բջիջ և ԴՆԹ', 'Биология · Клетка и ДНК', 'Biology · Cells & DNA'),
    description: L('Օրգանոիդներ, ֆոտոսինթեզ և կոմպլեմենտարության կանոն։', 'Органеллы, фотосинтез и правило комплементарности.', 'Organelles, photosynthesis, and DNA pairing.'),
    questions: [
      {
        id: 'eb-1',
        subjectId: 'biology',
        question: L('Ո՞ր օրգանոիդն է սինթեզում ԱՏՖ էներգիա։', 'Какая органелла вырабатывает энергию АТФ?', 'Which organelle produces ATP energy?'),
        options: [L('Ռիբոսոմ', 'Рибосома', 'Ribosome'), L('Միտոքոնդրիա', 'Митохондрия', 'Mitochondrion'), L('Լիզոսոմ', 'Лизосома', 'Lysosome'), L('Վակուոլ', 'Вакуоль', 'Vacuole')],
        correctIndex: 1,
        explanation: L('Միտոքոնդրիան բջջի «էներգետիկ կայանն» է։', 'Митохондрии синтезируют основную часть АТФ.', 'Mitochondria are the ATP powerhouses of the cell.'),
      },
      {
        id: 'eb-2',
        subjectId: 'biology',
        question: L('ԴՆԹ-ում A հիմքի հետ միշտ միանում է՝', 'В ДНК напротив основания A всегда стоит:', 'In DNA, base A always pairs with:'),
        options: ['G', 'C', 'T', 'U'],
        correctIndex: 2,
        explanation: L('ԴՆԹ-ի զույգերն են A↔T և G↔C։', 'Правило комплементарности ДНК: A↔T, G↔C.', 'DNA pairing rules are A↔T and G↔C.'),
      },
    ],
  },
  {
    id: 'exam-geography',
    subjectId: 'geography',
    difficulty: 'easy',
    durationMinutes: 7,
    title: L('Աշխարհագրություն · Հայաստան և մոլորակ', 'География · Армения и мир', 'Geography · Armenia & Earth'),
    description: L('Լեռներ, գետեր, Երկրի շերտեր և կլիմայական գոտիներ։', 'Горы, реки, строение Земли и климатические пояса.', 'Mountains, rivers, Earth layers, and climates.'),
    questions: [
      {
        id: 'eg-1',
        subjectId: 'geography',
        question: L('Ո՞րն է Հայաստանի ամենաբարձր գագաթը։', 'Какая самая высокая вершина Армении?', 'What is the highest peak in Armenia?'),
        options: [L('Աժդահակ', 'Аждаак', 'Azhdahak'), L('Արագած', 'Арагац', 'Aragats'), L('Կապուտջուղ', 'Капутджух', 'Kaputjugh'), L('Խուստուփ', 'Хуступ', 'Khustup')],
        correctIndex: 1,
        explanation: L('Արագածը ունի 4090 մ բարձրություն։', 'Высота горы Арагац составляет 4090 м.', 'Mount Aragats reaches 4,090 meters.'),
      },
      {
        id: 'eg-2',
        subjectId: 'geography',
        question: L('Երկրի ո՞ր շերտն է ամենահաստը։', 'Какой слой Земли самый толстый?', 'Which layer of Earth is the thickest?'),
        options: [L('Երկրակեղև', 'Земная кора', 'Crust'), L('Պատյան (մանտիա)', 'Мантия', 'Mantle'), L('Ներքին միջուկ', 'Внутреннее ядро', 'Inner core'), L('Մթնոլորտ', 'Атмосфера', 'Atmosphere')],
        correctIndex: 1,
        explanation: L('Մանտիայի հաստությունը մոտ 2900 կմ է։', 'Толщина мантии составляет около 2900 км.', 'The mantle is roughly 2,900 km thick.'),
      },
    ],
  },
  {
    id: 'exam-history',
    subjectId: 'armenian_history',
    difficulty: 'medium',
    durationMinutes: 8,
    title: L('Հայոց պատմություն · Առանցքային տարեթվեր', 'История Армении · Главные даты', 'Armenian History · Key Dates'),
    description: L('Էրեբունուց մինչև անկախ Հայաստան։', 'От основания Эребуни до независимой Армении.', 'From Erebuni to modern independence.'),
    questions: [
      {
        id: 'eh-1',
        subjectId: 'armenian_history',
        question: L('Ե՞րբ է ընդունվել քրիստոնեությունը Հայաստանում։', 'В каком году Армения приняла христианство?', 'When did Armenia adopt Christianity?'),
        options: ['301', '405', '451', '387'],
        correctIndex: 0,
        explanation: L('301 թ․՝ առաջինը պետական մակարդակով։', 'В 301 году при царе Трдате III.', 'In 301 AD under King Tiridates III.'),
      },
    ],
  },
  {
    id: 'exam-physics',
    subjectId: 'physics',
    difficulty: 'medium',
    durationMinutes: 8,
    title: L('Ֆիզիկա · Մեխանիկա և էլեկտրականություն', 'Физика · Механика и ток', 'Physics · Mechanics & Circuits'),
    description: L('Նյուտոնի օրենքներ, Օհմի օրենք և SI միավորներ։', 'Законы Ньютона, закон Ома и единицы СИ.', 'Newton’s laws, Ohm’s law, and SI units.'),
    questions: [
      {
        id: 'ep-1',
        subjectId: 'physics',
        question: L('Եթե U = 12 V և R = 4 Ω, որքա՞ն է I-ն։', 'Если U = 12 В и R = 4 Ом, чему равен ток I?', 'If U = 12 V and R = 4 Ω, what is I?'),
        options: ['2 A', '3 A', '4 A', '48 A'],
        correctIndex: 1,
        explanation: L('Օհմի օրենքով՝ I = U / R = 12 / 4 = 3 A։', 'По закону Ома: I = U / R = 3 А.', 'By Ohm’s law: I = U / R = 3 A.'),
      },
    ],
  },
  {
    id: 'exam-informatics',
    subjectId: 'informatics',
    difficulty: 'medium',
    durationMinutes: 8,
    title: L('Ինֆորմատիկա · Երկուական և Big-O', 'Информатика · Двоичный код и Big-O', 'Informatics · Binary & Big-O'),
    description: L('Բիթեր, բայթեր և ալգորիթմների արդյունավետություն։', 'Биты, байты и сложность алгоритмов.', 'Bits, bytes, and algorithm complexity.'),
    questions: [
      {
        id: 'ei-1',
        subjectId: 'informatics',
        question: L('Ինչպիսի՞ն է երկուական որոնման բարդությունը։', 'Какова сложность бинарного поиска?', 'What is the time complexity of binary search?'),
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 1,
        explanation: L('Ամեն քայլում որոնման տիրույթը կիսվում է՝ O(log n)։', 'На каждом шаге область поиска делится пополам.', 'Binary search halves the search range each step.'),
      },
    ],
  },
  {
    id: 'exam-lit',
    subjectId: 'armenian_lit',
    difficulty: 'easy',
    durationMinutes: 7,
    title: L('Հայ գրականություն · Դասականներ', 'Армянская литература · Классики', 'Armenian Literature · Classics'),
    description: L('Թումանյան, Չարենց, Աբովյան և Սարոյան։', 'Туманян, Чаренц, Абовян и Сароян.', 'Tumanyan, Charents, Abovyan, and Saroyan.'),
    questions: [
      {
        id: 'el-1',
        subjectId: 'armenian_lit',
        question: L('Ո՞վ է «Ես իմ անուշ Հայաստանի» բանաստեղծության հեղինակը։', 'Кто автор стихотворения «Я мою сладкую Армению…»?', 'Who wrote “I Love My Sweet Armenia”?'),
        options: [L('Հ. Թումանյան', 'О. Туманян', 'H. Tumanyan'), L('Ե. Չարենց', 'Е. Чаренц', 'Y. Charents'), L('Խ. Աբովյան', 'Х. Абовян', 'K. Abovyan'), L('Ա. Իսահակյան', 'А. Исаакян', 'A. Isahakyan')],
        correctIndex: 1,
        explanation: L('Այն գրել է Եղիշե Չարենցը 1920 թ․։', 'Стихотворение написано Егише Чаренцем в 1920 году.', 'Written by Yeghishe Charents in 1920.'),
      },
    ],
  },
  {
    id: 'exam-english',
    subjectId: 'english',
    difficulty: 'easy',
    durationMinutes: 7,
    title: L('Անգլերեն · Ժամանակաձևեր', 'Английский · Времена глаголов', 'English · Verb Tenses'),
    description: L('Present Simple, Continuous, Past Simple և Perfect։', 'Present Simple, Continuous, Past Simple и Perfect.', 'Practice core English verb tenses.'),
    questions: [
      {
        id: 'ee-1',
        subjectId: 'english',
        question: L('Listen! Someone ____ at the door.', 'Listen! Someone ____ at the door.', 'Listen! Someone ____ at the door.'),
        options: ['knocks', 'is knocking', 'knocked', 'has knock'],
        correctIndex: 1,
        explanation: L('«Listen!» բառը ցույց է տալիս ներկա պահը՝ is knocking։', 'Слово «Listen!» указывает на действие прямо сейчас.', '“Listen!” signals an ongoing action right now.'),
      },
    ],
  },
];

/**
 * Every subject quiz is built from the same rich reference content that powers
 * the subject handbook. This keeps the quiz localized and guarantees a useful
 * 12-question set even when a new subject is added with only a seed question.
 */
function referenceQuizQuestions(subjectId: SubjectId): QuizQuestion[] {
  const reference = SUBJECT_REFERENCES[subjectId];
  if (!reference) return [];

  const sections = reference.sections;
  const questionSet: QuizQuestion[] = [];

  for (let sectionIndex = 0; questionSet.length < 12; sectionIndex += 1) {
    const section = sections[sectionIndex % Math.max(sections.length, 1)];
    if (!section) break;
    const titleOptions = sections.map((item) => item.title);
    const summaryOptions = sections.map((item) => item.summary);
    const correctIndex = sectionIndex % 4;

    const buildOptions = <T,>(items: T[], correct: T): T[] => {
      const distractors = items.filter((item) => item !== correct).slice(0, 3);
      while (distractors.length < 3 && items.length > 0) {
        distractors.push(items[distractors.length % items.length]);
      }
      const options = [correct, ...distractors];
      const rotated = [...options];
      const first = rotated.shift() as T;
      rotated.splice(correctIndex, 0, first);
      return rotated;
    };

    questionSet.push({
      id: `ref-${subjectId}-${section.id}-topic-${sectionIndex}`,
      subjectId,
      question: {
        hy: `Ո՞ր թեման է ներկայացնում «${section.title.hy}» բաժինը։`,
        ru: `Какую тему раскрывает раздел «${section.title.ru}»?`,
        en: `What topic does the “${section.title.en}” section cover?`,
      },
      options: buildOptions(titleOptions, section.title),
      correctIndex,
      explanation: section.summary,
    });

    questionSet.push({
      id: `ref-${subjectId}-${section.id}-idea-${sectionIndex}`,
      subjectId,
      question: {
        hy: `Ո՞ր նկարագրությունն է ճիշտ «${section.title.hy}» թեմայի համար։`,
        ru: `Какое описание верно для темы «${section.title.ru}»?`,
        en: `Which description best matches “${section.title.en}”?`,
      },
      options: buildOptions(summaryOptions, section.summary),
      correctIndex,
      explanation: section.summary,
    });
  }

  return questionSet;
}

export const EXAMS: Exam[] = BASE_EXAMS.map((exam) => {
  if (exam.isDailyChallenge) return exam;
  const referenceQuestions = referenceQuizQuestions(exam.subjectId);
  const questions = [...exam.questions, ...referenceQuestions].slice(0, 12);
  return { ...exam, questions };
});

export function getExamById(id: string): Exam | undefined {
  return EXAMS.find((e) => e.id === id);
}
