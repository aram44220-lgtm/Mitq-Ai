import type { LocalizedText } from '../../types/app';
import { localized as l, type LanguageEntry } from './catalog';

export interface Word {
  id: string;
  text: string;
  meaning: LocalizedText;
}

export interface Unit {
  id: string;
  title: LocalizedText;
  words: Word[];
  grammar?: LocalizedText;
  example?: string;
  exampleMeaning?: LocalizedText;
}

const STARTER_MEANINGS: LocalizedText[] = [
  l('բարև ձեզ', 'здравствуйте', 'hello'),
  l('բարև', 'привет', 'hi'),
  l('շնորհակալություն', 'спасибо', 'thank you'),
  l('այո', 'да', 'yes'),
  l('ոչ', 'нет', 'no'),
  l('ներեցեք', 'извините', 'sorry'),
  l('ջուր', 'вода', 'water'),
  l('հաց', 'хлеб', 'bread'),
  l('սուրճ', 'кофе', 'coffee'),
  l('տուն', 'дом', 'house'),
  l('ընկեր', 'друг', 'friend'),
  l('ցտեսություն', 'до свидания', 'goodbye'),
];

const topics: LocalizedText[] = [
  l('Ողջույն և ծանոթություն', 'Приветствие и знакомство', 'Greetings and introductions'),
  l('Ընտանիք և մարդիկ', 'Семья и люди', 'Family and people'),
  l('Սնունդ և սրճարան', 'Еда и кафе', 'Food and cafés'),
  l('Ժամանակ և թվեր', 'Время и числа', 'Time and numbers'),
  l('Քաղաք և ճանապարհ', 'Город и дорога', 'City and directions'),
  l('Առօրյա կյանք', 'Повседневная жизнь', 'Daily routines'),
];

const meanings: LocalizedText[][] = [
  [l('անուն', 'имя', 'name'), l('ես', 'я', 'I'), l('դու', 'ты', 'you'), l('բարի լույս', 'доброе утро', 'good morning'), l('բարի երեկո', 'добрый вечер', 'good evening'), l('ուրախ', 'рад', 'glad'), l('լավ', 'хорошо', 'well'), l('իսկ դու', 'а ты', 'and you')],
  [l('մայր', 'мать', 'mother'), l('հայր', 'отец', 'father'), l('քույր', 'сестра', 'sister'), l('եղբայր', 'брат', 'brother'), l('աղջիկ', 'девочка', 'girl'), l('տղա', 'мальчик', 'boy'), l('ընտանիք', 'семья', 'family'), l('ընկեր', 'друг', 'friend')],
  [l('ջուր', 'вода', 'water'), l('հաց', 'хлеб', 'bread'), l('սուրճ', 'кофе', 'coffee'), l('թեյ', 'чай', 'tea'), l('կաթ', 'молоко', 'milk'), l('խնձոր', 'яблоко', 'apple'), l('պանիր', 'сыр', 'cheese'), l('հաշիվ', 'счёт', 'bill')],
  [l('մեկ', 'один', 'one'), l('երկու', 'два', 'two'), l('երեք', 'три', 'three'), l('չորս', 'четыре', 'four'), l('հինգ', 'пять', 'five'), l('այսօր', 'сегодня', 'today'), l('վաղը', 'завтра', 'tomorrow'), l('ժամ', 'час', 'hour')],
  [l('փողոց', 'улица', 'street'), l('կայարան', 'станция', 'station'), l('ձախ', 'налево', 'left'), l('աջ', 'направо', 'right'), l('ուղիղ', 'прямо', 'straight'), l('տոմս', 'билет', 'ticket'), l('քաղաք', 'город', 'city'), l('որտեղ', 'где', 'where')],
  [l('տուն', 'дом', 'home'), l('աշխատել', 'работать', 'work'), l('սովորել', 'учиться', 'study'), l('ուտել', 'есть', 'eat'), l('խմել', 'пить', 'drink'), l('քնել', 'спать', 'sleep'), l('առավոտ', 'утро', 'morning'), l('երեկո', 'вечер', 'evening')],
];

