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

export const REF_PIONEERS: Record<string, LanguageReference> = {
  plankalkul: {
    intro: L(
      'Plankalkül-ը (1945) Կոնրադ Ցուզեի երկչափ գրառումային համակարգն է՝ առաջին բարձր մակարդակի ծրագրավորման լեզուն։',
      'Plankalkül (1945) Конрада Цузе использует двумерную табличную запись — первый в истории язык высокого уровня.',
      'Konrad Zuse’s Plankalkül (1945) uses two-dimensional notation to express structured algorithms before modern keyboards existed.'
    ),
    sections: [
      S('types', L('Փոփոխականներ և տիպեր', 'Переменные и типы', 'Variables & Types'),
        L('V — մուտքային արժեք, Z — միջանկյալ, R — արդյունք։', 'V — входные переменные, Z — промежуточные, R — результат.', 'V marks inputs, Z marks locals/intermediates, and R marks outputs.'),
        `V0 : 8.0   // 8-bit integer input\nZ0 : 1.0   // single boolean bit\nR0 : 8.0   // 8-bit result`
      ),
      S('control', L('Պայմանական հրաման', 'Условный переход', 'Conditionals'),
        L('Սլաքով (→) նշվում է պայմանի կատարումը։', 'Оператор → выполняет ветку при истинном условии.', 'The arrow operator (→) conditionally executes a branch.'),
        `V0 > 0 → Z0 := V0\nV0 ≤ 0 → Z0 := 0`
      ),
      S('loops', L('Ցիկլեր (W կառուցվածք)', 'Циклы (W-блоки)', 'Loops (W-blocks)'),
        L('W1(n) կրկնում է ներքին բլոկը n անգամ։', 'W1(n) повторяет тело фиксированное число раз.', 'W1(n) repeats the body for a fixed count or while a guard holds.'),
        `W1(V0) [\n  Z1 := Z1 + 1\n]`
      ),
      S('functions', L('Ենթածրագրեր (Plan)', 'Подпрограммы (Plan)', 'Subroutines (Plans)'),
        L('Ծրագրերը ձևակերպվում են վերլուծական պլանների տեսքով՝ P1, P2։', 'Программы оформляются как именованные планы P1, P2.', 'Algorithms are packaged as numbered plans (P1, P2) with typed signatures.'),
        `P1 Max (V0: 8.0, V1: 8.0) => R0: 8.0\n  V0 ≥ V1 → R0 := V0\n  V0 < V1 → R0 := V1`
      ),
      S('structures', L('Բաղադրյալ կառուցվածքներ', 'Составные структуры', 'Data Structures'),
        L('Կորտեժները և զանգվածները կազմվում են փակագծերով։', 'Кортежи и массивы описываются иерархическими типами.', 'Arrays and records compose hierarchically over bit vectors.'),
        `Board : 8 × 8 × 4.0   // chess board representation\nPair  : (8.0, 8.0)    // coordinate tuple`
      ),
      S('io', L('Վերագրում և մուտք/ելք', 'Присваивание и ввод-вывод', 'Assignment & I/O'),
        L('⇒ նշանը ցույց է տալիս տվյալների հոսքը ձախից աջ։', 'Стрелка ⇒ направляет результат слева направо.', 'Right-directed assignment (⇒) sends computed values to R registers.'),
        `V0 + V1 ⇒ R0\n// Result stored in R0`
      ),
    ],
    cheatsheet: [
      { token: 'V0, V1', description: L('Մուտքային փոփոխականներ', 'Входные переменные', 'Input variables') },
      { token: 'Z0, Z1', description: L('Միջանկյալ արժեքներ', 'Промежуточные значения', 'Intermediate variables') },
      { token: 'R0', description: L('Արդյունքի ռեգիստր', 'Переменная результата', 'Output result') },
      { token: '⇒', description: L('Արժեքի վերագրում', 'Присваивание результата', 'Assignment operator') },
      { token: '→', description: L('Պայմանական կատարում', 'Условный оператор', 'Guarded conditional') },
      { token: 'W1(n)', description: L('Ցիկլի կառուցվածք', 'Цикл повторения', 'Repetition loop') },
    ],
  },
  assembly: {
    intro: L(
      'Assembly-ն (x86-64) պրոցեսորի մեքենայական հրամանների մարդու համար ընթեռնելի ներկայացումն է՝ լրիվ վերահսկողությամբ ռեգիստրների և հիշողության վրա։',
      'Assembly (x86-64) — прямое символическое отражение инструкций процессора с полным контролем над регистрами и памятью.',
      'Assembly (x86-64) maps 1-to-1 to CPU instructions, granting absolute control over registers, stack frames, and syscalls.'
    ),
    sections: [
      S('types', L('Ռեգիստրներ և տվյալներ', 'Регистры и секция данных', 'Registers & Data'),
        L('Տվյալները հայտարարվում են .data բաժնում, հաշվարկները՝ ռեգիստրներում (rax, rbx, rcx)։', 'Константы объявляются в .data, а вычисления идут в регистрах процессора.', 'Constants live in .data; active values live in 64-bit registers.'),
        `section .data\n  msg db "Mitq AI", 10\n  num dq 42\nsection .text\n  mov rax, [num]`
      ),
      S('control', L('Համեմատում և անցումներ', 'Сравнение и переходы', 'Branching & Jumps'),
        L('cmp հրամանը դնում է CPU դրոշները, je/jg/jl կատարում են անցում։', 'cmp обновляет флаги процессора, затем выполняется условный переход.', 'cmp updates status flags; je, jg, or jl branch accordingly.'),
        `cmp rax, 10\njg greater\nmov rbx, 0\njmp done\ngreater:\n  mov rbx, 1\ndone:`
      ),
      S('loops', L('Ցիկլեր (dec / jnz)', 'Циклы (dec / jnz)', 'Loops'),
        L('rcx ռեգիստրը հաճախ օգտագործվում է որպես հաշվիչ։', 'Счётчик цикла обычно хранится в rcx.', 'rcx conventionally acts as a loop counter.'),
        `mov rcx, 5\nmov rax, 0\nloop_top:\n  add rax, rcx\n  dec rcx\n  jnz loop_top`
      ),
      S('functions', L('Ֆունկցիաներ և ստեկ', 'Функции и стек', 'Functions & Stack'),
        L('call պահում է վերադարձի հասցեն, ret՝ վերադառնում է։', 'call сохраняет адрес возврата, ret завершает подпрограмму.', 'call pushes the return address; ret pops it back to RIP.'),
        `add_two:\n  add rdi, rsi\n  mov rax, rdi\n  ret`
      ),
      S('structures', L('Հիշողության հասցեավորում', 'Адресация памяти', 'Memory Indexing'),
        L('Զանգվածի տարրերին դիմում են [base + index*scale] բանաձևով։', 'Доступ к массиву идёт через базовый адрес и смещение.', 'Index arrays via base + index * element size.'),
        `lea rsi, [arr]\nmov rax, [rsi + rcx*8]`
      ),
      S('io', L('Համակարգային կանչ (Linux syscall)', 'Системный вызов (syscall)', 'Linux Syscall I/O'),
        L('sys_write (1) տպում է stdout-ում, sys_exit (60)՝ ավարտում։', 'syscall 1 пишет в stdout, syscall 60 завершает процесс.', 'Syscall 1 writes bytes to stdout; syscall 60 exits cleanly.'),
        `mov rax, 1      ; sys_write\nmov rdi, 1      ; stdout\nmov rsi, msg\nmov rdx, 8\nsyscall`
      ),
    ],
    cheatsheet: [
      { token: 'mov dst, src', description: L('Պատճենել արժեքը', 'Копирование значения', 'Move/copy value') },
      { token: 'add / sub', description: L('Գումարում և հանում', 'Сложение и вычитание', 'Integer add/subtract') },
      { token: 'cmp a, b', description: L('Համեմատել և դնել դրոշներ', 'Сравнить значения', 'Compare and set flags') },
      { token: 'je / jne / jg', description: L('Պայմանական անցումներ', 'Условные переходы', 'Conditional jump') },
      { token: 'push / pop', description: L('Ստեկի հետ աշխատանք', 'Работа со стеком', 'Stack push / pop') },
      { token: 'syscall', description: L('ՕՀ միջուկի կանչ', 'Вызов ядра ОС', 'Invoke OS kernel') },
    ],
  },
  fortran: {
    intro: L(
      'Fortran-ը (1957) գիտական և թվային հաշվարկների դասական լեզուն է՝ արագ զանգվածային մաթեմատիկայով և մաքուր սինտաքսով։',
      'Fortran (1957) — главный язык научных и суперкомпьютерных расчётов с быстрой работой над массивами.',
      'Fortran (1957) pioneered compiled computing and remains a powerhouse for numerical and scientific HPC.'
    ),
    sections: [
      S('types', L('Փոփոխականներ և implicit none', 'Типы и implicit none', 'Types & Declarations'),
        L('Միշտ օգտագործեք implicit none՝ տպագրական սխալներից խուսափելու համար։', 'Всегда указывайте implicit none, чтобы требовать явное объявление типов.', 'Always enable implicit none to enforce explicit declarations.'),
        `implicit none\ninteger :: n = 10\nreal :: pi = 3.14159\ncharacter(len=20) :: name = "Mitq AI"`
      ),
      S('control', L('Պայմանական բլոկ', 'Условные операторы', 'Conditionals'),
        L('Պայմաններն ավարտվում են end if-ով, համեմատումները՝ ==, /=, >, <։', 'Условие закрывается end if; неравенство пишется /=. ', 'If-blocks close with end if; inequality uses /=.'),
        `if (n > 0) then\n  print *, "Positive"\nelse\n  print *, "Non-positive"\nend if`
      ),
      S('loops', L('Do ցիկլ', 'Цикл do', 'Do Loops'),
        L('do i = start, end, step ապահովում է հստակ քայլերով կրկնություն։', 'Цикл do удобен для численных рядов и матриц.', 'Counted do loops drive numerical iteration cleanly.'),
        `integer :: i, total\ntotal = 0\ndo i = 1, 5\n  total = total + i\nend do`
      ),
      S('functions', L('Ֆունկցիաներ և ենթածրագրեր', 'Функции и процедуры', 'Functions & Subroutines'),
        L('function վերադարձնում է արժեք, subroutine փոփոխում է փաստարկները։', 'function возвращает значение, subroutine выполняет действие.', 'Functions return values; subroutines perform multi-output procedures.'),
        `function square(x) result(res)\n  real, intent(in) :: x\n  real :: res\n  res = x * x\nend function square`
      ),
      S('structures', L('Զանգվածներ և մատրիցներ', 'Массивы и матрицы', 'Arrays & Whole-Array Ops'),
        L('Ինդեքսները սկսվում են 1-ից․ մաթեմատիկական գործողությունները գործում են ամբողջ զանգվածի վրա։', 'Индексация с 1; операции применяются сразу ко всему массиву.', '1-indexed arrays support native elementwise arithmetic.'),
        `real, dimension(3) :: a = [1.0, 2.0, 3.0]\nreal, dimension(3) :: b\nb = a * 2.0 + 1.0`
      ),
      S('io', L('Մուտք և ելք', 'Ввод и вывод', 'Input & Output'),
        L('print * տպում է stdout-ում, read * կարդում է ստեղնաշարից։', 'print * выводит данные, read * считывает ввод.', 'Use print * for output and read * for stdin.'),
        `print *, "Sum =", total\nread *, n`
      ),
    ],
    cheatsheet: [
      { token: 'implicit none', description: L('Պարտադիր տիպերի հայտարարում', 'Строгое объявление переменных', 'Require declarations') },
      { token: 'integer / real', description: L('Ամբողջ և իրական թվեր', 'Целый и вещественный типы', 'Numeric types') },
      { token: 'do i = 1, n', description: L('Հաշվիչով ցիկլ', 'Цикл со счётчиком', 'Counted loop') },
      { token: '/=', description: L('Հավասար չէ', 'Оператор «не равно»', 'Not equal operator') },
      { token: 'intent(in)', description: L('Միայն կարդալու փաստարկ', 'Аргумент только для чтения', 'Read-only parameter') },
      { token: 'print *, x', description: L('Արտածում էկրանին', 'Вывод в консоль', 'Print to console') },
    ],
  },
  lisp: {
    intro: L(
      'Lisp-ը (1958) կառուցված է S-արտահայտությունների և ցուցակների վրա․ կոդն ու տվյալները նույն կառուցվածքն ունեն։',
      'Lisp (1958) основан на S-выражениях: код и данные имеют одинаковую древовидную форму списка.',
      'Lisp (1958) represents both code and data as uniform parenthesized lists (S-expressions).'
    ),
    sections: [
      S('types', L('Ատոմներ և ցուցակներ', 'Атомы и списки', 'Atoms & Lists'),
        L('Ամեն ինչ գրվում է նախածանցային (prefix) գրառմամբ։', 'Все операции используют префиксную запись в скобках.', 'Prefix notation puts operators first inside parentheses.'),
        `(defvar *name* "Mitq AI")\n(defvar *nums* '(1 2 3 4))\n(+ 10 20 30)  ; => 60`
      ),
      S('control', L('Պայմանական արտահայտություն', 'Условия (if / cond)', 'Conditionals'),
        L('cond թույլ է տալիս ստուգել մի քանի ճյուղ հաջորդաբար։', 'cond проверяет несколько условий подряд.', 'Use if for binary branches and cond for multi-way logic.'),
        `(if (> x 0) "positive" "other")\n(cond ((= x 0) "zero")\n      ((> x 0) "pos")\n      (t "neg"))`
      ),
      S('loops', L('Ռեկուրսիա և mapcar', 'Рекурсия и mapcar', 'Iteration & Mapping'),
        L('Ֆունկցիոնալ ոճում ցուցակները վերափոխվում են mapcar-ով։', 'Списки удобно обрабатывать через mapcar и loop.', 'Transform lists idiomatically via mapcar or loop.'),
        `(mapcar (lambda (n) (* n n)) '(1 2 3 4))\n; => (1 4 9 16)`
      ),
      S('functions', L('Ֆունկցիաներ (defun / lambda)', 'Функции (defun / lambda)', 'Functions'),
        L('defun ստեղծում է անվանված ֆունկցիա, lambda՝ անանուն։', 'defun определяет функцию, lambda создаёт анонимную.', 'Define named functions with defun and closures with lambda.'),
        `(defun factorial (n)\n  (if (<= n 1) 1\n      (* n (factorial (- n 1)))))`
      ),
      S('structures', L('Cons, Car և Cdr', 'Списочные пары (cons/car/cdr)', 'Cons Cells & Lists'),
        L('car վերադարձնում է առաջին տարրը, cdr՝ մնացած ցուցակը։', 'car берёт голову списка, cdr — хвост.', 'car gets the head, cdr gets the rest, cons prepends.'),
        `(car '(10 20 30)) ; => 10\n(cdr '(10 20 30)) ; => (20 30)\n(cons 5 '(10 20)) ; => (5 10 20)`
      ),
      S('io', L('Արտածում (format)', 'Форматированный вывод', 'Formatting & I/O'),
        L('format t տպում է էկրանին՝ ~a տեղապահով։', 'format t выводит текст, ~a подставляет значение.', 'format t writes formatted text to stdout using ~a placeholders.'),
        `(format t "Hello, ~a!~%" *name*)\n(print (reverse '(1 2 3)))`
      ),
    ],
    cheatsheet: [
      { token: "'(a b c)", description: L('Գնահատումից պաշտպանված ցուցակ', 'Буквальный список (quote)', 'Quoted literal list') },
      { token: 'car / cdr', description: L('Առաջին տարրը և պոչը', 'Голова и хвост списка', 'First item / rest') },
      { token: 'cons x xs', description: L('Ավելացնել սկզբում', 'Добавить в начало списка', 'Prepend to list') },
      { token: 'defun', description: L('Սահմանել ֆունկցիա', 'Объявление функции', 'Define function') },
      { token: 'lambda', description: L('Անանուն ֆունկցիա', 'Анонимная функция', 'Anonymous function') },
      { token: 'mapcar', description: L('Կիրառել ֆունկցիան ցուցակին', 'Отобразить список', 'Map over list') },
    ],
  },
  cobol: {
    intro: L(
      'COBOL-ը (1959) ստեղծվել է բիզնեսի և բանկային համակարգերի համար՝ անգլերենին մոտ, ինքնաբացատրող շարահյուսությամբ։',
      'COBOL (1959) создан для банков и финансов с максимально читаемым англоподобным синтаксисом.',
      'COBOL (1959) powers banking and enterprise ledgers with verbose, English-like readability.'
    ),
    sections: [
      S('types', L('PIC նկարագրություններ', 'Типы данных (PIC)', 'Data Division & PIC'),
        L('Տվյալների չափը հստակ նկարագրվում է PIC 9 (թիվ) և PIC X (տեքստ) ձևաչափով։', 'Точность полей задаётся шаблонами PIC 9 и PIC X.', 'Fixed-width fields use PIC 9 (digits) and PIC X (text).'),
        `WORKING-STORAGE SECTION.\n01 WS-COUNT PIC 9(4) VALUE 10.\n01 WS-NAME  PIC X(12) VALUE "Mitq AI".`
      ),
      S('control', L('Պայմանական բլոկներ', 'Условия (IF / EVALUATE)', 'Conditionals'),
        L('IF-ը փակվում է END-IF-ով, բազմաճյուղ ընտրությունը՝ EVALUATE-ով։', 'Используйте IF ... END-IF или EVALUATE для ветвления.', 'Use IF ... END-IF or EVALUATE for switch-like dispatch.'),
        `IF WS-COUNT > 5\n  DISPLAY "High"\nELSE\n  DISPLAY "Low"\nEND-IF.`
      ),
      S('loops', L('Ցիկլեր (PERFORM)', 'Циклы (PERFORM)', 'Loops (PERFORM)'),
        L('PERFORM VARYING կատարում է հաշվիչով ցիկլ։', 'PERFORM VARYING организует классический цикл.', 'PERFORM VARYING iterates with explicit bounds.'),
        `PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 5\n  DISPLAY WS-I\nEND-PERFORM.`
      ),
      S('functions', L('Պարագրաֆներ և CALL', 'Абзацы и вызов CALL', 'Paragraphs & Subprograms'),
        L('Տրամաբանությունը բաժանվում է պարագրաֆների, որոնք կանչվում են PERFORM-ով։', 'Код делится на именованные абзацы для переиспользования.', 'Group logic in paragraphs executed via PERFORM.'),
        `CALC-TAX.\n  COMPUTE WS-TAX = WS-PRICE * 0.20.\n  DISPLAY WS-TAX.`
      ),
      S('structures', L('Հիերարխիկ գրառումներ', 'Записи и уровни', 'Hierarchical Records'),
        L('01, 05 մակարդակները նկարագրում են ներդրված կառուցվածքներ։', 'Уровни 01 и 05 задают структуру банковской записи.', 'Level numbers (01, 05) organize nested business records.'),
        `01 STUDENT-REC.\n   05 ST-ID    PIC 9(6).\n   05 ST-NAME  PIC X(20).`
      ),
      S('io', L('Արտածում (DISPLAY)', 'Вывод (DISPLAY)', 'Display & Compute'),
        L('DISPLAY տպում է էկրանին, ACCEPT կարդում է մուտքը։', 'DISPLAY выводит строку, ACCEPT считывает ввод.', 'DISPLAY prints output; ACCEPT reads stdin.'),
        `DISPLAY "Welcome, " WS-NAME.\nSTOP RUN.`
      ),
    ],
    cheatsheet: [
      { token: 'PIC 9(4)', description: L('4-նիշանոց թվային դաշտ', 'Числовое поле 4 цифры', '4-digit numeric field') },
      { token: 'PIC X(20)', description: L('20 նիշ տեքստ', 'Текстовое поле 20 байт', '20-char string') },
      { token: 'MOVE a TO b', description: L('Արժեքի փոխանցում', 'Присваивание значения', 'Copy value a into b') },
      { token: 'COMPUTE', description: L('Թվաբանական բանաձև', 'Вычисление формулы', 'Arithmetic expression') },
      { token: 'PERFORM', description: L('Կանչել պարագրաֆ կամ ցիկլ', 'Запуск блока или цикла', 'Call block or loop') },
      { token: 'DISPLAY', description: L('Տպել հաղորդագրություն', 'Вывод в консоль', 'Print output') },
    ],
  },
  algol: {
    intro: L(
      'ALGOL 60-ը (1960) ներմուծեց բլոկային կառուցվածքը (begin/end), լեկսիկ տիրույթը և := վերագրումը, որոնք ժառանգեցին C, Pascal և Python լեզուները։',
      'ALGOL 60 (1960) задал фундамент всех современных языков: блоки begin/end, вложенные области и рекурсию.',
      'ALGOL 60 (1960) introduced block structure, lexical scoping, and clean recursion that shaped C, Pascal, and modern syntax.'
    ),
    sections: [
      S('types', L('Տիպեր և հայտարարումներ', 'Типы и объявления', 'Declarations'),
        L('integer, real և boolean տիպերը գրվում են բլոկի սկզբում։', 'Переменные объявляются в начале блока begin.', 'Declare integer, real, and boolean at the start of a block.'),
        `begin\n  integer n;\n  real ratio;\n  boolean ok;\n  n := 10; ok := true;\nend`
      ),
      S('control', L('Պայմանական բլոկ', 'Условия (if then else)', 'Conditionals'),
        L('begin ... end խմբավորում է մի քանի հրաման։', 'Составные ветки заключаются в begin ... end.', 'Group multi-statement branches in begin ... end.'),
        `if n > 0 then\n  outstring(1, "Positive")\nelse\n  outstring(1, "Other");`
      ),
      S('loops', L('For ցիկլ (step/until)', 'Цикл for ... step ... until', 'For Loops'),
        L('Հստակ ընթերցվող քայլով և ավարտով ցիկլ։', 'Выразительный синтаксис цикла с шагом и условием.', 'Expressive step/until loop grammar.'),
        `for i := 1 step 1 until 10 do\n  sum := sum + i;`
      ),
      S('functions', L('Պրոցեդուրաներ և ռեկուրսիա', 'Процедуры и рекурсия', 'Procedures & Recursion'),
        L('ALGOL-ն առաջիններից մեկն էր, որը լիարժեք աջակցում էր ռեկուրսիան։', 'ALGOL поддержал рекурсию и вложенные процедуры.', 'First-class recursion transformed algorithm description.'),
        `integer procedure fact(n);\n  integer n;\n  fact := if n <= 1 then 1 else n * fact(n - 1);`
      ),
      S('structures', L('Զանգվածներ', 'Массивы', 'Arrays'),
        L('Դինամիկ սահմաններով բազմաչափ զանգվածներ։', 'Массивы с произвольными нижними и верхними границами.', 'Arrays allow custom lower and upper bounds.'),
        `integer array a[1:10];\na[1] := 42;`
      ),
      S('io', L('Արտածում (outinteger)', 'Вывод данных', 'I/O Procedures'),
        L('Ստանդարտ ընթացակարգեր տեքստի և թվերի համար։', 'Ввод-вывод реализуется через стандартные процедуры.', 'Standard channel routines handle output.'),
        `outstring(1, "Result: ");\noutinteger(1, sum);`
      ),
    ],
    cheatsheet: [
      { token: ':=', description: L('Վերագրման օպերատոր', 'Оператор присваивания', 'Assignment') },
      { token: 'begin ... end', description: L('Կոդի բլոկ', 'Составной блок', 'Block delimiter') },
      { token: 'step / until', description: L('For ցիկլի քայլ և սահման', 'Шаг и граница цикла', 'Loop step & bound') },
      { token: 'procedure', description: L('Ֆունկցիա կամ ենթածրագիր', 'Объявление процедуры', 'Procedure keyword') },
      { token: 'array [l:u]', description: L('Հատուկ սահմաններով զանգված', 'Массив с границами', 'Bounded array') },
      { token: 'comment ...;', description: L('Մեկնաբանություն', 'Комментарий', 'Comment syntax') },
    ],
  },
  basic: {
    intro: L(
      'BASIC-ը (1964) ծրագրավորումը դարձրեց հասանելի բոլոր ուսանողներին՝ պարզ հրամաններով և անմիջական ինտերակտիվ ելքով։',
      'BASIC (1964) открыл мир программирования для школьников и студентов благодаря простейшему синтаксису.',
      'BASIC (1964) democratized programming with friendly English keywords and instant interactive feedback.'
    ),
    sections: [
      S('types', L('Փոփոխականներ (LET)', 'Переменные (LET)', 'Variables'),
        L('$ վերջավորությունը նշում է տողային փոփոխական։', 'Суффикс $ означает строковую переменную.', 'Trailing $ identifies string variables.'),
        `10 LET N = 42\n20 LET NAME$ = "Mitq AI"`
      ),
      S('control', L('Պայմանական հրաման (IF)', 'Условия (IF ... THEN)', 'Conditionals'),
        L('Կարճ ու պարզ պայմանական ստուգում։', 'Понятное условие в одну строку.', 'Readable single-line or block branching.'),
        `30 IF N > 10 THEN PRINT "Big" ELSE PRINT "Small"`
      ),
      S('loops', L('Ցիկլեր (FOR / NEXT)', 'Циклы (FOR / NEXT)', 'Loops'),
        L('FOR սկսում է ցիկլը, NEXT՝ անցնում հաջորդ քայլին։', 'Классическая пара FOR ... NEXT.', 'FOR starts the counted loop; NEXT advances it.'),
        `10 FOR I = 1 TO 5\n20   PRINT I * I\n30 NEXT I`
      ),
      S('functions', L('Ենթածրագրեր (GOSUB / RETURN)', 'Подпрограммы (GOSUB)', 'Subroutines'),
        L('GOSUB անցնում է տողի, RETURN վերադառնում է։', 'Вызов подпрограммы по номеру строки.', 'Jump to a labeled routine and return.'),
        `10 GOSUB 100\n20 END\n100 PRINT "Hello from Mitq AI"\n110 RETURN`
      ),
      S('structures', L('Զանգվածներ (DIM)', 'Массивы (DIM)', 'Arrays'),
        L('DIM առանձնացնում է զանգվածի չափը։', 'DIM объявляет размер массива.', 'Reserve indexed storage with DIM.'),
        `10 DIM SCORES(5)\n20 SCORES(1) = 95`
      ),
      S('io', L('Մուտք և ելք (INPUT / PRINT)', 'Ввод и вывод', 'Input & Output'),
        L('INPUT հարցնում է արժեք, PRINT տպում է էկրանին։', 'INPUT запрашивает данные, PRINT выводит результат.', 'Prompt the user with INPUT and display with PRINT.'),
        `10 INPUT "Name: ", NAME$\n20 PRINT "Hello, "; NAME$`
      ),
    ],
    cheatsheet: [
      { token: 'PRINT', description: L('Արտածում էկրանին', 'Вывод текста', 'Print to screen') },
      { token: 'INPUT', description: L('Մուտք օգտատիրոջից', 'Ввод пользователя', 'Read user input') },
      { token: 'LET x = 5', description: L('Արժեքի վերագրում', 'Присваивание', 'Assign variable') },
      { token: 'FOR ... NEXT', description: L('Հաշվիչով ցիկլ', 'Цикл со счётчиком', 'Counted loop') },
      { token: 'DIM a(10)', description: L('Զանգվածի հայտարարում', 'Создание массива', 'Declare array') },
      { token: 'REM note', description: L('Մեկնաբանություն', 'Комментарий', 'Comment line') },
    ],
  },
};
