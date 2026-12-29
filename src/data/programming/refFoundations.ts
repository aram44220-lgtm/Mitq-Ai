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

export const REF_FOUNDATIONS: Record<string, LanguageReference> = {
  pascal: {
    intro: L(
      'Pascal-ը (1970) Նիկլաուս Վիրտի կառուցվածքային ուսումնական լեզուն է՝ հստակ տիպերով և մաքուր բլոկներով։',
      'Pascal (1970) Никлауса Вирта создан для обучения чистому структурному программированию и строгой типизации.',
      'Niklaus Wirth’s Pascal (1970) teaches disciplined structured programming with strong static typing.'
    ),
    sections: [
      S('types', L('Փոփոխականներ (var)', 'Переменные (var)', 'Variables & Types'),
        L('Բոլոր փոփոխականները հայտարարվում են var բաժնում։', 'Переменные перечисляются в секции var до begin.', 'Declare typed variables inside the var block before begin.'),
        `var\n  age: integer = 17;\n  score: real = 9.5;\n  name: string = 'Mitq AI';`
      ),
      S('control', L('Պայմանական բլոկներ', 'Условия (if / case)', 'Conditionals'),
        L('Պայմաններում օգտագործվում է =, <> և begin/end։', 'Равенство пишется =, неравенство <>.', 'Equality uses = and inequality uses <>.'),
        `if age >= 16 then\n  writeln('Senior')\nelse\n  writeln('Junior');`
      ),
      S('loops', L('Ցիկլեր (for / while)', 'Циклы (for / while)', 'Loops'),
        L('for i := 1 to n do կրկնում է տրված միջակայքում։', 'Цикл for поддерживает to и downto.', 'For loops iterate upward (to) or downward (downto).'),
        `for i := 1 to 5 do\n  writeln(i * i);`
      ),
      S('functions', L('Ֆունկցիաներ և պրոցեդուրաներ', 'Функции и процедуры', 'Functions'),
        L('function վերադարձնում է արժեք, procedure՝ ոչ։', 'Функция возвращает результат через имя функции.', 'Return a value by assigning to Result or the function name.'),
        `function Add(a, b: integer): integer;\nbegin\n  Result := a + b;\nend;`
      ),
      S('structures', L('Գրառումներ (record) և զանգվածներ', 'Записи (record) и массивы', 'Records & Arrays'),
        L('record խմբավորում է տարբեր տիպերի դաշտերը։', 'record объединяет поля в структуру.', 'Records group named fields cleanly.'),
        `type TPoint = record\n  x, y: integer;\nend;\nvar nums: array[1..5] of integer;`
      ),
      S('io', L('Մուտք և ելք', 'Ввод и вывод', 'Input & Output'),
        L('readln կարդում է տողը, writeln տպում է նոր տողով։', 'writeln переводит строку после вывода.', 'Use readln to read input and writeln to print lines.'),
        `writeln('Score: ', score:0:1);\nreadln(name);`
      ),
    ],
    cheatsheet: [
      { token: 'var x: integer;', description: L('Հայտարարել փոփոխական', 'Объявление переменной', 'Variable declaration') },
      { token: ':=', description: L('Վերագրման նշան', 'Присваивание', 'Assignment operator') },
      { token: '<>', description: L('Հավասար չէ', 'Не равно', 'Not equal') },
      { token: 'record ... end', description: L('Տվյալների կառուցվածք', 'Структура данных', 'Struct/record') },
      { token: 'for i := 1 to n', description: L('Հաշվիչով ցիկլ', 'Цикл по диапазону', 'Range loop') },
      { token: 'writeln()', description: L('Տպել նոր տողով', 'Вывод со строкой', 'Print line') },
    ],
  },
  c: {
    intro: L(
      'C-ն (1972) ժամանակակից համակարգերի հիմքն է․ արագ, փոքր և ուղղակի մուտքով դեպի հիշողություն ու ցուցիչներ։',
      'C (1972) — фундамент операционных систем, драйверов и встроенной электроники с прямым доступом к памяти.',
      'C (1972) powers OS kernels, compilers, and embedded firmware through minimal abstractions and direct memory access.'
    ),
    sections: [
      S('types', L('Հիմնական տիպեր', 'Базовые типы', 'Primitive Types'),
        L('Տիպերը խիստ ստատիկ են և համապատասխանում են ապարատային բայթերին։', 'Типы точно отражают размер в байтах.', 'Static types map cleanly onto machine bytes.'),
        `int count = 10;\ndouble pi = 3.14159;\nchar grade = 'A';\nconst char *name = "Mitq AI";`
      ),
      S('control', L('Պայմաններ (if / switch)', 'Ветвление (if / switch)', 'Control Flow'),
        L('Օգտագործվում է == համեմատման համար և break switch-ում։', 'Не забывайте break внутри switch.', 'Always terminate switch cases with break unless falling through.'),
        `if (count > 0) {\n  puts("positive");\n} else {\n  puts("zero/neg");\n}`
      ),
      S('loops', L('Ցիկլեր (for / while)', 'Циклы (for / while)', 'Loops'),
        L('Դասական 3-մասանի for ցիկլ, որն ընդունեցին բազմաթիվ լեզուներ։', 'Классический цикл for (init; cond; step).', 'C invented the ubiquitous three-clause for loop.'),
        `for (int i = 0; i < 5; i++) {\n  printf("%d\\n", i);\n}`
      ),
      S('functions', L('Ֆունկցիաներ և ցուցիչներ', 'Функции и указатели', 'Functions & Pointers'),
        L('* բացում է հասցեի պարունակությունը, & վերցնում է հասցեն։', '& берёт адрес переменной, * разыменовывает указатель.', 'Pass pointers to mutate caller memory or avoid copies.'),
        `void inc(int *p) {\n  (*p)++;\n}\nint x = 5; inc(&x);`
      ),
      S('structures', L('Կառուցվածքներ (struct) և զանգվածներ', 'Структуры (struct) и массивы', 'Structs & Memory'),
        L('malloc / free կառավարում են դինամիկ հիշողությունը։', 'Динамическая память выделяется через malloc и освобождается free.', 'Pair every malloc with free to avoid leaks.'),
        `typedef struct { int x, y; } Point;\nPoint p = { 3, 4 };\nint *buf = malloc(10 * sizeof(int));\nfree(buf);`
      ),
      S('io', L('Ստանդարտ մուտք/ելք (stdio.h)', 'Ввод и вывод (stdio.h)', 'Standard I/O'),
        L('printf ֆորմատավորում է ելքը (%d, %s, %f)։', 'printf использует спецификаторы %d, %s, %.2f.', 'Include <stdio.h> for printf and scanf.'),
        `#include <stdio.h>\nint main(void) {\n  printf("Hello %s: %d\\n", "Mitq", 100);\n  return 0;\n}`
      ),
    ],
    cheatsheet: [
      { token: 'int / double / char', description: L('Հիմնական տվյալների տիպեր', 'Базовые типы', 'Core value types') },
      { token: '&x / *ptr', description: L('Հասցե և ցուցիչ', 'Адрес и разыменование', 'Address-of / dereference') },
      { token: 'struct', description: L('Տվյալների կառուցվածք', 'Составная структура', 'Composite record') },
      { token: 'malloc / free', description: L('Հիշողության կառավարում', 'Динамическая память', 'Heap allocation / free') },
      { token: '#include <...>', description: L('Գրադարանի միացում', 'Подключение заголовка', 'Header include') },
      { token: 'printf("%d", n)', description: L('Ֆորմատավորված տպում', 'Форматированный вывод', 'Formatted print') },
    ],
  },
  prolog: {
    intro: L(
      'Prolog-ը (1972) տրամաբանական լեզու է․ նկարագրում եք փաստերն ու կանոնները, իսկ համակարգը գտնում է պատասխանը։',
      'Prolog (1972) — логический язык: вы задаёте факты и правила, а интерпретатор сам ищет решение.',
      'Prolog (1972) lets you declare facts and logical rules while its unification engine searches for answers.'
    ),
    sections: [
      S('types', L('Փաստեր և ատոմներ', 'Факты и атомы', 'Facts & Atoms'),
        L('Փոքրատառով բառերը ատոմներ են, մեծատառով՝ փոփոխականներ։', 'Строчные имена — атомы, с заглавной буквы — переменные.', 'Lowercase identifiers are atoms; Uppercase are logic variables.'),
        `parent(aram, ani).\nparent(ani, dave).`
      ),
      S('control', L('Կանոններ (:-)', 'Правила (:-)', 'Rules'),
        L(':- նշանակում է «եթե», ստորակետը՝ տրամաբանական «ԵՎ»։', ':- читается как «если», запятая — логическое И.', ':- means “if”; commas mean logical AND.'),
        `grandparent(X, Z) :-\n  parent(X, Y),\n  parent(Y, Z).`
      ),
      S('loops', L('Ռեկուրսիա և որոնում', 'Рекурсия и перебор', 'Recursion & Backtracking'),
        L('Ցիկլերի փոխարեն Prolog-ն օգտագործում է ռեկուրսիա։', 'Итерация строится на рекурсивных правилах.', 'Recursive clauses replace imperative loops.'),
        `ancestor(X, Y) :- parent(X, Y).\nancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).`
      ),
      S('functions', L('Հարցումներ (Queries)', 'Запросы', 'Queries'),
        L('?- հարցնում է բոլոր համապատասխանող լուծումները։', '?- запускает поиск значений переменных.', 'Queries trigger unification and backtracking search.'),
        `?- grandparent(aram, Who).\n% Who = dave.`
      ),
      S('structures', L('Ցուցակներ ([H|T])', 'Списки ([H|T])', 'Lists & Pattern Match'),
        L('[Head|Tail] բաժանում է ցուցակը առաջին տարրի և մնացածի։', '[H|T] делит список на голову и хвост.', 'Deconstruct lists directly using [Head|Tail].'),
        `sum_list([], 0).\nsum_list([H|T], S) :-\n  sum_list(T, S1), S is H + S1.`
      ),
      S('io', L('Արտածում (write / nl)', 'Вывод (write / nl)', 'Output'),
        L('write տպում է արժեքը, nl անցնում է նոր տողի։', 'write выводит терм, nl переносит строку.', 'Use write/1 and nl/0 for terminal output.'),
        `greet(Name) :-\n  write('Hello, '), write(Name), nl.`
      ),
    ],
    cheatsheet: [
      { token: ':-', description: L('Կանոնի սահմանում (եթե)', 'Логическое «если»', 'Rule implication (if)') },
      { token: 'X, Y', description: L('Տրամաբանական փոփոխականներ', 'Переменные (с заглавной)', 'Logic variables') },
      { token: '[H|T]', description: L('Ցուցակի գլուխ և պոչ', 'Голова и хвост списка', 'Head and tail split') },
      { token: 'is', description: L('Թվաբանական հաշվարկ', 'Арифметическое вычисление', 'Evaluate arithmetic') },
      { token: '?- goal.', description: L('Հարցում դեպի բազա', 'Запрос на поиск решения', 'Execute query') },
      { token: '!', description: L('Կտրել որոնումը (cut)', 'Отсечение поиска (cut)', 'Cut backtracking') },
    ],
  },
  smalltalk: {
    intro: L(
      'Smalltalk-ում (1972) բացարձակ ամեն ինչ օբյեկտ է, և հաշվարկներն արվում են հաղորդագրություններ ուղարկելով։',
      'В Smalltalk (1972) абсолютно всё является объектом, включая числа, классы и блоки кода.',
      'Smalltalk (1972) embodies pure OOP: everything is an object communicating solely by sending messages.'
    ),
    sections: [
      S('types', L('Օբյեկտներ և վերագրում', 'Объекты и переменные', 'Objects & Variables'),
        L('Տեղական փոփոխականները հայտարարվում են ուղղահայաց գծերով՝ | x |։', 'Локальные переменные пишутся между | |.', 'Declare local variables between vertical bars.'),
        `| count name |\ncount := 42.\nname := 'Mitq AI'.`
      ),
      S('control', L('Պայմանները որպես հաղորդագրություն', 'Условия как сообщения', 'Message Conditionals'),
        L('ifTrue: / ifFalse: ուղարկվում են Boolean օբյեկտին։', 'Даже if — это сообщение объекту Boolean.', 'Boolean objects respond to ifTrue:ifFalse: blocks.'),
        `count > 10\n  ifTrue: [ Transcript show: 'High' ]\n  ifFalse: [ Transcript show: 'Low' ].`
      ),
      S('loops', L('Ցիկլեր (timesRepeat:)', 'Циклы (timesRepeat:)', 'Block Loops'),
        L('Կոդի բլոկները փակված են [] փակագծերում։', 'Замыкания (блоки) записываются в [].', 'Numbers iterate directly using timesRepeat: or to:do:.'),
        `1 to: 5 do: [ :i |\n  Transcript show: i printString; cr\n].`
      ),
      S('functions', L('Բլոկներ և մեթոդներ', 'Блоки и методы', 'Blocks & Methods'),
        L('Բլոկները կարող են ընդունել պարամետրեր՝ [ :x | x * 2 ]։', 'Блоки передаются как обычные объекты.', 'Blocks act as first-class closures.'),
        `| double |\ndouble := [ :x | x * 2 ].\ndouble value: 7.  " => 14 "`
      ),
      S('structures', L('Հավաքածուներ (OrderedCollection)', 'Коллекции', 'Collections'),
        L('collect:, select: և inject:into: մաքուր ֆունկցիոնալ մեթոդներ են։', 'Богатые методы обработки коллекций.', 'Chain collect: and select: elegantly on arrays.'),
        `#(1 2 3 4) select: [ :n | n even ].\n" => #(2 4) "`
      ),
      S('io', L('Արտածում (Transcript)', 'Вывод (Transcript)', 'Transcript I/O'),
        L('Transcript show: տպում է տեքստը, cr՝ նոր տող։', 'Transcript служит консолью вывода.', 'Send show: and cr to Transcript.'),
        `Transcript show: 'Hello, Mitq AI'; cr.`
      ),
    ],
    cheatsheet: [
      { token: '| a b |', description: L('Տեղական փոփոխականներ', 'Локальные переменные', 'Local variables') },
      { token: ':=', description: L('Վերագրում', 'Присваивание', 'Assignment') },
      { token: '[ :x | ... ]', description: L('Կոդի բլոկ / closure', 'Блок кода (лямбда)', 'Closure block') },
      { token: 'ifTrue:ifFalse:', description: L('Պայմանական հաղորդագրություն', 'Условное сообщение', 'Branching message') },
      { token: 'select: / collect:', description: L('Ֆիլտր և ձևափոխում', 'Фильтр и map', 'Filter and map') },
      { token: 'Transcript show:', description: L('Տպել տեքստ', 'Вывод текста', 'Print output') },
    ],
  },
  sql: {
    intro: L(
      'SQL-ը (1974) ռելյացիոն տվյալների բազաների ունիվերսալ հարցման լեզուն է՝ աղյուսակների, միացումների և ագրեգացիաների համար։',
      'SQL (1974) — универсальный декларативный язык запросов для работы с таблицами, связями и аналитикой.',
      'SQL (1974) is the declarative language of relational databases: querying, joining, aggregating, and updating tables.'
    ),
    sections: [
      S('types', L('Աղյուսակի ստեղծում (DDL)', 'Создание таблиц (CREATE)', 'Schema & Types'),
        L('Ստեղծում է սյունակներ տիպերով՝ INT, TEXT, BOOLEAN, DECIMAL։', 'Типы колонок описывают структуру таблицы.', 'Define relational columns with primary keys and constraints.'),
        `CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name TEXT NOT NULL,\n  score INT DEFAULT 0\n);`
      ),
      S('control', L('Ֆիլտրում և CASE', 'Фильтрация (WHERE / CASE)', 'Filtering & CASE'),
        L('WHERE ընտրում է տողերը, CASE՝ հաշվում պայմանական արժեք։', 'WHERE отбирает строки, CASE задаёт ветвление.', 'Filter rows with WHERE and branch values with CASE.'),
        `SELECT name,\n  CASE WHEN score >= 90 THEN 'A' ELSE 'B' END AS grade\nFROM students\nWHERE score >= 70;`
      ),
      S('loops', L('Խմբավորում և ագրեգացիա', 'Группировка (GROUP BY)', 'Aggregation'),
        L('GROUP BY փոխարինում է ցիկլերին՝ հաշվելով COUNT, AVG, SUM։', 'Агрегация выполняется над группами строк.', 'Summarize sets declaratively with GROUP BY and HAVING.'),
        `SELECT grade, COUNT(*) AS total, AVG(score) AS avg_score\nFROM students\nGROUP BY grade\nHAVING COUNT(*) > 5;`
      ),
      S('functions', L('Միացումներ (JOIN)', 'Объединения (JOIN)', 'Joins'),
        L('INNER JOIN և LEFT JOIN միացնում են կապված աղյուսակները։', 'JOIN связывает строки из разных таблиц по ключу.', 'Combine normalized tables via foreign keys.'),
        `SELECT s.name, c.title\nFROM students s\nLEFT JOIN courses c ON c.id = s.course_id;`
      ),
      S('structures', L('Ենթահարցումներ և CTE', 'Подзапросы и CTE (WITH)', 'CTEs & Ordering'),
        L('WITH ստեղծում է ընթերցվող ժամանակավոր հարցում։', 'WITH разбивает сложный запрос на понятные шаги.', 'Structure complex queries cleanly using WITH CTEs.'),
        `WITH top_students AS (\n  SELECT * FROM students WHERE score >= 90\n)\nSELECT name FROM top_students ORDER BY score DESC LIMIT 5;`
      ),
      S('io', L('Տվյալների փոփոխում (DML)', 'Запись и обновление', 'Insert, Update, Delete'),
        L('INSERT ավելացնում է տող, UPDATE փոփոխում է, DELETE՝ ջնջում։', 'Всегда добавляйте WHERE к UPDATE и DELETE.', 'Always pair UPDATE/DELETE with an explicit WHERE clause.'),
        `INSERT INTO students (id, name, score) VALUES (1, 'Aram', 95);\nUPDATE students SET score = 98 WHERE id = 1;\nDELETE FROM students WHERE id = 1;`
      ),
    ],
    cheatsheet: [
      { token: 'SELECT ... FROM', description: L('Ընտրել տվյալներ', 'Выборка столбцов', 'Query columns') },
      { token: 'WHERE', description: L('Ֆիլտրել տողերը', 'Фильтрация строк', 'Filter rows') },
      { token: 'JOIN ... ON', description: L('Միացնել աղյուսակները', 'Связь таблиц', 'Combine tables') },
      { token: 'GROUP BY', description: L('Խմբավորել արդյունքները', 'Группировка', 'Aggregate groups') },
      { token: 'ORDER BY ... LIMIT', description: L('Տեսակավորել և սահմանափակել', 'Сортировка и лимит', 'Sort & limit') },
      { token: 'INSERT / UPDATE', description: L('Ավելացնել և թարմացնել', 'Вставка и изменение', 'Insert / mutate rows') },
    ],
  },
  cpp: {
    intro: L(
      'C++-ը (1985) միավորում է C-ի արագությունը դասերի, շաբլոնների և ժամանակակից STL գրադարանի հետ։',
      'C++ (1985) сочетает производительность на уровне железа с ООП, шаблонами и мощной STL.',
      'C++ (1985) blends zero-overhead systems speed with RAII, generics (templates), and the STL.'
    ),
    sections: [
      S('types', L('Տիպեր և auto', 'Типы и auto', 'Types & auto'),
        L('std::string և auto դարձնում են ժամանակակից C++-ն անվտանգ և պարզ։', 'auto выводит тип автоматически на этапе компиляции.', 'Use auto, const, and std::string in modern C++.'),
        `#include <string>\nauto count = 42;\nconst double pi = 3.14159;\nstd::string app = "Mitq AI";`
      ),
      S('control', L('Պայմանական հրամաններ', 'Условия (if / else)', 'Control Flow'),
        L('Աջակցում է if նախաինիցիալիզացիա (C++17)։', 'Современный C++ поддерживает if с объявлением переменной.', 'Standard brace conditionals with short-circuit logic.'),
        `if (count >= 10) {\n  std::cout << "Ready\\n";\n} else {\n  std::cout << "Low\\n";\n}`
      ),
      S('loops', L('Range-based for ցիկլ', 'Цикл range-for', 'Range Loops'),
        L('for (const auto& x : items) արագ ու անվտանգ է։', 'Передача по ссылке избегает лишнего копирования.', 'Iterate containers safely by const reference.'),
        `std::vector<int> nums = {1, 2, 3, 4};\nfor (const auto& n : nums) {\n  std::cout << n << " ";\n}`
      ),
      S('functions', L('Ֆունկցիաներ և շաբլոններ', 'Функции и шаблоны', 'Functions & Templates'),
        L('template<typename T> գրում է ունիվերսալ կոդ։', 'Шаблоны создают типобезопасные обобщённые функции.', 'Templates generate zero-cost generic code.'),
        `template <typename T>\nT add(T a, T b) { return a + b; }\nauto res = add(3, 4);`
      ),
      S('structures', L('STL և դասեր', 'Классы и контейнеры STL', 'Classes & STL'),
        L('std::vector, std::map և smart pointers (unique_ptr)։', 'Предпочитайте vector и smart pointers ручному new/delete.', 'Use RAII containers and smart pointers over raw new/delete.'),
        `#include <vector>\n#include <memory>\nauto p = std::make_unique<int>(42);\nstd::vector<std::string> tags = {"ai", "code"};`
      ),
      S('io', L('Մուտք և ելք (iostream)', 'Потоки (iostream)', 'Streams I/O'),
        L('std::cout արտածում է, std::cin կարդում է։', 'Используйте потоки cout / cin.', 'Stream formatted output with std::cout.'),
        `#include <iostream>\nint main() {\n  std::cout << "Hello, Mitq AI!\\n";\n}`
      ),
    ],
    cheatsheet: [
      { token: 'auto x = ...', description: L('Տիպի ավտոմատ բացահայտում', 'Вывод типа', 'Type deduction') },
      { token: 'const T& x', description: L('Կարդալու հղում (առանց պատճենման)', 'Константная ссылка', 'Const reference') },
      { token: 'std::vector<T>', description: L('Դինամիկ զանգված', 'Динамический массив', 'Dynamic array') },
      { token: 'std::unique_ptr', description: L('Խելացի ցուցիչ (RAII)', 'Умный указатель', 'Owned smart pointer') },
      { token: 'template<typename T>', description: L('Ունիվերսալ շաբլոն', 'Обобщённый шаблон', 'Generic template') },
      { token: 'std::cout <<', description: L('Արտածում հոսքով', 'Вывод в консоль', 'Output stream') },
    ],
  },
  erlang: {
    intro: L(
      'Erlang-ը (1986) կառուցված է անխափան, բարձր զուգահեռ համակարգերի համար՝ թեթև պրոցեսներով և հաղորդագրություններով։',
      'Erlang (1986) создан для отказоустойчивых систем связи с миллионами лёгких изолированных процессов.',
      'Erlang (1986) enables fault-tolerant distributed systems using lightweight actor processes and message passing.'
    ),
    sections: [
      S('types', L('Անփոփոխ փոփոխականներ', 'Неизменяемые данные', 'Immutability & Atoms'),
        L('Փոփոխականները սկսվում են մեծատառով և կարող են վերագրվել միայն մեկ անգամ։', 'Переменные неизменяемы и пишутся с большой буквы.', 'Variables start Uppercase and bind once.'),
        `Name = "Mitq AI",\nStatus = ok,\nCount = 42.`
      ),
      S('control', L('Pattern Matching և case', 'Сопоставление с образцом', 'Pattern Matching'),
        L('case ստուգում է արժեքի կառուցվածքը։', 'Ветвление строится через pattern matching.', 'Branch directly by matching tuples and atoms.'),
        `case Result of\n  {ok, Val} -> Val;\n  {error, _} -> 0\nend.`
      ),
      S('loops', L('Ռեկուրսիա և lists:map', 'Рекурсия и списки', 'Recursion & Lists'),
        L('Ցիկլերը փոխարինվում են ռեկուրսիայով և list comprehensions-ով։', 'Используйте list comprehension для преобразований.', 'Use tail recursion or list comprehensions.'),
        `Squares = [X * X || X <- [1, 2, 3, 4]].\n% [1, 4, 9, 16]`
      ),
      S('functions', L('Մոդուլներ և ֆունկցիաներ', 'Модули и функции', 'Modules & Functions'),
        L('-export նշում է հասանելի ֆունկցիաները և նրանց արգումենտների թիվը։', 'Функции определяются с разной арностью (fact/1).', 'Export public functions with name/arity syntax.'),
        `-module(math_ex).\n-export([fact/1]).\nfact(0) -> 1;\nfact(N) -> N * fact(N - 1).`
      ),
      S('structures', L('Զուգահեռ պրոցեսներ (spawn / !)', 'Процессы и сообщения', 'Actor Processes'),
        L('! ուղարկում է հաղորդագրություն, receive՝ ընդունում։', 'Процессы общаются только сообщениями.', 'Actors communicate asynchronously via ! and receive.'),
        `Pid = spawn(fun() -> receive Msg -> io:format("~p~n", [Msg]) end end),\nPid ! {hello, mitq}.`
      ),
      S('io', L('Արտածում (io:format)', 'Вывод (io:format)', 'Formatted I/O'),
        L('~s տողերի, ~p կամայական արժեքի և ~n նոր տողի համար։', '~n переводит строку в io:format.', 'Use ~s, ~p, and ~n format verbs.'),
        `io:format("Hello, ~s!~n", ["Mitq AI"]).`
      ),
    ],
    cheatsheet: [
      { token: '{ok, Value}', description: L('Ստանդարտ կորտեժ', 'Стандартный кортеж', 'Tagged tuple') },
      { token: '[X || X <- L]', description: L('Ցուցակի գեներատոր', 'Генератор списка', 'List comprehension') },
      { token: 'spawn(Fun)', description: L('Նոր թեթև պրոցես', 'Запуск актора', 'Spawn lightweight process') },
      { token: 'Pid ! Msg', description: L('Ուղարկել հաղորդագրություն', 'Отправить сообщение', 'Send message') },
      { token: 'receive ... end', description: L('Ստանալ հաղորդագրություն', 'Приём сообщения', 'Receive message') },
      { token: 'io:format()', description: L('Տպել էկրանին', 'Вывод в консоль', 'Formatted output') },
    ],
  },
  perl: {
    intro: L(
      'Perl-ը (1987) հայտնի է տեքստի մշակման, սկրիպտավորման և ներկառուցված regex հնարավորություններով։',
      'Perl (1987) славится мощной обработкой текста и встроенными регулярными выражениями.',
      'Perl (1987) excelled at text processing, Unix automation, and first-class regular expressions.'
    ),
    sections: [
      S('types', L('Սկալյարներ, զանգվածներ և հեշեր', 'Скаляры, массивы и хеши', 'Sigils & Types'),
        L('$ սկալյար, @ զանգված, % հեշ (բառարան)։', 'Префикс указывает тип: $, @ или %.', 'Sigils denote data kind: $scalar, @array, %hash.'),
        `my $name = "Mitq AI";\nmy @nums = (1, 2, 3);\nmy %score = (math => 95, bio => 88);`
      ),
      S('control', L('Պայմանական բլոկներ', 'Условия (if / elsif)', 'Conditionals'),
        L('Թվերը համեմատվում են ==-ով, տողերը՝ eq-ով։', 'Для строк используется eq, для чисел ==.', 'Use == for numbers and eq for strings.'),
        `if ($name eq "Mitq AI") {\n  print "Welcome!\\n";\n}`
      ),
      S('loops', L('Ցիկլեր (foreach)', 'Циклы (foreach)', 'Loops'),
        L('foreach հարմար է զանգվածի տարրերով անցնելու համար։', 'Удобный перебор списков.', 'Iterate arrays cleanly with foreach.'),
        `foreach my $n (@nums) {\n  print "$n\\n";\n}`
      ),
      S('functions', L('Ենթածրագրեր (sub)', 'Функции (sub)', 'Subroutines'),
        L('Փաստարկները փոխանցվում են @_ զանգվածով։', 'Аргументы приходят в массиве @_.', 'Unpack parameters from @_.'),
        `sub add {\n  my ($a, $b) = @_;\n  return $a + $b;\n}`
      ),
      S('structures', L('Կանոնավոր արտահայտություններ (Regex)', 'Регулярные выражения', 'Built-in Regex'),
        L('=~ ստուգում է կամ փոխարինում (s///g) տեքստում։', '=~ применяет регулярное выражение напрямую.', 'Match and substitute strings natively with =~.'),
        `my $text = "Mitq 2026";\n$text =~ s/\\d+/AI/g;  # "Mitq AI"`
      ),
      S('io', L('Մուտք և ելք', 'Ввод и вывод', 'Input & Output'),
        L('chomp հեռացնում է վերջին նոր տողը։', 'chomp убирает перевод строки.', 'Read lines with <> and trim newlines with chomp.'),
        `my $line = <STDIN>;\nchomp($line);\nprint "Hi, $line\\n";`
      ),
    ],
    cheatsheet: [
      { token: '$x / @a / %h', description: L('Սկալյար, զանգված, հեշ', 'Скаляр, массив, хеш', 'Sigils by type') },
      { token: 'eq / ne', description: L('Տողերի համեմատում', 'Сравнение строк', 'String comparison') },
      { token: '=~ /pat/', description: L('Regex համընկնում', 'Поиск по regex', 'Regex match') },
      { token: 's/a/b/g', description: L('Գլոբալ փոխարինում', 'Замена текста', 'Global substitute') },
      { token: 'chomp($s)', description: L('Հեռացնել \\n-ը', 'Убрать перенос строки', 'Strip newline') },
      { token: 'sub name {}', description: L('Սահմանել ֆունկցիա', 'Объявление функции', 'Subroutine') },
    ],
  },
};