const courseWords: Record<string, string[][]> = {
  en: [
    ['name', 'I', 'you', 'good morning', 'good evening', 'glad', 'well', 'and you'],
    ['mother', 'father', 'sister', 'brother', 'girl', 'boy', 'family', 'friend'],
    ['water', 'bread', 'coffee', 'tea', 'milk', 'apple', 'cheese', 'bill'],
    ['one', 'two', 'three', 'four', 'five', 'today', 'tomorrow', 'hour'],
    ['street', 'station', 'left', 'right', 'straight', 'ticket', 'city', 'where'],
    ['home', 'work', 'study', 'eat', 'drink', 'sleep', 'morning', 'evening'],
  ],
  hy: [
    ['անուն', 'ես', 'դու', 'բարի լույս', 'բարի երեկո', 'ուրախ եմ', 'լավ', 'իսկ դու'],
    ['մայր', 'հայր', 'քույր', 'եղբայր', 'աղջիկ', 'տղա', 'ընտանիք', 'ընկեր'],
    ['ջուր', 'հաց', 'սուրճ', 'թեյ', 'կաթ', 'խնձոր', 'պանիր', 'հաշիվ'],
    ['մեկ', 'երկու', 'երեք', 'չորս', 'հինգ', 'այսօր', 'վաղը', 'ժամ'],
    ['փողոց', 'կայարան', 'ձախ', 'աջ', 'ուղիղ', 'տոմս', 'քաղաք', 'որտեղ'],
    ['տուն', 'աշխատել', 'սովորել', 'ուտել', 'խմել', 'քնել', 'առավոտ', 'երեկո'],
  ],
  ru: [
    ['имя', 'я', 'ты', 'доброе утро', 'добрый вечер', 'рад', 'хорошо', 'а ты'],
    ['мать', 'отец', 'сестра', 'брат', 'девочка', 'мальчик', 'семья', 'друг'],
    ['вода', 'хлеб', 'кофе', 'чай', 'молоко', 'яблоко', 'сыр', 'счёт'],
    ['один', 'два', 'три', 'четыре', 'пять', 'сегодня', 'завтра', 'час'],
    ['улица', 'вокзал', 'налево', 'направо', 'прямо', 'билет', 'город', 'где'],
    ['дом', 'работать', 'учиться', 'есть', 'пить', 'спать', 'утро', 'вечер'],
  ],
  fr: [
    ['nom', 'je', 'tu', 'bonjour', 'bonsoir', 'ravi', 'bien', 'et toi'],
    ['mère', 'père', 'sœur', 'frère', 'fille', 'garçon', 'famille', 'ami'],
    ['eau', 'pain', 'café', 'thé', 'lait', 'pomme', 'fromage', 'addition'],
    ['un', 'deux', 'trois', 'quatre', 'cinq', 'aujourd’hui', 'demain', 'heure'],
    ['rue', 'gare', 'gauche', 'droite', 'tout droit', 'billet', 'ville', 'où'],
    ['maison', 'travailler', 'étudier', 'manger', 'boire', 'dormir', 'matin', 'soir'],
  ],
  de: [
    ['Name', 'ich', 'du', 'guten Morgen', 'guten Abend', 'erfreut', 'gut', 'und du'],
    ['Mutter', 'Vater', 'Schwester', 'Bruder', 'Mädchen', 'Junge', 'Familie', 'Freund'],
    ['Wasser', 'Brot', 'Kaffee', 'Tee', 'Milch', 'Apfel', 'Käse', 'Rechnung'],
    ['eins', 'zwei', 'drei', 'vier', 'fünf', 'heute', 'morgen', 'Stunde'],
    ['Straße', 'Bahnhof', 'links', 'rechts', 'geradeaus', 'Fahrkarte', 'Stadt', 'wo'],
    ['Haus', 'arbeiten', 'lernen', 'essen', 'trinken', 'schlafen', 'Morgen', 'Abend'],
  ],
  es: [
    ['nombre', 'yo', 'tú', 'buenos días', 'buenas noches', 'encantado', 'bien', 'y tú'],
    ['madre', 'padre', 'hermana', 'hermano', 'niña', 'niño', 'familia', 'amigo'],
    ['agua', 'pan', 'café', 'té', 'leche', 'manzana', 'queso', 'cuenta'],
    ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'hoy', 'mañana', 'hora'],
    ['calle', 'estación', 'izquierda', 'derecha', 'todo recto', 'billete', 'ciudad', 'dónde'],
    ['casa', 'trabajar', 'estudiar', 'comer', 'beber', 'dormir', 'mañana', 'tarde'],
  ],
  it: [
    ['nome', 'io', 'tu', 'buongiorno', 'buonasera', 'piacere', 'bene', 'e tu'],
    ['madre', 'padre', 'sorella', 'fratello', 'ragazza', 'ragazzo', 'famiglia', 'amico'],
    ['acqua', 'pane', 'caffè', 'tè', 'latte', 'mela', 'formaggio', 'conto'],
    ['uno', 'due', 'tre', 'quattro', 'cinque', 'oggi', 'domani', 'ora'],
    ['strada', 'stazione', 'sinistra', 'destra', 'sempre dritto', 'biglietto', 'città', 'dove'],
    ['casa', 'lavorare', 'studiare', 'mangiare', 'bere', 'dormire', 'mattina', 'sera'],
  ],
  pt: [
    ['nome', 'eu', 'tu', 'bom dia', 'boa noite', 'prazer', 'bem', 'e tu'],
    ['mãe', 'pai', 'irmã', 'irmão', 'menina', 'menino', 'família', 'amigo'],
    ['água', 'pão', 'café', 'chá', 'leite', 'maçã', 'queijo', 'conta'],
    ['um', 'dois', 'três', 'quatro', 'cinco', 'hoje', 'amanhã', 'hora'],
    ['rua', 'estação', 'esquerda', 'direita', 'em frente', 'bilhete', 'cidade', 'onde'],
    ['casa', 'trabalhar', 'estudar', 'comer', 'beber', 'dormir', 'manhã', 'noite'],
  ],
};

