import type { LocalizedText } from '../../types/app';
import type { LanguageReference, ReferenceSection } from './types';

const L = (hy: string, ru: string, en: string): LocalizedText => ({ hy, ru, en });
const S = (
  id: string,
  title: LocalizedText,
  summary: LocalizedText,
  code: string,
  note?: LocalizedText
): ReferenceSection => ({ id, title, summary, code, note });

export const REF_WEB: Record<string, LanguageReference> = {
  haskell: {
    intro: L(
      'Haskell-ը (1990) մաքուր ֆունկցիոնալ, ստատիկ տիպավորմամբ և ծույլ (lazy) հաշվարկով լեզու է։',
      'Haskell (1990) — чисто функциональный язык со строгими типами, ленивыми вычислениями и алгебраическими типами данных.',
      'Haskell (1990) is a purely functional, statically typed, lazily evaluated language with expressive type inference.'
    ),
    sections: [
      S('types', L('Անփոփոխ արժեքներ և տիպեր', 'Типы и сигнатуры', 'Types & Signatures'),
        L('Տիպերը ստուգվում են կոմպիլյացիայի ժամանակ և հաճախ բացահայտվում ավտոմատ։', 'Сигнатура функции записывается через ::.', 'Express exact contracts with :: type signatures.'),
        `name :: String\nname = "Mitq AI"\nnums :: [Int]\nnums = [1, 2, 3, 4]`
      ),
      S('control', L('Pattern Matching և Guards', 'Образцы и охранные условия', 'Guards & Patterns'),
        L('Ֆունկցիաները ճյուղավորվում են | պայմաններով։', 'Используйте | для чистых условий.', 'Use guards (|) for readable conditional equations.'),
        `classify :: Int -> String\nclassify n\n  | n > 0     = "positive"\n  | n < 0     = "negative"\n  | otherwise = "zero"`
      ),
      S('loops', L('map, filter և foldl', 'map, filter и свёртки', 'Higher-Order Iteration'),
        L('Անվերջ ցուցակները հնարավոր են ծույլ հաշվարկի շնորհիվ։', 'Ленивые списки позволяют работать с бесконечными рядами.', 'Lazy lists let you slice infinite streams cleanly.'),
        `squares = map (^2) [1..5]        -- [1,4,9,16,25]\nevens   = filter even [1..10]    -- [2,4,6,8,10]\ntotal   = foldl (+) 0 [1..5]     -- 15`
      ),
      S('functions', L('Կոմպոզիցիա և currying', 'Композиция и каррирование', 'Functions & Composition'),
        L('Բոլոր ֆունկցիաները կարող են մասնակի կիրառվել։', 'Точка (.) соединяет функции справа налево.', 'Compose pure transformations with the (.) operator.'),
        `double :: Int -> Int\ndouble x = x * 2\naddOneThenDouble = double . (+1)\n-- addOneThenDouble 4 == 10`
      ),
      S('structures', L('Ալգեբրական տվյալների տիպեր (ADT)', 'Алгебраические типы данных', 'Algebraic Data Types'),
        L('Maybe-ն բացառում է null սխալները։', 'Maybe безопасно заменяет null.', 'Maybe eliminates null pointer bugs statically.'),
        `data Shape = Circle Double | Rect Double Double\narea :: Shape -> Double\narea (Circle r) = pi * r * r\narea (Rect w h) = w * h`
      ),
      S('io', L('Մաքուր I/O (do նոտացիա)', 'Ввод-вывод (IO)', 'IO Monad'),
        L('Կողմնակի ազդեցությունները մեկուսացված են IO տիպի մեջ։', 'Побочные эффекты явно изолированы в типе IO.', 'Side effects live safely inside IO actions.'),
        `main :: IO ()\nmain = do\n  putStrLn "Your name:"\n  user <- getLine\n  putStrLn ("Hello, " ++ user)`
      ),
    ],
    cheatsheet: [
      { token: '::', description: L('Տիպի նկարագրություն', 'Аннотация типа', 'Type annotation') },
      { token: 'x:xs', description: L('Ցուցակի գլուխ և պոչ', 'Голова и хвост списка', 'Cons pattern') },
      { token: 'map / filter', description: L('Ցուցակի ձևափոխում', 'Функции высшего порядка', 'Higher-order list ops') },
      { token: 'Maybe a', description: L('Just x կամ Nothing', 'Безопасное отсутствие значения', 'Optional type') },
      { token: 'f . g', description: L('Ֆունկցիաների կոմպոզիցիա', 'Композиция функций', 'Function composition') },
      { token: 'putStrLn', description: L('Տպել տող IO-ում', 'Вывод строки', 'Print line in IO') },
    ],
  },
  python: {
    intro: L(
      'Python-ը (1991) աշխարհի ամենաընթեռնելի լեզուն է՝ AI, տվյալների գիտության, վեբի և ավտոմատացման առաջատար գործիք։',
      'Python (1991) — один из самых понятных и востребованных языков мира: основа AI, анализа данных, бэкенда и скриптов.',
      'Python (1991) combines crystal-clear indentation syntax with the richest ecosystem for AI, data science, web apps, and automation.'
    ),
    sections: [
      S('types', L('Փոփոխականներ, տիպեր և f-տողեր', 'Переменные, типы и f-строки', 'Variables, Types & f-Strings'),
        L('Տիպավորումը դինամիկ ու խիստ է․ f-strings-ը հարմար է ձևաչափման համար։', 'Динамическая строгая типизация; f-строки встраивают выражения прямо в текст.', 'Dynamic strong typing; use type hints and f-strings for clarity.'),
        `name: str = "Mitq AI"\nscore: int = 98\npi: float = 3.14159\nactive: bool = True\nprint(f"{name}: {score}/100")`
      ),
      S('control', L('Պայմանական բլոկներ և match', 'Условия (if / elif / match)', 'Conditionals & match'),
        L('Բլոկները առանձնացվում են 4 բացատ խորությամբ (indentation)։', 'Блоки кода выделяются отступом в 4 пробела; с Python 3.10 доступен match.', 'Indentation defines blocks; Python 3.10+ adds structural match/case.'),
        `if score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "B"\nelse:\n    grade = "C"\n\nmatch grade:\n    case "A": print("Excellent")\n    case _: print("Keep going")`
      ),
      S('loops', L('Ցիկլեր և List Comprehensions', 'Циклы и списочные включения', 'Loops & Comprehensions'),
        L('range(), enumerate(), zip() և list comprehensions դարձնում են կոդը հակիրճ։', 'Списочные включения компактно создают и фильтруют коллекции.', 'List comprehensions express map+filter in one readable line.'),
        `for i, item in enumerate(["math", "bio", "chem"], start=1):\n    print(i, item)\n\nsquares = [x * x for x in range(1, 6) if x % 2 == 1]\n# [1, 9, 25]`
      ),
      S('functions', L('Ֆունկցիաներ, լյամբդա և *args', 'Функции, lambda и аргументы', 'Functions & Lambdas'),
        L('Աջակցում է լռելյայն արժեքներ, *args, **kwargs և տիպի հուշումներ։', 'Поддерживаются значения по умолчанию, *args, **kwargs и декораторы.', 'Functions support defaults, keyword args, closures, and decorators.'),
        `def greet(name: str, greeting: str = "Hello") -> str:\n    return f"{greeting}, {name}!"\n\nadd = lambda a, b: a + b\nprint(greet("Aram"), add(3, 4))`
      ),
      S('structures', L('Ցուցակներ, բառարաններ և դասեր', 'Списки, словари и классы', 'Data Structures & Classes'),
        L('list [], tuple (), set {}, dict {} և @dataclass։', 'Встроенные list, dict, set, tuple и удобный декоратор @dataclass.', 'Master list, dict, set, tuple, slices, and @dataclass.'),
        `from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    grades: list[int]\n\n    def avg(self) -> float:\n        return sum(self.grades) / len(self.grades)\n\nscores = {"math": 95, "chem": 90}\nprint(scores.get("bio", 0))`
      ),
      S('io', L('Ֆայլեր, բացառություններ և մոդուլներ', 'Файлы, исключения и модули', 'Files, Exceptions & Stdlib'),
        L('with open(...) ավտոմատ փակում է ֆայլը, try/except մշակում է սխալները։', 'Контекстный менеджер with безопасно закрывает файлы даже при ошибках.', 'Use context managers (with) and explicit try/except blocks.'),
        `try:\n    with open("notes.txt", "r", encoding="utf-8") as f:\n        data = f.read()\nexcept FileNotFoundError:\n    data = ""\n\nimport json\nprint(json.dumps({"ok": True, "chars": len(data)}))`
      ),
    ],
    cheatsheet: [
      { token: 'def fn(x):', description: L('Ֆունկցիայի սահմանում', 'Объявление функции', 'Define function') },
      { token: '[x*2 for x in a]', description: L('Ցուցակի գեներատոր', 'List comprehension', 'List comprehension') },
      { token: 'd.get("k", 0)', description: L('Անվտանգ բառարանի մուտք', 'Безопасное чтение словаря', 'Safe dict lookup') },
      { token: 'enumerate(xs)', description: L('Ինդեքս և արժեք միասին', 'Индекс и элемент', 'Index + item loop') },
      { token: 'with open(...) as f:', description: L('Ապահով աշխատանք ֆայլով', 'Безопасный контекст файла', 'Safe file context') },
      { token: 'f"{val:.2f}"', description: L('Ֆորմատավորված տող', 'f-строка с форматом', 'Formatted f-string') },
    ],
  },
  lua: {
    intro: L(
      'Lua-ն (1993) թեթև և շատ արագ սկրիպտային լեզու է՝ խաղերի (Roblox, Love2D) և ներդրված համակարգերի համար։',
      'Lua (1993) — сверхлёгкий встраиваемый скриптовый язык, популярный в играх (Roblox, Neovim, Love2D).',
      'Lua (1993) is an ultra-lightweight embeddable scripting language powering games, Neovim, and Redis.'
    ),
    sections: [
      S('types', L('Փոփոխականներ (local)', 'Переменные (local)', 'Variables & Types'),
        L('Միշտ օգտագործեք local՝ գլոբալ աղտոտումից խուսափելու համար։', 'Всегда объявляйте переменные через local.', 'Prefer local variables to avoid leaking into _G.'),
        `local name = "Mitq AI"\nlocal score = 95\nlocal ok = true\nlocal nothing = nil`
      ),
      S('control', L('Պայմաններ (if / elseif)', 'Условия (if / then / end)', 'Conditionals'),
        L('Հավասար չէ նշանը՝ ~=։', 'Оператор «не равно» в Lua пишется ~=. ', 'Inequality is ~= and blocks close with end.'),
        `if score >= 90 then\n  print("A")\nelseif score >= 75 then\n  print("B")\nelse\n  print("C")\nend`
      ),
      S('loops', L('Ցիկլեր (for / ipairs)', 'Циклы (for / ipairs)', 'Loops'),
        L('Զանգվածները սկսվում են 1-ից։', 'Индексация таблиц-массивов начинается с 1.', 'Numeric arrays in Lua are 1-indexed by convention.'),
        `for i = 1, 5 do\n  print(i)\nend\nfor i, v in ipairs({"a", "b", "c"}) do\n  print(i, v)\nend`
      ),
      S('functions', L('Ֆունկցիաներ և բազմակի վերադարձ', 'Функции и множественный возврат', 'Functions'),
        L('Ֆունկցիան կարող է վերադարձնել մի քանի արժեք։', 'Функция легко возвращает сразу несколько значений.', 'Return multiple values without wrapping in a tuple.'),
        `local function swap(a, b)\n  return b, a\nend\nlocal x, y = swap(1, 2)`
      ),
      S('structures', L('Աղյուսակներ (Tables)', 'Таблицы (универсальная структура)', 'Tables'),
        L('Lua-ի միակ կառուցվածքը table-ն է (զանգված + բառարան + օբյեկտ)։', 'Одна структура table заменяет массивы, словари и объекты.', 'Tables unify arrays, dictionaries, modules, and OOP.'),
        `local student = { name = "Aram", scores = {95, 92} }\nprint(student.name, student.scores[1])`
      ),
      S('io', L('Տողեր և արտածում', 'Строки и вывод', 'Strings & I/O'),
        L('Տողերը միացվում են .. օպերատորով։', 'Конкатенация строк выполняется оператором ..', 'Concatenate strings using .. and get length with #.'),
        `print("Hello, " .. name .. " (" .. #name .. ")")\nlocal line = io.read("*l")`
      ),
    ],
    cheatsheet: [
      { token: 'local x = 1', description: L('Տեղական փոփոխական', 'Локальная переменная', 'Local binding') },
      { token: '~=', description: L('Հավասար չէ', 'Не равно', 'Not equal') },
      { token: 'a .. b', description: L('Տողերի միացում', 'Склейка строк', 'String concat') },
      { token: '#tbl', description: L('Երկարություն', 'Длина таблицы/строки', 'Length operator') },
      { token: 'ipairs / pairs', description: L('Ցիկլ աղյուսակով', 'Обход таблицы', 'Table iterators') },
      { token: '{ k = v }', description: L('Աղյուսակ-բառարան', 'Таблица Lua', 'Table literal') },
    ],
  },
  java: {
    intro: L(
      'Java-ն (1995) կորպորատիվ և Android ծրագրավորման սյունն է՝ խիստ OOP մոդելով և JVM պլատֆորմայով։',
      'Java (1995) — платформа JVM с принципом «написал однажды — запускай везде», строгим ООП и надёжностью.',
      'Java (1995) delivers cross-platform JVM reliability, strong static typing, and scalable backend/Android ecosystems.'
    ),
    sections: [
      S('types', L('Տիպեր և var', 'Типы данных и var', 'Types & Variables'),
        L('Պրիմիտիվներ (int, double, boolean) և օբյեկտային տիպեր (String, List)։', 'Поддерживаются примитивы и вывод типа var (Java 10+).', 'Combine primitive speed with String and var inference.'),
        `int count = 42;\ndouble avg = 9.5;\nvar title = "Mitq AI";\nfinal boolean READY = true;`
      ),
      S('control', L('Պայմանական բլոկներ և switch', 'Условия (if / switch)', 'Control Flow'),
        L('Տողերը համեմատվում են .equals()-ով, ոչ թե ==-ով։', 'Строки всегда сравнивайте через .equals().', 'Compare String values with .equals(), not ==.'),
        `if ("Mitq AI".equals(title)) {\n  System.out.println("Match");\n}\nString label = switch (count) {\n  case 42 -> "Answer";\n  default -> "Other";\n};`
      ),
      S('loops', L('Ցիկլեր և Streams', 'Циклы и Stream API', 'Loops & Streams'),
        L('Enhanced for ցիկլ և ֆունկցիոնալ Stream խողովակներ։', 'Stream API позволяет писать декларативную обработку коллекций.', 'Use enhanced for-loops or declarative Streams.'),
        `var nums = List.of(1, 2, 3, 4);\nvar evens = nums.stream().filter(n -> n % 2 == 0).toList();`
      ),
      S('functions', L('Մեթոդներ և records', 'Методы и record', 'Methods & Records'),
        L('record-ը հակիրճ անփոփոխ տվյալների դաս է (Java 16+)։', 'record автоматически создаёт конструктор, equals и toString.', 'Java records eliminate boilerplate for data classes.'),
        `record Point(int x, int y) {\n  int sum() { return x + y; }\n}`
      ),
      S('structures', L('Հավաքածուներ (List, Map, Set)', 'Коллекции (List, Map)', 'Collections'),
        L('ArrayList, HashMap և HashSet հիմնական կառուցվածքներն են։', 'Используйте интерфейсы List и Map для гибкости.', 'Program to List, Set, and Map interfaces.'),
        `Map<String, Integer> scores = new HashMap<>();\nscores.put("math", 95);\nint s = scores.getOrDefault("bio", 0);`
      ),
      S('io', L('Արտածում և բացառություններ', 'Вывод и исключения', 'Output & Exceptions'),
        L('try-with-resources ավտոմատ փակում է ռեսուրսները։', 'System.out.println выводит строку; try управляет ошибками.', 'Use try-with-resources for safe I/O cleanup.'),
        `try {\n  System.out.println("Score: " + avg);\n} catch (Exception e) {\n  e.printStackTrace();\n}`
      ),
    ],
    cheatsheet: [
      { token: 'public static void', description: L('Ստատիկ մեթոդ', 'Статический метод', 'Static method') },
      { token: 'a.equals(b)', description: L('Օբյեկտի/տողի համեմատում', 'Сравнение объектов/строк', 'Value equality') },
      { token: 'List<T> / Map<K,V>', description: L('Հիմնական հավաքածուներ', 'Коллекции', 'Generic collections') },
      { token: 'record Foo(int x)', description: L('Անփոփոխ տվյալների դաս', 'Неизменяемый класс данных', 'Data record') },
      { token: '.stream().filter()', description: L('Ֆունկցիոնալ հոսք', 'Обработка потока', 'Stream pipeline') },
      { token: 'System.out.println', description: L('Արտածում էկրանին', 'Вывод в консоль', 'Print line') },
    ],
  },
  javascript: {
    intro: L(
      'JavaScript-ը (1995) համացանցի լեզուն է․ աշխատում է բոլոր դիտարկիչներում և սերվերներում (Node.js)։',
      'JavaScript (1995) — главный язык веба: работает в каждом браузере, на сервере (Node.js) и в мобильных приложениях.',
      'JavaScript (1995) powers interactive browsers, Node.js servers, and cross-platform apps with async-first design.'
    ),
    sections: [
      S('types', L('let, const և Template Literals', 'let, const и шаблонные строки', 'Variables & Strings'),
        L('Օգտագործեք const լռելյայն, let՝ երբ արժեքը փոխվում է (խուսափեք var-ից)։', 'Используйте const по умолчанию и let при переназначении.', 'Prefer const by default; use backticks for interpolation.'),
        `const app = "Mitq AI";\nlet score = 95;\nconst msg = \`\${app}: \${score}%\`;`
      ),
      S('control', L('Խիստ համեմատում (===)', 'Строгое сравнение (===)', 'Conditionals'),
        L('Միշտ օգտագործեք === և ?? (nullish coalescing)։', 'Всегда используйте === вместо ==.', 'Always prefer strict equality (===) and ?. / ?? operators.'),
        `const label = score >= 90 ? "Excellent" : "Good";\nconst user = profile?.name ?? "Guest";`
      ),
      S('loops', L('map, filter, reduce և for..of', 'map, filter, reduce и for..of', 'Iteration'),
        L('Զանգվածային մեթոդները պահպանում են անփոփոխությունը (immutability)։', 'Функциональные методы массивов — основа современного JS.', 'Transform arrays cleanly with map, filter, and reduce.'),
        `const nums = [1, 2, 3, 4];\nconst doubled = nums.map((n) => n * 2);\nconst sum = nums.reduce((acc, n) => acc + n, 0);`
      ),
      S('functions', L('Arrow ֆունկցիաներ և async/await', 'Стрелочные функции и async/await', 'Functions & Async'),
        L('async/await պարզեցնում է Promise-ների հետ աշխատանքը։', 'async/await делает асинхронный код похожим на синхронный.', 'Arrow functions and async/await make modern JS concise.'),
        `const add = (a, b) => a + b;\nasync function loadData(url) {\n  const res = await fetch(url);\n  return res.json();\n}`
      ),
      S('structures', L('Օբյեկտներ և Destructuring', 'Объекты и деструктуризация', 'Objects & Spread'),
        L('Spread (...) պատճենում և միավորում է օբյեկտներն ու զանգվածները։', 'Деструктуризация и spread упрощают работу с состоянием.', 'Use destructuring and spread syntax for immutable updates.'),
        `const student = { name: "Aram", grade: 11 };\nconst { name } = student;\nconst updated = { ...student, grade: 12 };`
      ),
      S('io', L('Console և JSON', 'Console и JSON', 'Output & JSON'),
        L('JSON.stringify և JSON.parse փոխակերպում են տվյալները։', 'JSON встроен в язык для работы с API и хранилищем.', 'Serialize payloads cleanly via native JSON helpers.'),
        `console.log(msg);\nconst json = JSON.stringify(updated);\nconst parsed = JSON.parse(json);`
      ),
    ],
    cheatsheet: [
      { token: 'const / let', description: L('Բլոկային փոփոխականներ', 'Переменные с блочной областью', 'Block bindings') },
      { token: '=== / !==', description: L('Խիստ համեմատում', 'Строгое равенство', 'Strict equality') },
      { token: '(x) => expr', description: L('Arrow ֆունկցիա', 'Стрелочная функция', 'Arrow function') },
      { token: 'async / await', description: L('Ասինխրոն կոդ', 'Асинхронные операции', 'Async flow') },
      { token: '?. / ??', description: L('Անվտանգ հասանելիություն', 'Опциональная цепочка', 'Optional chaining / nullish') },
      { token: '{ ...obj }', description: L('Պատճենում (spread)', 'Копирование объекта', 'Spread copy') },
    ],
  },
  php: {
    intro: L(
      'PHP-ն (1995) սերվերային վեբ լեզու է, որի վրա աշխատում է համացանցի մեծ մասը (WordPress, Laravel)։',
      'PHP (1995) — популярный серверный язык для веба и фреймворков вроде Laravel и Symfony.',
      'PHP (1995) powers a huge share of the web, modernized with strict types, match expressions, and Laravel.'
    ),
    sections: [
      S('types', L('Փոփոխականներ ($)', 'Переменные ($)', 'Variables & Types'),
        L('Բոլոր փոփոխականները սկսվում են $ նշանով։', 'Все переменные начинаются с символа $.', 'Every variable starts with a $ prefix.'),
        `<?php\ndeclare(strict_types=1);\n$name = "Mitq AI";\n$score = 95;`
      ),
      S('control', L('Պայմանական բլոկներ և match', 'Условия (if / match)', 'Conditionals'),
        L('PHP 8+ աջակցում է խիստ match արտահայտություն։', 'Выражение match возвращает значение без break.', 'PHP 8 match expressions are strict and return values.'),
        `$grade = match (true) {\n  $score >= 90 => "A",\n  $score >= 75 => "B",\n  default => "C",\n};`
      ),
      S('loops', L('Ցիկլեր (foreach)', 'Циклы (foreach)', 'Loops'),
        L('foreach աշխատում է և՛ զանգվածների, և՛ ասոցիատիվ բառարանների հետ։', 'Удобный перебор ключей и значений массива.', 'Iterate associative arrays via foreach ($arr as $k => $v).'),
        `foreach (["math" => 95, "chem" => 90] as $subj => $val) {\n  echo "$subj: $val\\n";\n}`
      ),
      S('functions', L('Տիպավորված ֆունկցիաներ', 'Типизированные функции', 'Functions'),
        L('Ժամանակակից PHP-ն աջակցում է արգումենտների և վերադարձի տիպեր։', 'Указывайте типы параметров и возвращаемого значения.', 'Declare parameter and return types cleanly.'),
        `function add(int $a, int $b): int {\n  return $a + $b;\n}`
      ),
      S('structures', L('Զանգվածներ և դասեր', 'Массивы и классы', 'Arrays & Classes'),
        L('Constructor property promotion կրճատում է դասերի կոդը։', 'PHP 8 упрощает объявление свойств прямо в конструкторе.', 'Use PHP 8 constructor property promotion.'),
        `class Student {\n  public function __construct(\n    public string $name,\n    public int $grade\n  ) {}\n}`
      ),
      S('io', L('Արտածում և JSON', 'Вывод и JSON', 'Output & JSON'),
        L('echo տպում է էջում, json_encode ստեղծում է JSON։', 'json_encode/decode встроены в стандартную библиотеку.', 'Output HTML/text with echo and serialize via json_encode.'),
        `echo json_encode(["app" => $name, "grade" => $grade]);`
      ),
    ],
    cheatsheet: [
      { token: '$var', description: L('Փոփոխականի անուն', 'Объявление переменной', 'Variable sigil') },
      { token: '=>', description: L('Բանալի-արժեք կապ', 'Пара ключ-значение', 'Key/value & match arrow') },
      { token: '->', description: L('Օբյեկտի մեթոդ/դաշտ', 'Доступ к свойству объекта', 'Object access') },
      { token: 'match ($x)', description: L('Խիստ ընտրություն (PHP 8)', 'Строгий выбор', 'Match expression') },
      { token: 'echo', description: L('Արտածում', 'Вывод текста', 'Print output') },
      { token: 'json_encode()', description: L('JSON ձևափոխում', 'Кодирование JSON', 'Serialize JSON') },
    ],
  },
  ruby: {
    intro: L(
      'Ruby-ն (1995) ստեղծվել է ծրագրավորողի երջանկության համար՝ բնական, արտահայտիչ սինտաքսով և Rails էկոհամակարգով։',
      'Ruby (1995) создан для удовольствия разработчика: лаконичный синтаксис, всё является объектом, мощный Rails.',
      'Ruby (1995) prioritizes developer joy with readable English-like blocks, pure OOP, and Rails productivity.'
    ),
    sections: [
      S('types', L('Օբյեկտներ և սիմվոլներ', 'Объекты и символы', 'Objects & Symbols'),
        L(':symbol արժեքները թեթև անփոփոխ նույնականացուցիչներ են։', 'Символы (:name) идеально подходят для ключей хеша.', 'Symbols (:key) serve as lightweight immutable identifiers.'),
        `name = "Mitq AI"\nscore = 95\nputs "#{name} => #{score}"`
      ),
      S('control', L('Պայմանական բլոկներ (if / unless)', 'Условия (if / unless)', 'Conditionals'),
        L('unless-ը if not-ի ընթերցվող տարբերակն է։', 'unless читается как «если не».', 'Ruby adds expressive unless and trailing modifiers.'),
        `puts "Top score" if score >= 90\nputs "Needs work" unless score >= 50`
      ),
      S('loops', L('Իտերատորներ և բլոկներ', 'Итераторы и блоки', 'Blocks & Iterators'),
        L('each, map, select օգտագործում են do ... end կամ { } բլոկներ։', 'Вместо циклов принято вызывать методы с блоками.', 'Prefer each, map, select, and times over raw loops.'),
        `5.times { |i| puts i + 1 }\nsquares = [1, 2, 3].map { |n| n * n }`
      ),
      S('functions', L('Մեթոդներ (def ... end)', 'Методы (def ... end)', 'Methods'),
        L('Վերջին արտահայտությունն ավտոմատ վերադարձվում է։', 'Возвращается последнее выражение (return не обязателен).', 'Implicit return sends back the last evaluated expression.'),
        `def greet(name = "Student")\n  "Hello, #{name}!"\nend`
      ),
      S('structures', L('Զանգվածներ, հեշեր և դասեր', 'Массивы, хеши и классы', 'Hashes & Classes'),
        L('attr_accessor ավտոմատ ստեղծում է getter և setter մեթոդներ։', 'attr_accessor избавляет от ручных геттеров и сеттеров.', 'Use attr_accessor and compact hash syntax.'),
        `class Student\n  attr_accessor :name, :score\n  def initialize(name, score)\n    @name, @score = name, score\n  end\nend\ninfo = { app: "Mitq AI", year: 2026 }`
      ),
      S('io', L('Մուտք և ելք', 'Ввод и вывод', 'Input & Output'),
        L('puts տպում է նոր տողով, gets.chomp կարդում է մուտքը։', 'gets.chomp считывает строку без символа переноса.', 'Use puts to print lines and gets.chomp to read input.'),
        `print "Name: "\nuser = gets.chomp\nputs "Welcome, #{user}!"`
      ),
    ],
    cheatsheet: [
      { token: 'puts / print', description: L('Արտածում էկրանին', 'Вывод в консоль', 'Console output') },
      { token: '"#{expr}"', description: L('Տողի ներմուծում', 'Интерполяция строк', 'String interpolation') },
      { token: 'unless cond', description: L('Եթե կեղծ է', 'Условие «если не»', 'Negated if') },
      { token: '.map { |x| ... }', description: L('Ձևափոխել ցուցակը', 'Преобразование массива', 'Map block') },
      { token: 'attr_accessor', description: L('Getter և setter', 'Геттеры и сеттеры', 'Property accessors') },
      { token: ':symbol', description: L('Անփոփոխ սիմվոլ', 'Символ-ключ', 'Immutable symbol') },
    ],
  },
};
