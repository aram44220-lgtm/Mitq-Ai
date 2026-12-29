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

export const REF_MODERN: Record<string, LanguageReference> = {
  csharp: {
    intro: L(
      'C#-ը (2000) .NET հարթակի հիմնական լեզուն է՝ բեքենդ, դեսքթոփ և Unity խաղերի համար։',
      'C# (2000) — универсальный язык экосистемы .NET: бэкенд, десктоп и разработка игр на Unity.',
      'C# (2000) combines modern OOP, LINQ, and async/await for backend APIs, desktop apps, and Unity games.'
    ),
    sections: [
      S('types', L('Տիպեր և var', 'Типы и var', 'Types & Interpolation'),
        L('$"..." տողային ինտերպոլյացիան պարզ ու անվտանգ է։', 'Интерполяция строк пишется через $"...".', 'Use var, nullable annotations (string?), and $"..." strings.'),
        `var app = "Mitq AI";\nint score = 95;\nstring? note = null;\nConsole.WriteLine($"{app}: {score}");`
      ),
      S('control', L('Pattern Matching և switch', 'Условия и switch', 'Pattern Matching'),
        L('Relational patterns թույլ են տալիս գրել հակիրճ գնահատականներ։', 'Switch-выражения поддерживают диапазоны значений.', 'Express ranges cleanly with switch expressions.'),
        `string grade = score switch {\n  >= 90 => "A",\n  >= 75 => "B",\n  _ => "C"\n};`
      ),
      S('loops', L('foreach և LINQ', 'foreach и LINQ', 'Loops & LINQ'),
        L('LINQ-ը SQL-անման հարցումներ է բերում հենց C# կոդ։', 'LINQ объединяет коллекции в декларативные цепочки.', 'Query in-memory lists declaratively with LINQ.'),
        `var nums = new[] { 1, 2, 3, 4 };\nvar evens = nums.Where(n => n % 2 == 0).Select(n => n * 10);`
      ),
      S('functions', L('Մեթոդներ և async/await', 'Методы и async/await', 'Functions & Async'),
        L('Task<T> և async/await ապահովում են արագ ասինխրոն I/O։', 'Асинхронные операции строятся на Task<T>.', 'Write clean non-blocking code using Task and await.'),
        `async Task<int> AddAsync(int a, int b) {\n  await Task.Delay(10);\n  return a + b;\n}`
      ),
      S('structures', L('Records և Collections', 'Record и коллекции', 'Records & Collections'),
        L('record ստեղծում է անփոփոխ տվյալների տիպ մեկ տողով։', 'record компактно задаёт неизменяемый объект.', 'One-line records with value equality.'),
        `record Student(string Name, int Grade);\nvar map = new Dictionary<string, int> { ["math"] = 95 };`
      ),
      S('io', L('Արտածում (Console)', 'Ввод и вывод', 'Console I/O'),
        L('Console.WriteLine և Console.ReadLine։', 'Базовый ввод-вывод через класс Console.', 'Standard terminal I/O via System.Console.'),
        `Console.WriteLine($"Grade: {grade}");\nvar input = Console.ReadLine();`
      ),
    ],
    cheatsheet: [
      { token: 'var x = ...', description: L('Տիպի ստատիկ բացահայտում', 'Вывод типа', 'Implicit typing') },
      { token: '$"{val}"', description: L('Տողի ինտերպոլյացիա', 'Интерполяция строк', 'String interpolation') },
      { token: '.Where().Select()', description: L('LINQ ֆիլտր և ձևափոխում', 'Запросы LINQ', 'LINQ operators') },
      { token: 'record Foo(...)', description: L('Տվյալների անփոփոխ տիպ', 'Неизменяемый тип', 'Value record') },
      { token: 'async Task<T>', description: L('Ասինխրոն մեթոդ', 'Асинхронная задача', 'Async method') },
      { token: 'Console.WriteLine', description: L('Տպել տող', 'Вывод строки', 'Print line') },
    ],
  },
  scala: {
    intro: L(
      'Scala-ն (2004) միավորում է օբյեկտակողմնորոշված և ֆունկցիոնալ ծրագրավորումը JVM հարթակում։',
      'Scala (2004) объединяет ООП и мощное функциональное программирование на платформе JVM.',
      'Scala (2004) fuses OOP and functional programming on the JVM, driving Spark and scalable data engineering.'
    ),
    sections: [
      S('types', L('val (անփոփոխ) և var', 'val и var', 'Values & Types'),
        L('Նախընտրեք val՝ անվտանգ անփոփոխ տվյալների համար։', 'Используйте val для неизменяемых значений.', 'Default to val; interpolate strings with s"...".'),
        `val app: String = "Mitq AI"\nvar count: Int = 10\nprintln(s"$app: $count")`
      ),
      S('control', L('match արտահայտություն', 'Pattern matching (match)', 'Conditionals & Match'),
        L('if/else և match միշտ վերադարձնում են արժեք։', 'Конструкции if и match являются выражениями.', 'Every if and match evaluates to a value.'),
        `val label = count match\n  case 0 => "zero"\n  case n if n > 0 => "positive"\n  case _ => "negative"`
      ),
      S('loops', L('For-comprehensions', 'For-comprehension', 'Collection Loops'),
        L('map, filter և yield ստեղծում են նոր հավաքածուներ։', 'yield преобразует последовательности в новый список.', 'Transform immutable collections with for/yield.'),
        `val squares = for n <- 1 to 5 yield n * n\n// Vector(1, 4, 9, 16, 25)`
      ),
      S('functions', L('Ֆունկցիաներ և lambdas', 'Функции и лямбды', 'Functions'),
        L('def սահմանում է մեթոդ, _ նշանը՝ կարճ lambda։', 'Краткие лямбды удобно писать через _.', 'Define concise lambdas using placeholder syntax.'),
        `def add(a: Int, b: Int): Int = a + b\nval doubled = List(1, 2, 3).map(_ * 2)`
      ),
      S('structures', L('Case Class և Option', 'Case class и Option', 'Case Classes & Option'),
        L('Option (Some/None) պաշտպանում է NullPointerException-ից։', 'Option безопасно моделирует отсутствие значения.', 'Model optional values explicitly with Option.'),
        `case class Student(name: String, score: Int)\nval maybe: Option[Int] = Some(95)\nprintln(maybe.getOrElse(0))`
      ),
      S('io', L('Արտածում (println)', 'Вывод данных', 'Output'),
        L('println և s/f ինտերպոլյացիա։', 'Используйте println с s-строками.', 'Format and print easily with s-strings.'),
        `println(s"Result = \${add(5, 7)}")`
      ),
    ],
    cheatsheet: [
      { token: 'val / var', description: L('Անփոփոխ / փոփոխվող', 'Константа / переменная', 'Immutable / mutable') },
      { token: 'case class', description: L('Անփոփոխ մոդել', 'Класс данных', 'Data class') },
      { token: 'match / case', description: L('Կառուցվածքային ընտրություն', 'Сопоставление', 'Pattern matching') },
      { token: 'Option[T]', description: L('Some կամ None', 'Безопасный null', 'Optional value') },
      { token: 'for ... yield', description: L('Ցուցակի ձևափոխում', 'Преобразование', 'Comprehension') },
      { token: 's"$x"', description: L('Տողի ներմուծում', 'Интерполяция', 'String interpolation') },
    ],
  },
  go: {
    intro: L(
      'Go-ն (2009) Google-ի արագ, պարզ և զուգահեռ լեզուն է՝ ամպային սերվերների և միկրոսերվիսների համար։',
      'Go (2009) создан для быстрых, простых и масштабируемых облачных сервисов с лёгкими горутинами.',
      'Go (2009) favors radical simplicity, fast static binaries, and effortless concurrency via goroutines and channels.'
    ),
    sections: [
      S('types', L('Կարճ հայտարարում (:=)', 'Типы и :=', 'Variables & Types'),
        L(':= հայտարարում և վերագրում է տիպն ավտոմատ կերպով։', 'Оператор := автоматически выводит тип внутри функций.', 'Use := inside functions; unused variables are compile errors.'),
        `const app = "Mitq AI"\nscore := 95\nvar ok bool = true`
      ),
      S('control', L('if / err ստուգում', 'Условия и ошибки', 'Error Handling & If'),
        L('Սխալները վերադարձվում են որպես սովորական արժեքներ։', 'В Go ошибки проверяются явно через if err != nil.', 'Explicit if err != nil checks replace exceptions.'),
        `if score >= 90 {\n  fmt.Println("A")\n} else {\n  fmt.Println("B")\n}`
      ),
      S('loops', L('Միակ ցիկլը՝ for', 'Единственный цикл — for', 'For Loops'),
        L('Go-ում while չկա․ for-ը ծածկում է բոլոր դեպքերը։', 'for заменяет и классический цикл, и while, и foreach.', 'for handles counted loops, while loops, and range iteration.'),
        `for i, v := range []string{"go", "rust"} {\n  fmt.Println(i, v)\n}`
      ),
      S('functions', L('Ֆունկցիաներ և բազմակի վերադարձ', 'Функции и множественный возврат', 'Functions'),
        L('Ստանդարտ ոճ՝ (result, error)։', 'Принято возвращать значение вместе с error.', 'Functions commonly return (value, error).'),
        `func div(a, b int) (int, error) {\n  if b == 0 { return 0, errors.New("div by zero") }\n  return a / b, nil\n}`
      ),
      S('structures', L('Struct, Slice և Goroutines', 'Struct, слайсы и горутины', 'Structs & Concurrency'),
        L('go f() գործարկում է թեթև հոսք, channel-ը՝ փոխանցում տվյալները։', 'Ключевое слово go запускает лёгкую горутину.', 'Launch concurrent tasks with go and sync via channels.'),
        `type Student struct { Name string; Score int }\nch := make(chan string, 1)\ngo func() { ch <- "ready" }()\nfmt.Println(<-ch)`
      ),
      S('io', L('Արտածում (fmt)', 'Вывод (fmt)', 'Formatting & I/O'),
        L('fmt.Printf աջակցում է %s, %d, %v ձևաչափեր։', 'Пакет fmt отвечает за форматированный ввод и вывод.', 'Format values concisely with fmt.Printf verbs.'),
        `fmt.Printf("%s: %d\\n", app, score)`
      ),
    ],
    cheatsheet: [
      { token: 'x := 10', description: L('Կարճ հայտարարում', 'Объявление с выводом типа', 'Short declaration') },
      { token: 'for k, v := range', description: L('Անցնել slice/map-ով', 'Обход коллекции', 'Range loop') },
      { token: 'if err != nil', description: L('Սխալի բացահայտ ստուգում', 'Проверка ошибки', 'Error check') },
      { token: 'go fn()', description: L('Գործարկել goroutine', 'Запуск горутины', 'Spawn goroutine') },
      { token: 'chan T', description: L('Հաղորդակցության ալիք', 'Канал обмена данными', 'Typed channel') },
      { token: 'defer f.Close()', description: L('Հետաձգված մաքրում', 'Отложенный вызов', 'Deferred cleanup') },
    ],
  },
  rust: {
    intro: L(
      'Rust-ը (2010) տալիս է C/C++ արագություն՝ առանց հիշողության սխալների, շնորհիվ ownership և borrow checker-ի։',
      'Rust (2010) обеспечивает скорость C/C++ с гарантированной безопасностью памяти без сборщика мусора.',
      'Rust (2010) delivers zero-cost systems performance with compile-time memory safety via ownership and borrowing.'
    ),
    sections: [
      S('types', L('let և անփոփոխություն (mut)', 'let и изменяемость (mut)', 'Bindings & Mutability'),
        L('Փոփոխականները լռելյայն անփոփոխ են․ փոփոխելու համար անհրաժեշտ է mut։', 'По умолчанию все переменные неизменяемы.', 'Bindings are immutable by default; opt in with mut.'),
        `let app = "Mitq AI";\nlet mut score: i32 = 90;\nscore += 5;\nprintln!("{app}: {score}");`
      ),
      S('control', L('match և if արտահայտություններ', 'match и if как выражения', 'Match & Control'),
        L('match-ը պետք է ծածկի բոլոր հնարավոր դեպքերը։', 'match проверяет полноту веток при компиляции.', 'Compiler enforces exhaustive match handling.'),
        `let grade = match score {\n  90..=100 => "A",\n  75..=89 => "B",\n  _ => "C",\n};`
      ),
      S('loops', L('for, loop և իտերատորներ', 'Циклы и итераторы', 'Loops & Iterators'),
        L('Իտերատորները կոմպիլացվում են արագ մեքենայական կոդի։', 'Цепочки итераторов не несут накладных расходов.', 'Zero-cost iterator chains compile to tight machine code.'),
        `let nums = vec![1, 2, 3, 4];\nlet sum: i32 = nums.iter().filter(|&&n| n % 2 == 0).sum();`
      ),
      S('functions', L('Ownership և Borrowing (&)', 'Владение и ссылки (&)', 'Ownership & Functions'),
        L('&T տալիս է կարդալու հղում, &mut T՝ բացառիկ փոփոխվող հղում։', 'Заимствование &T предотвращает гонки данных на этапе компиляции.', 'Borrow immutably with &T or exclusively mutate with &mut T.'),
        `fn length(s: &str) -> usize {\n  s.len()\n}\nlet n = length(app);`
      ),
      S('structures', L('struct, enum և Result', 'struct, enum и Result', 'Structs, Enums & Result'),
        L('Result<T, E> և Option<T> վերացնում են անկանխատեսելի null սխալները։', 'Оператор ? элегантно пробрасывает ошибки вверх.', 'Replace nulls and exceptions with Option and Result.'),
        `struct Student { name: String, score: i32 }\nfn safe_div(a: i32, b: i32) -> Option<i32> {\n  if b == 0 { None } else { Some(a / b) }\n}`
      ),
      S('io', L('println! մակրո և Vec', 'Макрос println! и ввод', 'Output & Macros'),
        L('! նշանը ցույց է տալիս Rust մակրո։', 'Восклицательный знак обозначает вызов макроса.', 'Use println! and dbg! macros for formatting and tracing.'),
        `println!("Grade: {grade}, sum: {sum}");\ndbg!(score);`
      ),
    ],
    cheatsheet: [
      { token: 'let mut x', description: L('Փոփոխվող փոփոխական', 'Изменяемая переменная', 'Mutable binding') },
      { token: '&T / &mut T', description: L('Անվտանգ հղում (borrow)', 'Заимствование ссылки', 'Immutable / mut borrow') },
      { token: 'match val {}', description: L('Լրիվ համընկնում', 'Исчерпывающий match', 'Exhaustive match') },
      { token: 'Option / Result', description: L('Անվտանգ արժեք/սխալ', 'Обработка отсутствия/ошибки', 'Safe optional / error') },
      { token: 'expr?', description: L('Փոխանցել սխալը վերև', 'Проброс ошибки', 'Error propagation') },
      { token: 'println!("{x}")', description: L('Արտածման մակրո', 'Макрос вывода', 'Print macro') },
    ],
  },
  kotlin: {
    intro: L(
      'Kotlin-ը (2011) Android-ի պաշտոնական լեզուն է՝ կարճ, null-անվտանգ և լրիվ համատեղելի Java-ի հետ։',
      'Kotlin (2011) — официальный язык Android с защитой от null, лаконичным синтаксисом и совместимостью с Java.',
      'Kotlin (2011) is Android’s primary language, blending null safety, data classes, and coroutines with JVM interop.'
    ),
    sections: [
      S('types', L('val / var և Null Safety', 'val / var и null-safety', 'Null Safety & Types'),
        L('String? թույլ է տալիս null, String՝ ոչ։', 'Компилятор различает nullable (String?) и обычные типы.', 'Non-null types by default prevent NullPointerException.'),
        `val app = "Mitq AI"\nvar score = 95\nval nick: String? = null\nprintln(nick?.length ?: 0)`
      ),
      S('control', L('when արտահայտություն', 'Условия (if / when)', 'When Expressions'),
        L('when-ը Java switch-ի հզոր և հակիրճ փոխարինողն է։', 'when работает и как выражение, и с диапазонами.', 'Express clean branches with Kotlin’s when.'),
        `val grade = when (score) {\n  in 90..100 -> "A"\n  in 75..89 -> "B"\n  else -> "C"\n}`
      ),
      S('loops', L('Դիապազոններ և կոլեկցիաներ', 'Диапазоны и коллекции', 'Ranges & Loops'),
        L('1..5 ներառում է վերին սահմանը, map/filter՝ ֆունկցիոնալ։', 'Удобный перебор диапазонов и списков.', 'Iterate ranges with 1..5 and transform with map/filter.'),
        `val evens = (1..6).filter { it % 2 == 0 }\nfor (n in evens) println(n)`
      ),
      S('functions', L('Ֆունկցիաներ և Extension', 'Функции и расширения', 'Functions'),
        L('Կարճ մեկ-տողանի ֆունկցիաներ և լռելյայն փաստարկներ։', 'Поддерживаются функции-выражения и именованные аргументы.', 'Single-expression functions keep APIs concise.'),
        `fun double(x: Int) = x * 2\nfun String.shout() = this.uppercase() + "!"`
      ),
      S('structures', L('Data Class', 'Data class', 'Data Classes'),
        L('Մեկ տողով ստանում եք equals, hashCode, copy և toString։', 'data class генерирует всё необходимое автоматически.', 'Use data class for immutable DTOs and state.'),
        `data class Student(val name: String, val score: Int)\nval s = Student("Aram", 95).copy(score = 98)`
      ),
      S('io', L('Արտածում (println)', 'Вывод в консоль', 'Output'),
        L('"$var" ինտերպոլյացիան աշխատում է բոլոր տողերում։', 'Встраивайте переменные прямо через $name.', 'Interpolate expressions directly using ${...}.'),
        `println("$app grade: $grade")`
      ),
    ],
    cheatsheet: [
      { token: 'val / var', description: L('Անփոփոխ / փոփոխվող', 'Константа / переменная', 'Immutable / mutable') },
      { token: 'T? / ?. / ?:', description: L('Null-անվտանգություն', 'Защита от null', 'Null-safety operators') },
      { token: 'when (x)', description: L('Հզոր ընտրություն', 'Умный switch', 'When expression') },
      { token: 'data class', description: L('Տվյալների դաս', 'Модель данных', 'Data class') },
      { token: 'it', description: L('Լռելյայն lambda պարամետր', 'Параметр лямбды', 'Implicit lambda arg') },
      { token: 'in 1..10', description: L('Միջակայքի ստուգում', 'Проверка диапазона', 'Range check') },
    ],
  },
  typescript: {
    intro: L(
      'TypeScript-ը (2012) JavaScript-ին ավելացնում է ստատիկ տիպեր, ինտերֆեյսներ և խելացի IDE օգնություն։',
      'TypeScript (2012) добавляет к JavaScript строгую статическую типизацию, интерфейсы и ранний поиск ошибок.',
      'TypeScript (2012) adds structural static typing, generics, and interfaces on top of JavaScript.'
    ),
    sections: [
      S('types', L('Տիպեր, Union և Readonly', 'Типы и объединения', 'Types & Unions'),
        L('string | number նկարագրում է հնարավոր տիպերի միավորում։', 'Объединения (unions) и литеральные типы повышают надёжность.', 'Combine union types and literal types for exact modeling.'),
        `type Language = "hy" | "ru" | "en";\nconst app: string = "Mitq AI";\nlet score: number = 95;`
      ),
      S('control', L('Type Narrowing', 'Сужение типов (narrowing)', 'Type Narrowing'),
        L('typeof և in ստուգումներից հետո TypeScript-ը ճշտում է տիպը։', 'Компилятор автоматически сужает тип внутри if.', 'Check typeof or discriminants to narrow unions safely.'),
        `function fmt(v: string | number): string {\n  return typeof v === "number" ? v.toFixed(1) : v.trim();\n}`
      ),
      S('loops', L('Տիպավորված զանգվածներ', 'Типизированные массивы', 'Typed Collections'),
        L('map և filter պահպանում են վերադարձվող տիպի ճշգրտությունը։', 'Методы массивов сохраняют точный вывод типов.', 'Array methods preserve inferred element types.'),
        `const nums: number[] = [1, 2, 3, 4];\nconst labels: string[] = nums.map((n) => \`#\${n}\`);`
      ),
      S('functions', L('Generics և Ֆունկցիաներ', 'Дженерики (Generics)', 'Generics'),
        L('<T> թույլ է տալիս գրել բազմակի օգտագործվող խիստ կոդ։', 'Дженерики связывают входной и выходной типы.', 'Generic type parameters preserve caller types.'),
        `function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconst top = first(nums); // number | undefined`
      ),
      S('structures', L('Interface և Utility Types', 'Интерфейсы и утилиты', 'Interfaces & Utilities'),
        L('Partial<T>, Pick<T, K>, Record<K, V> վերափոխում են տիպերը։', 'Встроенные утилиты ускоряют описание состояний.', 'Transform shapes with Partial, Pick, and Record.'),
        `interface Student {\n  id: string;\n  name: string;\n  score: number;\n}\nconst patch: Partial<Student> = { score: 98 };`
      ),
      S('io', L('Արտածում և տիպի անվտանգություն', 'Вывод и проверки', 'Runtime & Output'),
        L('Տիպերը ջնջվում են կոմպիլյացիայից հետո՝ թողնելով մաքուր JS։', 'Типы проверяются до запуска; в браузер уходит чистый JS.', 'Types erase at compile time to clean JavaScript.'),
        `console.log(app, fmt(score), labels);`
      ),
    ],
    cheatsheet: [
      { token: 'interface Foo {}', description: L('Օբյեկտի պայմանագիր', 'Контракт объекта', 'Object shape') },
      { token: 'type U = A | B', description: L('Տիպերի միավորում', 'Объединение типов', 'Union type') },
      { token: 'Record<K, V>', description: L('Տիպավորված բառարան', 'Типизированный словарь', 'Typed map') },
      { token: 'Partial<T>', description: L('Բոլոր դաշտերը ոչ պարտադիր', 'Необязательные поля', 'Optional fields') },
      { token: '<T>(x: T): T', description: L('Generic ֆունկցիա', 'Обобщённая функция', 'Generic signature') },
      { token: 'as const', description: L('Խիստ անփոփոխ արժեք', 'Литеральная константа', 'Readonly literal') },
    ],
  },
  swift: {
    intro: L(
      'Swift-ը (2014) Apple-ի արագ և անվտանգ լեզուն է՝ iOS, macOS և watchOS հավելվածների համար։',
      'Swift (2014) — современный безопасный язык Apple для iOS, macOS и SwiftUI.',
      'Swift (2014) powers iOS and macOS apps with ARC memory management, optionals, and expressive value types.'
    ),
    sections: [
      S('types', L('let / var և Optionals', 'let / var и опционалы', 'Constants & Optionals'),
        L('let անփոփոխ է, var՝ փոփոխվող․ nil-ը պաշտպանված է ?-ով։', 'Опционалы (String?) защищают от ошибок nil.', 'Prefer let; unwrap optionals safely via if let / guard.'),
        `let app = "Mitq AI"\nvar score = 95\nlet note: String? = nil\nprint(note ?? "Empty")`
      ),
      S('control', L('guard let և switch', 'guard let и switch', 'Control Flow'),
        L('guard թույլ է տալիս վաղ դուրս գալ սխալ դեպքից։', 'guard упрощает ранний выход из функции.', 'Keep happy paths flat with guard statements.'),
        `func check(_ val: Int?) {\n  guard let v = val else { return }\n  print(v >= 90 ? "A" : "B")\n}`
      ),
      S('loops', L('Ցիկլեր (for-in / map)', 'Циклы и коллекции', 'Loops'),
        L('1...5 ներառական միջակայք է, 1..<5՝ կիսաբաց։', 'Удобные операторы диапазона ... и ..<.', 'Use closed (...) and half-open (..<) ranges.'),
        `for i in 1...5 {\n  print(i)\n}\nlet doubled = [1, 2, 3].map { $0 * 2 }`
      ),
      S('functions', L('Ֆունկցիաներ և պիտակներ', 'Функции и метки', 'Functions'),
        L('Պարամետրերի պիտակները դարձնում են կանչերն ընթեռնելի։', 'Именованные параметры читаются как обычная фраза.', 'Argument labels make call sites read like prose.'),
        `func greet(person name: String) -> String {\n  "Hello, \\(name)!"\n}\nprint(greet(person: "Aram"))`
      ),
      S('structures', L('Struct (Value Type) և Enum', 'Struct и Enum', 'Structs & Enums'),
        L('Swift-ում և SwiftUI-ում նախընտրվում են struct արժեքային տիպերը։', 'Структуры копируются по значению и безопасны.', 'Favor value-type structs and rich associated enums.'),
        `struct Student {\n  let name: String\n  var score: Int\n}`
      ),
      S('io', L('Արտածում (print)', 'Вывод данных', 'Output'),
        L('\\(expr) ներդրում է արտահայտությունները տողի մեջ։', 'Интерполяция строк пишется через \\(...).', 'Use \\(value) string interpolation.'),
        `print("\\(app): \\(score)/100")`
      ),
    ],
    cheatsheet: [
      { token: 'let / var', description: L('Հաստատուն / փոփոխական', 'Константа / переменная', 'Constant / variable') },
      { token: 'if let / guard', description: L('Optional-ի անվտանգ բացում', 'Безопасная распаковка', 'Optional unwrapping') },
      { token: '\\(expr)', description: L('Տողի ներմուծում', 'Интерполяция строки', 'Interpolation') },
      { token: '1..<n', description: L('Կիսաբաց միջակայք', 'Полуоткрытый диапазон', 'Half-open range') },
      { token: 'struct / enum', description: L('Արժեքային տիպեր', 'Типы-значения', 'Value types') },
      { token: '{ $0 * 2 }', description: L('Կարճ closure', 'Короткое замыкание', 'Shorthand closure') },
    ],
  },
  zig: {
    intro: L(
      'Zig-ը (2016) ժամանակակից համակարգային լեզու է՝ առանց թաքնված հիշողության ծախսերի և հզոր comptime հնարավորություններով։',
      'Zig (2016) — современный системный язык без скрытых аллокаций, с простым синтаксисом и вычислениями comptime.',
      'Zig (2016) offers explicit allocator control, seamless C interop, and compile-time metaprogramming (comptime).'
    ),
    sections: [
      S('types', L('const / var և հստակ տիպեր', 'const / var и размеры типов', 'Variables & Types'),
        L('i32, u64, f64 և bool՝ առանց թաքնված փոխակերպումների։', 'Размеры чисел всегда явные: i32, u8, f64.', 'Explicit bit-width types with zero hidden conversions.'),
        `const app = "Mitq AI";\nvar score: i32 = 95;\nconst ok: bool = true;`
      ),
      S('control', L('if, switch և Optional', 'Условия и опционалы', 'Control Flow'),
        L('?i32 տիպն անվտանգ բացվում է if (val) |v| կառուցվածքով։', 'Опционалы раскрываются через |v|.', 'Unwrap optionals cleanly via payload capture |v|.'),
        `const maybe: ?i32 = 42;\nif (maybe) |v| {\n  _ = v;\n}`
      ),
      S('loops', L('for և while ցիկլեր', 'Циклы for / while', 'Loops'),
        L('for (items) |item| անցնում է զանգվածով։', 'Прямой перебор срезов без лишнего индекса.', 'Iterate slices directly with captured items.'),
        `const nums = [_]i32{ 1, 2, 3, 4 };\nvar sum: i32 = 0;\nfor (nums) |n| {\n  sum += n;\n}`
      ),
      S('functions', L('Ֆունկցիաներ և errors (!T)', 'Функции и ошибки (!T)', 'Functions & Errors'),
        L('try փոխանցում է սխալը վերև, errdefer մաքրում է սխալի դեպքում։', 'Ошибки явные и обрабатываются через try / catch.', 'Explicit error unions (!T) with try and defer.'),
        `fn add(a: i32, b: i32) i32 {\n  return a + b;\n}`
      ),
      S('structures', L('struct և comptime', 'Структуры и comptime', 'Structs & Comptime'),
        L('comptime թույլ է տալիս կատարել հաշվարկներ կոմպիլյացիայի ժամանակ։', 'comptime заменяет сложные макросы обычным кодом Zig.', 'Replace preprocessor macros with regular comptime code.'),
        `const Point = struct { x: i32, y: i32 };\nconst p = Point{ .x = 3, .y = 4 };\nconst pre = comptime add(10, 20);`
      ),
      S('io', L('Արտածում (std.debug.print)', 'Вывод (std.debug.print)', 'Output'),
        L('{s} տողի, {d} թվի համար։', 'Форматированный вывод через std.debug.print.', 'Print structured diagnostics using std.debug.print.'),
        `const std = @import("std");\npub fn main() void {\n  std.debug.print("{s}: {d}\\n", .{ app, score });\n}`
      ),
    ],
    cheatsheet: [
      { token: 'const / var', description: L('Անփոփոխ / փոփոխվող', 'Константа / переменная', 'Const / var binding') },
      { token: 'comptime', description: L('Հաշվարկ կոմպիլյացիայի ժամանակ', 'Выполнение при сборке', 'Compile-time eval') },
      { token: 'try / catch', description: L('Սխալների բացահայտ մշակում', 'Обработка ошибок', 'Error handling') },
      { token: 'defer / errdefer', description: L('Ավտոմատ մաքրում', 'Отложенная очистка', 'Scope cleanup') },
      { token: '@import("std")', description: L('Գրադարանի ներմուծում', 'Импорт модуля', 'Module import') },
      { token: 'std.debug.print', description: L('Տպել էկրանին', 'Отладочный вывод', 'Formatted print') },
    ],
  },
};