interface GrammarDeck {
  notes: LocalizedText[];
  examples: string[];
  exampleMeanings: LocalizedText[];
}

const grammar: Record<string, GrammarDeck> = {
  en: {
    notes: [
      l('I-ի հետ օգտագործվում է am։', 'С I употребляется am.', 'Use am with I.'),
      l('Միավոր գոյականից առաջ հաճախ a կամ an է։', 'Перед исчисляемым существительным в единственном числе часто ставят a или an.', 'Use a or an before a singular countable noun.'),
      l('I would like՝ քաղաքավարի խնդրանք։', 'I would like — вежливая просьба.', 'I would like introduces a polite request.'),
      l('Ժամը՝ It is three o’clock։', 'Время: It is three o’clock.', 'Tell the hour with It is … o’clock.'),
      l('Where is՝ տեղը հարցնելու համար։', 'Where is — вопрос о местоположении.', 'Where is asks for a location.'),
      l('He և she ձևերի հետ բային հաճախ ավելանում է s։', 'В третьем лице единственного числа часто добавляется s.', 'Add s to most present verbs with he or she.'),
    ],
    examples: ['I am glad.', 'A family.', 'I would like a coffee.', 'It is three o’clock.', 'Where is the station?', 'She works at home.'],
    exampleMeanings: [
      l('Ես ուրախ եմ։', 'Я рад.', 'I am glad.'),
      l('Ընտանիք։', 'Семья.', 'A family.'),
      l('Ես կցանկանայի մեկ սուրճ։', 'Я бы хотел кофе.', 'I would like a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где станция?', 'Where is the station?'),
      l('Նա աշխատում է տանը։', 'Она работает дома.', 'She works at home.'),
    ],
  },
  hy: {
    notes: [
      l('«Ես ուսանող եմ». — «եմ» օժանդակ բառը դրվում է նախադասության վերջում։', '«Ես ուսանող եմ»: Вспомогательный глагол «եմ» ставится в конце предложения.', 'In Armenian, the present form of “to be” comes at the end: Ես ուսանող եմ.'),
      l('Որոշյալ հոդը՝ -ը/-ն, ավելանում է բառի վերջում։', 'Определённый артикль -ը/-ն присоединяется к концу слова.', 'The definite article -ը/-ն attaches to the end of a noun.'),
      l('«Ես սուրճ եմ ուզում». — «ուզում եմ» գործածվում է ուզած առարկայից հետո։', '«Ես սուրճ եմ ուզում»: «Узум ем» ставится после названия желаемого предмета.', '“Ուզում եմ” (I want) often follows the thing you want.'),
      l('Ժամը նշելու համար ասում ենք՝ «Ժամը երեքն է»։', 'Время: «Ժամը երեքն է» (сейчас три часа).', 'Tell the time with «Ժամը երեքն է» (It is three o’clock).'),
      l('«Որտե՞ղ է կայարանը». — «ո՞ւր» հարցումը շարժման ուղղության մասին է։', '«Որտեղ» спрашивает о месте, а «ուր» — о направлении.', 'Որտեղ asks about location; ուր asks about direction.'),
      l('Ներկա ժամանակում բայերը խոնարհվում են ըստ դեմքի՝ ես աշխատում եմ, դու աշխատում ես։', 'В настоящем времени глаголы изменяются по лицам: ես աշխատում եմ, դու աշխատում ես.', 'Present-tense verbs agree with person: ես աշխատում եմ, դու աշխատում ես.'),
    ],
    examples: ['Ես ուսանող եմ։', 'Մեր ընտանիքը։', 'Ես սուրճ եմ ուզում։', 'Ժամը երեքն է։', 'Որտե՞ղ է կայարանը։', 'Ես աշխատում եմ տանը։'],
    exampleMeanings: [
      l('Ես ուսանող եմ։', 'Я студент.', 'I am a student.'),
      l('Մեր ընտանիքը։', 'Наша семья.', 'Our family.'),
      l('Ես սուրճ եմ ուզում։', 'Я хочу кофе.', 'I want a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где станция?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  ru: {
    notes: [
      l('«Я студент». — ներկա ժամանակում «լինել» բայը չի օգտագործվում։', '«Я студент»: в настоящем времени глагол-связка не нужен.', 'In the Russian present tense, no “to be” is needed: Я студент.'),
      l('Ստացական դերանունները համաձայնում են գոյականի սեռի հետ՝ мой брат, моя сестра։', 'Притяжательные местоимения согласуются в роде: мой брат, моя сестра.', 'Possessives agree in gender: мой брат, моя сестра.'),
      l('«Я хочу кофе». — «хотеть»-ից հետո առարկան դրվում է ուղիղ ձևով։', '«Я хочу кофе»: после «хотеть» предмет называется напрямую.', 'After хотеть, name the thing directly: Я хочу кофе.'),
      l('«Сейчас три часа». — ժամը կարելի է նշել առանց բայի։', '«Сейчас три часа»: время можно назвать без глагола.', 'Tell time without a verb: Сейчас три часа.'),
      l('«Где вокзал?»-ը հարցնում է տեղը, իսկ налево/направо-ն՝ ուղղությունը։', '«Где вокзал?» спрашивает о месте, а налево/направо — о направлении.', 'Где asks about location; налево/направо answer direction.'),
      l('Ներկա ժամանակում բայերը փոխվում են ըստ դեմքի՝ я работаю, ты работаешь։', 'В настоящем времени глаголы меняются по лицам: я работаю, ты работаешь.', 'Present verbs change by person: я работаю, ты работаешь.'),
    ],
    examples: ['Я студент.', 'Моя семья.', 'Я хочу кофе.', 'Сейчас три часа.', 'Где вокзал?', 'Я работаю дома.'],
    exampleMeanings: [
      l('Ես ուսանող եմ։', 'Я студент.', 'I am a student.'),
      l('Իմ ընտանիքը։', 'Моя семья.', 'My family.'),
      l('Ես սուրճ եմ ուզում։', 'Я хочу кофе.', 'I want a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է վոկզալը։', 'Где вокзал?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  fr: {
    notes: [
      l('«Je suis»՝ ինքնությունը նշելու համար։', '«Je suis» помогает представиться.', 'Use «je suis» to introduce yourself.'),
      l('Un և une հոդերը համաձայնում են գոյականի սեռին։', 'Артикли un и une зависят от рода существительного.', 'Un and une agree with noun gender.'),
      l('Je voudrais՝ քաղաքավարի պատվերի համար։', 'Je voudrais — вежливая форма заказа.', 'Je voudrais is a polite way to order.'),
      l('Ժամը՝ il est + թիվ + heure(s)։', 'Время: il est + число + heure(s).', 'Tell time with il est + number + heure(s).'),
      l('Où հարցական բառը նշանակում է «որտեղ»։', 'Où означает «где».', 'Où means where.'),
      l('Ներկա ժամանակում parler բայը՝ je parle, tu parles։', 'Настоящее время: je parle, tu parles.', 'Present tense: je parle, tu parles.'),
    ],
    examples: ['Je suis ravi.', 'Une famille.', 'Je voudrais un café.', 'Il est trois heures.', 'Où est la gare ?', 'Je travaille à la maison.'],
    exampleMeanings: [
      l('Ես ուրախ եմ։', 'Я рад.', 'I am glad.'),
      l('Ընտանիք։', 'Семья.', 'A family.'),
      l('Ես կցանկանայի մեկ սուրճ։', 'Я бы хотел кофе.', 'I would like a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где станция?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  de: {
    notes: [
      l('Ich bin՝ «ես եմ»։', 'Ich bin означает «я есть».', 'Ich bin means I am.'),
      l('Գոյականները գրվում են մեծատառով։', 'Немецкие существительные пишутся с заглавной буквы.', 'Capitalize German nouns.'),
      l('Ich möchte՝ քաղաքավարի խնդրանք։', 'Ich möchte — вежливая просьба.', 'Ich möchte is a polite request.'),
      l('Ժամը՝ es ist + թիվ + Uhr։', 'Время: es ist + число + Uhr.', 'Tell time with es ist + number + Uhr.'),
      l('Wo նշանակում է «որտեղ»։', 'Wo означает «где».', 'Wo means where.'),
      l('Բայը հիմնական նախադասությունում երկրորդ դիրքում է։', 'В главном предложении спрягаемый глагол на втором месте.', 'The finite verb comes second in a main clause.'),
    ],
    examples: ['Ich bin froh.', 'Die Familie.', 'Ich möchte einen Kaffee.', 'Es ist drei Uhr.', 'Wo ist der Bahnhof?', 'Ich arbeite zu Hause.'],
    exampleMeanings: [
      l('Ես ուրախ եմ։', 'Я рад.', 'I am glad.'),
      l('Ընտանիքը։', 'Семья.', 'The family.'),
      l('Ես ուզում եմ մեկ սուրճ։', 'Я хочу кофе.', 'I would like a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где вокзал?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  es: {
    notes: [
      l('Soy՝ ինքնությունը նշելու համար։', 'Soy используется для представления.', 'Use soy to introduce your identity.'),
      l('Un և una հոդերը համաձայնում են գոյականի սեռին։', 'Un и una согласуются с родом существительного.', 'Un and una agree with noun gender.'),
      l('Quisiera՝ քաղաքավարի պատվերի համար։', 'Quisiera — вежливая форма заказа.', 'Quisiera is a polite way to order.'),
      l('Ժամը՝ son las + թիվ, իսկ մեկի համար es la։', 'Время: son las, но для часа es la una.', 'Use son las for hours and es la una for one.'),
      l('Dónde նշանակում է «որտեղ»։', 'Dónde означает «где».', 'Dónde means where.'),
      l('Ներկա ժամանակում բայի վերջավորությունը փոխվում է ըստ դեմքի։', 'В настоящем времени окончание зависит от лица.', 'Present verb endings change with the subject.'),
    ],
    examples: ['Soy Ana.', 'Una familia.', 'Quisiera un café.', 'Son las tres.', '¿Dónde está la estación?', 'Trabajo en casa.'],
    exampleMeanings: [
      l('Ես Անան եմ։', 'Я Ана.', 'I am Ana.'),
      l('Ընտանիք։', 'Семья.', 'A family.'),
      l('Ես կցանկանայի մեկ սուրճ։', 'Я бы хотел кофе.', 'I would like a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где станция?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  it: {
    notes: [
      l('«Sono Marco». — իտալերենում սեփական անունից առաջ հոդ չի դրվում։', '«Sono Marco»: перед личным именем артикль не ставится.', 'No article goes before a person’s name with sono: Sono Marco.'),
      l('«La famiglia». — հոդը համաձայնում է գոյականի սեռի և թվի հետ։', 'Артикль согласуется с родом и числом существительного.', 'Articles agree with noun gender and number: la famiglia.'),
      l('«Vorrei un caffè». — քաղաքավարի պատվերի ձև։', '«Vorrei un caffè» — вежливая форма заказа.', 'Vorrei is a polite way to order: Vorrei un caffè.'),
      l('«Sono le tre». — ժամը ասելիս հոգնակի ձևն է, բացի մեկից՝ è l’una։', '«Sono le tre»: для времени используется множественное число, кроме часа: è l’una.', 'Use sono le for hours except one: è l’una.'),
      l('«Dov’è la stazione?». — dove-ն ձուլվում է è-ի հետ։', '«Dov’è la stazione?»: dove сливается с è.', 'Dove contracts with è to form dov’è.'),
      l('Ներկա ժամանակում -are բայերը՝ parlo, parli, parla։', 'В настоящем времени -are глаголы: parlo, parli, parla.', 'Present tense of -are verbs: parlo, parli, parla.'),
    ],
    examples: ['Sono Marco.', 'La famiglia.', 'Vorrei un caffè.', 'Sono le tre.', 'Dov’è la stazione?', 'Lavoro a casa.'],
    exampleMeanings: [
      l('Ես Մարկոն եմ։', 'Я Марко.', 'I am Marco.'),
      l('Ընտանիքը։', 'Семья.', 'The family.'),
      l('Ես կցանկանայի մեկ սուրճ։', 'Я бы хотел кофе.', 'I would like a coffee.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где станция?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
  pt: {
    notes: [
      l('«Eu sou estudante». — ser բայը օգտագործվում է մշտական հատկանիշների համար։', '«Eu sou estudante»: ser используется для постоянных характеристик.', 'Use ser for lasting identity: Eu sou estudante.'),
      l('«A família». — որոշյալ հոդը՝ o, a, os, as, համաձայնում է սեռի և թվի հետ։', 'Определённые артикли o, a, os, as согласуются в роде и числе.', 'Definite articles o, a, os, as agree in gender and number.'),
      l('«Queria um café, por favor». — քաղաքավարի պատվերի ձև։', '«Queria um café, por favor» — вежливая форма заказа.', 'Queria um café, por favor is a polite way to order.'),
      l('«São três horas». — ժամը ասելիս օգտագործվում է ser բայը։', '«São três horas»: для времени используется глагол ser.', 'Use ser to tell the time: São três horas.'),
      l('«Onde fica a estação?». — «fica»-ն բնական ձև է տեղը հարցնելու համար։', '«Onde fica…?» — естественный способ спросить, где находится место.', 'Onde fica…? is a natural way to ask where something is.'),
      l('Ներկա ժամանակում -ar բայերը՝ falo, falas, fala։', 'В настоящем времени -ar глаголы: falo, falas, fala.', 'Present tense of -ar verbs: falo, falas, fala.'),
    ],
    examples: ['Eu sou estudante.', 'A família.', 'Queria um café, por favor.', 'São três horas.', 'Onde fica a estação?', 'Trabalho em casa.'],
    exampleMeanings: [
      l('Ես ուսանող եմ։', 'Я студент.', 'I am a student.'),
      l('Ընտանիքը։', 'Семья.', 'The family.'),
      l('Ես կցանկանայի մեկ սուրճ, խնդրում եմ։', 'Я бы хотел кофе, пожалуйста.', 'I would like a coffee, please.'),
      l('Ժամը երեքն է։', 'Сейчас три часа.', 'It is three o’clock.'),
      l('Որտե՞ղ է կայարանը։', 'Где находится станция?', 'Where is the station?'),
      l('Ես աշխատում եմ տանը։', 'Я работаю дома.', 'I work at home.'),
    ],
  },
};

export function getUnits(entry: LanguageEntry): Unit[] {
  const deck = grammar[entry.id];
  const rows = courseWords[entry.id];
  if (!entry.expanded || !deck || !rows) {
    return [{
      id: 'starter',
      title: l('Առաջին բառերը', 'Первые слова', 'First words'),
      words: entry.starter.map((text, i) => ({
        id: `${entry.id}-starter-${i}`,
        text,
        meaning: STARTER_MEANINGS[i],
      })),
    }];
  }
  return topics.map((title, i) => ({
    id: `a1-${i + 1}`,
    title,
    words: rows[i].map((text, j) => ({
      id: `${entry.id}-a1-${i + 1}-${j}`,
      text,
      meaning: meanings[i][j],
    })),
    grammar: deck.notes[i],
    example: deck.examples[i],
    exampleMeaning: deck.exampleMeanings[i],
  }));
}

export function getCourseMeta(entry: LanguageEntry) {
  const units = getUnits(entry);
  return {
    units,
    wordCount: units.reduce((total, unit) => total + unit.words.length, 0),
    lessonCount: units.length,
    level: entry.expanded ? 'A1' : 'Starter',
  };
}

export { STARTER_MEANINGS };
