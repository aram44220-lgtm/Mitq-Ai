import type { SubjectId, SubjectReference } from '../types/app';

export const SUBJECT_REFERENCES: Record<SubjectId, SubjectReference> = {
  math: {
    subjectId: 'math',
    intro: {
      hy: 'Մաթեմատիկայի հիմնական բանաձևերը, հանրահաշվի նույնությունները, երկրաչափության և եռանկյունաչափության առանցքային արժեքները։',
      ru: 'Основные формулы математики: тождества алгебры, квадратные уравнения, геометрия и ключевые значения тригонометрии.',
      en: 'Core mathematics reference covering algebraic identities, quadratics, geometry, and key trigonometry values.',
    },
    sections: [
      {
        id: 'math-alg',
        title: { hy: 'Հանրահաշիվ և նույնություններ', ru: 'Алгебра и тождества', en: 'Algebra & Identities' },
        summary: {
          hy: 'Կրճատ բազմապատկման բանաձևեր, աստիճանների և լոգարիթմների հատկություններ։',
          ru: 'Формулы сокращённого умножения, свойства степеней и квадратного уравнения.',
          en: 'Special product identities, exponent rules, and quadratic formulas.',
        },
        formulas: [
          '(a ± b)² = a² ± 2ab + b²',
          'a² − b² = (a − b)(a + b)',
          'ax² + bx + c = 0  ⇒  D = b² − 4ac,  x₁,₂ = (−b ± √D) / (2a)',
          'x₁ + x₂ = −b/a,  x₁ · x₂ = c/a',
          'aᵐ · aⁿ = aᵐ⁺ⁿ,  (aᵐ)ⁿ = aᵐⁿ,  a⁰ = 1 (a ≠ 0)',
          'logₐ(xy) = logₐx + logₐy,  logₐ(xᵏ) = k·logₐx',
        ],
      },
      {
        id: 'math-geo',
        title: { hy: 'Երկրաչափություն և մակերեսներ', ru: 'Геометрия и площади', en: 'Geometry & Area' },
        summary: {
          hy: 'Հիմնական հարթաչափական պատկերների պարագծերն ու մակերեսները։',
          ru: 'Периметры, площади плоских фигур и объёмы базовых тел.',
          en: 'Essential formulas for plane figures and basic solid volumes.',
        },
        rows: [
          {
            term: { hy: 'Ուղղանկյուն եռանկյուն', ru: 'Прямоугольный треугольник', en: 'Right triangle' },
            detail: { hy: 'Պյութագորասի թեորեմը և մակերեսը', ru: 'Теорема Пифагора и площадь', en: 'Pythagorean theorem & area' },
            example: 'a² + b² = c², S = ½ab',
          },
          {
            term: { hy: 'Շրջանագիծ և շրջան', ru: 'Окружность и круг', en: 'Circle' },
            detail: { hy: 'Երկարություն և մակերես (r — շառավիղ)', ru: 'Длина и площадь (r — радиус)', en: 'Circumference & area' },
            example: 'C = 2πr, S = πr²',
          },
          {
            term: { hy: 'Սեղան', ru: 'Трапеция', en: 'Trapezoid' },
            detail: { hy: 'Հիմքերի կիսագումարը բազմապատկած բարձրությամբ', ru: 'Полусумма оснований на высоту', en: 'Average of bases times height' },
            example: 'S = ((a + b) / 2) · h',
          },
          {
            term: { hy: 'Գունդ', ru: 'Шар / сфера', en: 'Sphere' },
            detail: { hy: 'Ծավալ և մակերևույթի մակերես', ru: 'Объём и площадь поверхности', en: 'Volume & surface area' },
            example: 'V = ⁴⁄₃πr³, S = 4πr²',
          },
        ],
      },
      {
        id: 'math-trig',
        title: { hy: 'Եռանկյունաչափության հիմքեր', ru: 'Тригонометрия', en: 'Trigonometry Basics' },
        summary: {
          hy: 'Հիմնական նույնությունը և հաճախ հանդիպող անկյունների արժեքները։',
          ru: 'Основное тригонометрическое тождество и табличные углы.',
          en: 'Fundamental identity and standard angle values.',
        },
        formulas: [
          'sin²α + cos²α = 1',
          'tan α = sin α / cos α',
          'sin 30° = ½,  cos 30° = √3/2,  tan 30° = √3/3',
          'sin 45° = √2/2,  cos 45° = √2/2,  tan 45° = 1',
          'sin 60° = √3/2,  cos 60° = ½,  tan 60° = √3',
        ],
      },
    ],
  },
  chemistry: {
    subjectId: 'chemistry',
    intro: {
      hy: 'Ատոմի կառուցվածքը, պարբերական օրենքը, քիմիական կապերը, թթու-հիմքային pH սանդղակը, ռեակցիաների տեսակներն ու ստեխիոմետրիկ հիմնական բանաձևերը։',
      ru: 'Строение атома, периодический закон, химические связи, шкала pH, классы неорганических соединений, типы реакций и ключевые формулы расчётов.',
      en: 'Atomic structure, periodic trends, chemical bonding, pH scale, inorganic compound classes, reaction types, and stoichiometry formulas.',
    },
    sections: [
      {
        id: 'chem-atom',
        title: { hy: 'Ատոմ և պարբերական համակարգ', ru: 'Атом и таблица Менделеева', en: 'Atomic Structure & Periodic Table' },
        summary: {
          hy: 'Պրոտոնները որոշում են տարրի տեսակը (Z), նեյտրոնները՝ իզոտոպը, իսկ արտաքին էլեկտրոնները՝ քիմիական հատկությունները։',
          ru: 'Число протонов (Z) определяет элемент, нейтроны — изотоп, валентные электроны — химические свойства и связь.',
          en: 'Protons (Z) define the element, neutrons determine isotopes, and valence electrons drive chemical bonding.',
        },
        rows: [
          {
            term: { hy: 'Ալկալիական մետաղներ (IA)', ru: 'Щелочные металлы (IA)', en: 'Alkali metals (Group 1)' },
            detail: { hy: 'Li, Na, K — ակտիվ մետաղներ, ջրի հետ առաջացնում են հիմքեր', ru: 'Li, Na, K — бурно реагируют с водой, образуя щёлочи', en: 'Li, Na, K — highly reactive, form strong bases in water' },
            example: '2Na + 2H₂O → 2NaOH + H₂↑',
          },
          {
            term: { hy: 'Հալոգեններ (VIIA)', ru: 'Галогены (VIIA)', en: 'Halogens (Group 17)' },
            detail: { hy: 'F, Cl, Br, I — ուժեղ օքսիդացնողներ, 7 վալենտային էլեկտրոն', ru: 'F, Cl, Br, I — сильные окислители, 7 внешних электронов', en: 'F, Cl, Br, I — strong oxidizers with 7 valence electrons' },
            example: 'H₂ + Cl₂ → 2HCl',
          },
          {
            term: { hy: 'Ազնիվ գազեր (VIIIA)', ru: 'Благородные газы (VIIIA)', en: 'Noble gases (Group 18)' },
            detail: { hy: 'He, Ne, Ar — կայուն արտաքին թաղանթ, քիմիապես իներտ են', ru: 'He, Ne, Ar — завершённая оболочка, почти не вступают в реакции', en: 'He, Ne, Ar — full valence shell, chemically inert' },
            example: 'Ar (2, 8, 8)',
          },
          {
            term: { hy: 'Էլեկտրաբացասականություն', ru: 'Электроотрицательность', en: 'Electronegativity' },
            detail: { hy: 'Պարբերությունում ձախից աջ աճում է, խմբում վերևից ներքև՝ նվազում', ru: 'Растёт слева направо по периоду, падает сверху вниз по группе', en: 'Increases left→right across a period, decreases down a group' },
            example: 'F (3.98) — max',
          },
        ],
      },
      {
        id: 'chem-bonds',
        title: { hy: 'Քիմիական կապերի տեսակներ', ru: 'Типы химической связи', en: 'Types of Chemical Bonds' },
        summary: {
          hy: 'Ատոմների միջև էլեկտրոնների փոխանցումը կամ ընդհանրացումը ձևավորում է նյութերի հիմնական հատկությունները։',
          ru: 'Передача или обобществление электронов определяет температуру плавления, растворимость и проводимость вещества.',
          en: 'How atoms share or transfer electrons explains melting points, solubility, and conductivity.',
        },
        points: {
          hy: [
            'Իոնային կապ — մետաղի և ոչ մետաղի միջև (NaCl, CaO), էլեկտրոնը լրիվ անցնում է։',
            'Կովալենտային ոչ բևեռային — նույն ոչ մետաղների միջև (H₂, O₂, N₂)։',
            'Կովալենտային բևեռային — տարբեր ոչ մետաղների միջև (H₂O, HCl, NH₃)։',
            'Մետաղական կապ — ազատ էլեկտրոնների «գազ» մետաղական բյուրեղավանդակում (Cu, Fe, Al)։',
          ],
          ru: [
            'Ионная связь — между металлом и неметаллом (NaCl, CaO), полный перенос электрона.',
            'Ковалентная неполярная — между одинаковыми неметаллами (H₂, O₂, N₂).',
            'Ковалентная полярная — между разными неметаллами (H₂O, HCl, NH₃).',
            'Металлическая связь — общие свободные электроны в решётке металла (Cu, Fe, Al).',
          ],
          en: [
            'Ionic bond — metal + nonmetal (NaCl, CaO) via full electron transfer.',
            'Nonpolar covalent — identical nonmetals (H₂, O₂, N₂) sharing equally.',
            'Polar covalent — different nonmetals (H₂O, HCl, NH₃) sharing unequally.',
            'Metallic bond — sea of delocalized electrons in metal lattices (Cu, Fe, Al).',
          ],
        },
      },
      {
        id: 'chem-formulas',
        title: { hy: 'Հաշվարկային բանաձևեր և pH', ru: 'Формулы расчётов и шкала pH', en: 'Stoichiometry & pH Scale' },
        summary: {
          hy: 'Քիմիական խնդիրներում ամենահաճախ օգտագործվող քանակական հարաբերությունները։',
          ru: 'Главные расчётные формулы для решения задач по химии.',
          en: 'Core quantitative formulas used in chemistry problem solving.',
        },
        formulas: [
          'n = m / M   (mol)',
          'n = N / Nₐ   (Nₐ = 6.02 × 10²³ mol⁻¹)',
          'n = V / Vₘ   (STP: Vₘ = 22.4 L/mol)',
          'ω = (m_solute / m_solution) × 100%',
          'pH = −log₁₀[H⁺]   (0–6 < 7 < 8–14)',
          'HCl + NaOH → NaCl + H₂O',
        ],
      },
    ],
  },
  biology: {
    subjectId: 'biology',
    intro: {
      hy: 'Բջջի կառուցվածքը, ԴՆԹ-ի և ժառանգականության օրենքները, ֆոտոսինթեզը, բջջային շնչառությունը և մարդու օրգան-համակարգերը։',
      ru: 'Клеточные органеллы, генетика и ДНК, фотосинтез, клеточное дыхание и строение систем органов человека.',
      en: 'Cell organelles, DNA and genetics, photosynthesis, cellular respiration, and human organ systems.',
    },
    sections: [
      {
        id: 'bio-cell',
        title: { hy: 'Բջջային օրգանոիդներ', ru: 'Органеллы клетки', en: 'Cell Organelles' },
        summary: {
          hy: 'Էուկարիոտ բջջի հիմնական մասերն ու նրանց կենսաբանական գործառույթները։',
          ru: 'Основные структуры эукариотической клетки и их функции.',
          en: 'Major structures of eukaryotic cells and their core roles.',
        },
        rows: [
          {
            term: { hy: 'Կորիզ', ru: 'Ядро', en: 'Nucleus' },
            detail: { hy: 'Պահպանում է ԴՆԹ-ն և կարգավորում գեների աշխատանքը', ru: 'Хранит ДНК и управляет активностью генов', en: 'Stores DNA and coordinates gene expression' },
          },
          {
            term: { hy: 'Միտոքոնդրիա', ru: 'Митохондрия', en: 'Mitochondrion' },
            detail: { hy: 'Սինթեզում է ԱՏՖ՝ բջջի հիմնական էներգիան', ru: '«Энергетическая станция» — синтез АТФ', en: 'Powerhouse generating ATP energy' },
          },
          {
            term: { hy: 'Ռիբոսոմներ', ru: 'Рибосомы', en: 'Ribosomes' },
            detail: { hy: 'ԻՌՆԹ-ի հիման վրա սինթեզում են սպիտակուցներ', ru: 'Синтез белков по матрице мРНК', en: 'Synthesize proteins from mRNA' },
          },
          {
            term: { hy: 'Քլորոպլաստներ', ru: 'Хлоропласты', en: 'Chloroplasts' },
            detail: { hy: 'Միայն բույսերում․ իրականացնում են ֆոտոսինթեզ', ru: 'Только у растений: проведение фотосинтеза', en: 'Plant cells only: carry out photosynthesis' },
          },
          {
            term: { hy: 'Լիզոսոմներ', ru: 'Лизосомы', en: 'Lysosomes' },
            detail: { hy: 'Քայքայում են օրգանական մնացորդները', ru: 'Расщепляют отработанные молекулы и частицы', en: 'Break down cellular waste and macromolecules' },
          },
        ],
      },
      {
        id: 'bio-genetics',
        title: { hy: 'ԴՆԹ և ժառանգականություն', ru: 'ДНК и генетика', en: 'DNA & Genetics' },
        summary: {
          hy: 'Նուկլեինաթթուների կոմպլեմենտարության կանոնը և Մենդելի օրինաչափությունները։',
          ru: 'Правило комплементарности нуклеотидов и основы наследования.',
          en: 'Base-pairing rules and foundational inheritance patterns.',
        },
        formulas: [
          'DNA:  A ↔ T,   G ↔ C',
          'RNA:  A ↔ U,   G ↔ C',
          '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
          'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP',
        ],
      },
      {
        id: 'bio-systems',
        title: { hy: 'Մարդու օրգան-համակարգեր', ru: 'Системы органов человека', en: 'Human Organ Systems' },
        summary: {
          hy: 'Օրգանիզմի հավասարակշռությունը (հոմեոստազը) պահպանող առանցքային համակարգերը։',
          ru: 'Ключевые системы, обеспечивающие гомеостаз организма.',
          en: 'Core systems maintaining internal balance (homeostasis).',
        },
        points: {
          hy: [
            'Արյան շրջանառության համակարգ — սիրտ, զարկերակներ, երակներ և մազանոթներ (թթվածնի փոխադրում)։',
            'Շնչառական համակարգ — թոքեր և ալվեոլներ (գազափոխանակություն O₂ / CO₂)։',
            'Նյարդային համակարգ — գլխուղեղ, ողնուղեղ և նեյրոններ (արագ ազդանշաններ)։',
            'Իմունային համակարգ — լեյկոցիտներ և հակամարմիններ (պաշտպանություն վարակներից)։',
          ],
          ru: [
            'Кровеносная система — сердце, артерии, вены и капилляры (транспорт кислорода и веществ).',
            'Дыхательная система — лёгкие и альвеолы (газообмен O₂ / CO₂).',
            'Нервная система — головной и спинной мозг, нейроны (быстрая регуляция).',
            'Иммунная система — лейкоциты и антитела (защита от инфекций).',
          ],
          en: [
            'Circulatory system — heart, arteries, veins, capillaries transporting oxygen and nutrients.',
            'Respiratory system — lungs and alveoli performing O₂ / CO₂ gas exchange.',
            'Nervous system — brain, spinal cord, and neurons enabling fast coordination.',
            'Immune system — white blood cells and antibodies defending against pathogens.',
          ],
        },
      },
    ],
  },
  geography: {
    subjectId: 'geography',
    intro: {
      hy: 'Հայաստանի ֆիզիկական աշխարհագրությունը, Երկրի ներքին շերտերը, կլիմայական գոտիներն ու մայրցամաքների հիմնական տվյալները։',
      ru: 'Физическая география Армении, строение Земли, климатические пояса и главные рекорды планеты.',
      en: 'Physical geography of Armenia, Earth’s interior layers, climate zones, and world geographic facts.',
    },
    sections: [
      {
        id: 'geo-armenia',
        title: { hy: 'Հայաստանի ռելիեֆն ու ջրերը', ru: 'Рельеф и воды Армении', en: 'Armenia: Relief & Water' },
        summary: {
          hy: 'Հայաստանի Հանրապետության ամենակարևոր բնական օբյեկտներն ու չափանիշները։',
          ru: 'Главные природные объекты и показатели Республики Армения.',
          en: 'Key natural landmarks and physical metrics of Armenia.',
        },
        rows: [
          {
            term: { hy: 'Արագած լեռ', ru: 'Гора Арагац', en: 'Mount Aragats' },
            detail: { hy: 'Հայաստանի ամենաբարձր գագաթը (հանգած հրաբուխ)', ru: 'Высшая точка Армении (потухший вулкан)', en: 'Highest peak in Armenia (extinct stratovolcano)' },
            example: '4,090 m',
          },
          {
            term: { hy: 'Սևանա լիճ', ru: 'Озеро Севан', en: 'Lake Sevan' },
            detail: { hy: 'Կովկասի ամենամեծ բարձրլեռնային քաղցրահամ լիճը', ru: 'Крупнейшее высокогорное пресное озеро Кавказа', en: 'Largest high-altitude freshwater lake in the Caucasus' },
            example: '~1,900 m elev.',
          },
          {
            term: { hy: 'Հրազդան գետ', ru: 'Река Раздан', en: 'Hrazdan River' },
            detail: { hy: 'Սևանա լճից դուրս հոսող միակ գետը, հոսում է Երևանով', ru: 'Единственная река, вытекающая из Севана', en: 'Only outflow of Lake Sevan, flows through Yerevan' },
            example: '141 km',
          },
          {
            term: { hy: 'Արաքս գետ', ru: 'Река Аракс', en: 'Aras River' },
            detail: { hy: 'Հայկական լեռնաշխարհի կարևորագույն գետերից մեկը', ru: 'Крупная река Армянского нагорья', en: 'Major river of the Armenian Highlands' },
            example: '1,072 km',
          },
          {
            term: { hy: 'ՀՀ տարածքը', ru: 'Площадь Армении', en: 'Total Area' },
            detail: { hy: '10 մարզ և մայրաքաղաք Երևան', ru: '10 областей (марзов) и столица Ереван', en: '10 provinces (marzes) + Yerevan' },
            example: '29,743 km²',
          },
        ],
      },
      {
        id: 'geo-earth',
        title: { hy: 'Երկրի կառուցվածքն ու գոտիները', ru: 'Строение Земли и пояса', en: 'Earth Layers & Climate Belts' },
        summary: {
          hy: 'Երկիր մոլորակի ներքին շերտերը և մթնոլորտային շրջանառությունը։',
          ru: 'Внутренние оболочки планеты и основные климатические зоны.',
          en: 'Earth’s internal structure and primary global climate belts.',
        },
        points: {
          hy: [
            'Երկրի շերտերը՝ երկրակեղև (5–70 կմ), պատյան/մանտիա (~2900 կմ), արտաքին և ներքին միջուկ։',
            'Հասարակածային գոտի — տաք և խոնավ ամբողջ տարին։',
            'Արևադարձային գոտի — չորային և անապատային պայմաններ (Սահարա, Արաբիա)։',
            'Բարեխառն գոտի — արտահայտված 4 եղանակ։',
            'Բևեռային գոտի — խիստ սառը կլիմա և մշտական սառցածածկույթ։',
          ],
          ru: [
            'Слои Земли: земная кора (5–70 км), мантия (~2900 км), внешнее жидкое и внутреннее твёрдое ядро.',
            'Экваториальный пояс — жарко и влажно круглый год.',
            'Тропический пояс — сухой климат, крупные пустыни (Сахара, Аравия).',
            'Умеренный пояс — чёткая смена четырёх сезонов.',
            'Полярный пояс — экстремально низкие температуры и ледники.',
          ],
          en: [
            'Earth’s layers: crust (5–70 km), mantle (~2,900 km), liquid outer core, solid inner core.',
            'Equatorial belt — hot and humid year-round.',
            'Tropical belt — dry climate forming major deserts (Sahara, Arabia).',
            'Temperate belt — four distinct seasons.',
            'Polar belt — extreme cold with permanent ice sheets.',
          ],
        },
      },
    ],
  },
  physics: {
    subjectId: 'physics',
    intro: {
      hy: 'Մեխանիկայի, էլեկտրականության, օպտիկայի և ջերմադինամիկայի հիմնական օրենքները, SI միավորներն ու բանաձևերը։',
      ru: 'Основные законы механики, электричества, термодинамики и оптики вместе с единицами системы СИ.',
      en: 'Essential laws and formulas for mechanics, electricity, thermodynamics, and optics with SI units.',
    },
    sections: [
      {
        id: 'phys-mech',
        title: { hy: 'Մեխանիկա և էներգիա', ru: 'Механика и энергия', en: 'Mechanics & Energy' },
        summary: {
          hy: 'Շարժման, ուժերի և էներգիայի պահպանման հիմնական բանաձևերը։',
          ru: 'Базовые формулы кинематики, динамики и сохранения энергии.',
          en: 'Core kinematics, dynamics, and conservation formulas.',
        },
        formulas: [
          'v = s / t,   a = (v − v₀) / t',
          'F = m · a',
          'p = m · v',
          'Eₖ = ½ m v²,   Eₚ = m g h   (g ≈ 9.81 m/s²)',
          'A = F · s · cos α,   P = A / t',
        ],
      },
      {
        id: 'phys-elec',
        title: { hy: 'Էլեկտրականություն և SI միավորներ', ru: 'Электричество и единицы СИ', en: 'Electricity & SI Units' },
        summary: {
          hy: 'Օհմի օրենքը և ամենակարևոր չափման միավորները։',
          ru: 'Закон Ома и таблица базовых физических величин.',
          en: 'Ohm’s law and essential SI units table.',
        },
        rows: [
          { term: { hy: 'Ուժ (F)', ru: 'Сила (F)', en: 'Force (F)' }, detail: { hy: 'Նյուտոն (N)', ru: 'Ньютон (Н / N)', en: 'Newton (N)' }, example: '1 N = 1 kg·m/s²' },
          { term: { hy: 'Էներգիա / Աշխատանք', ru: 'Энергия / работа', en: 'Energy / Work' }, detail: { hy: 'Ջոուլ (J)', ru: 'Джоуль (Дж / J)', en: 'Joule (J)' }, example: '1 J = 1 N·m' },
          { term: { hy: 'Հզորություն (P)', ru: 'Мощность (P)', en: 'Power (P)' }, detail: { hy: 'Վատտ (W)', ru: 'Ватт (Вт / W)', en: 'Watt (W)' }, example: 'P = U · I' },
          { term: { hy: 'Օհմի օրենք', ru: 'Закон Ома', en: 'Ohm’s Law' }, detail: { hy: 'Հոսանք, լարում, դիմադրություն', ru: 'Ток, напряжение, сопротивление', en: 'Current, voltage, resistance' }, example: 'I = U / R' },
        ],
      },
    ],
  },
  informatics: {
    subjectId: 'informatics',
    intro: {
      hy: 'Երկուական համակարգ, ալգորիթմների բարդություն (Big-O), հիմնական տվյալների կառուցվածքներ և համակարգչային ցանցերի սկզբունքներ։',
      ru: 'Двоичная система счисления, оценка сложности алгоритмов (Big-O), структуры данных и основы сетей.',
      en: 'Binary arithmetic, Big-O complexity, core data structures, and networking fundamentals.',
    },
    sections: [
      {
        id: 'inf-binary',
        title: { hy: 'Թվային համակարգեր և բիթեր', ru: 'Системы счисления и биты', en: 'Number Systems & Bits' },
        summary: {
          hy: 'Համակարգիչներն ամեն ինչ պահպանում են երկուական (0 և 1) կոդով։',
          ru: 'Компьютеры кодируют числа, текст и графику в виде последовательностей битов 0 и 1.',
          en: 'Computers encode all data using binary digits (bits: 0 and 1).',
        },
        formulas: [
          '1 byte = 8 bits   (0..255)',
          '1 KB = 1024 bytes,   1 MB = 1024 KB',
          '10₁₀ = 1010₂ = A₁₆',
          '255₁₀ = 11111111₂ = FF₁₆',
        ],
      },
      {
        id: 'inf-ds',
        title: { hy: 'Բարդություն (Big-O) և կառուցվածքներ', ru: 'Сложность (Big-O) и структуры', en: 'Big-O & Data Structures' },
        summary: {
          hy: 'Ինչպես է ալգորիթմի արագությունը կախված մուտքային տվյալների չափից։',
          ru: 'Как растёт время выполнения алгоритма при увеличении входных данных.',
          en: 'How algorithm runtime scales with input size n.',
        },
        rows: [
          { term: 'O(1)', detail: { hy: 'Հաստատուն ժամանակ (զանգվածի ինդեքս, hash lookup)', ru: 'Константное время (доступ по индексу, хеш-таблица)', en: 'Constant time (array index, hash lookup)' } },
          { term: 'O(log n)', detail: { hy: 'Լոգարիթմական (երկուական որոնում)', ru: 'Логарифмическое (бинарный поиск)', en: 'Logarithmic (binary search)' } },
          { term: 'O(n)', detail: { hy: 'Գծային (մեկ անցում ցուցակով)', ru: 'Линейное (один проход по массиву)', en: 'Linear (single pass scan)' } },
          { term: 'O(n log n)', detail: { hy: 'Արդյունավետ տեսակավորում (Merge Sort)', ru: 'Эффективная сортировка (Merge / Timsort)', en: 'Efficient sorting (Merge Sort)' } },
          { term: 'O(n²)', detail: { hy: 'Ներդրված ցիկլեր (Bubble Sort)', ru: 'Вложенные циклы (сортировка пузырьком)', en: 'Nested loops (Bubble Sort)' } },
        ],
      },
    ],
  },
  armenian_history: {
    subjectId: 'armenian_history',
    intro: {
      hy: 'Հայոց պատմության կարևորագույն դարաշրջանները, արքայատոհմերը և շրջադարձային տարեթվերը։',
      ru: 'Ключевые эпохи, династии и переломные даты истории Армении.',
      en: 'Major eras, dynasties, and pivotal dates across Armenian history.',
    },
    sections: [
      {
        id: 'hist-dates',
        title: { hy: 'Առանցքային տարեթվեր', ru: 'Ключевые даты', en: 'Landmark Dates' },
        summary: {
          hy: 'Դպրոցական ծրագրի և քննությունների համար ամենակարևոր պատմական իրադարձությունները։',
          ru: 'Главные события, чаще всего встречающиеся на экзаменах.',
          en: 'Essential milestones for school studies and exams.',
        },
        rows: [
          { term: '782 BC', detail: { hy: 'Արգիշտի I-ը հիմնադրեց Էրեբունին (Երևան)', ru: 'Аргишти I основал крепость Эребуни (Ереван)', en: 'King Argishti I founded Erebuni (Yerevan)' } },
          { term: '95–55 BC', detail: { hy: 'Տիգրան II Մեծի գահակալությունը', ru: 'Правление Тиграна II Великого', en: 'Reign of Tigranes the Great' } },
          { term: '301 AD', detail: { hy: 'Քրիստոնեության ընդունումը որպես պետական կրոն', ru: 'Принятие христианства государственной религией', en: 'Adoption of Christianity as state religion' } },
          { term: '405 AD', detail: { hy: 'Մեսրոպ Մաշտոցը ստեղծեց հայոց այբուբենը', ru: 'Месроп Маштоц создал армянский алфавит', en: 'Mesrop Mashtots created the Armenian alphabet' } },
          { term: '451 AD', detail: { hy: 'Ավարայրի ճակատամարտը', ru: 'Аварайрская битва', en: 'Battle of Avarayr' } },
          { term: '1918', detail: { hy: 'Հայաստանի Առաջին Հանրապետության հռչակում', ru: 'Провозглашение Первой Республики Армения', en: 'Declaration of the First Republic of Armenia' } },
          { term: '1991', detail: { hy: 'ՀՀ անկախության հռչակում (սեպտեմբերի 21)', ru: 'Независимость Республики Армения (21 сентября)', en: 'Independence of the Republic of Armenia (Sept 21)' } },
        ],
      },
    ],
  },
  armenian_lang: {
    subjectId: 'armenian_lang',
    intro: {
      hy: 'Հայոց լեզվի հիմնական ուղղագրական կանոնները, հոլովները, խոսքի մասերը և կետադրական նշանները։',
      ru: 'Основные правила орфографии, падежи, части речи и знаки препинания армянского языка.',
      en: 'Core Armenian orthography, noun cases, parts of speech, and punctuation reference.',
    },
    sections: [
      {
        id: 'arm-spell',
        title: { hy: 'Ուղղագրության հիմքեր', ru: 'Основы орфографии', en: 'Core Spelling Rules' },
        summary: {
          hy: 'Ամենահաճախ շփոթվող տառերի և կետադրական նշանների արագ հիշեցում։',
          ru: 'Краткая памятка по самым частым правилам правописания и пунктуации.',
          en: 'Quick guide to the most frequently tested spelling and punctuation rules.',
        },
        points: {
          hy: [
            'Օ / Ո — բառասկզբում «օ» ենք գրում, բացառությամբ «ով», «ովքեր» բառերի։',
            'Է / Ե — բառասկզբում «է» ենք գրում, բացառությամբ «եմ, ես, է, ենք, եք, են» (միայն «է»-ն է)։',
            'Բութ (՝) — դրվում է զեղչված ստորոգյալի, բացահայտիչի և կոչականի ժամանակ։',
            'Շեշտ (՛) — դրվում է հրամայական, կոչական և հարցական բառերի վերջին ձայնավորի վրա։',
          ],
          ru: [
            'Օ / Ո — в начале слова звук «о» пишется как «օ», кроме слов «ով» и «ովքեր».',
            'Բութ (՝) — ставится вместо пропущенного глагола и при обособлениях.',
            'Շեշտ (՛) — ударение/интонация на последней гласной при обращении или повелении.',
            'Պարույկ (՞) — вопросительный знак ставится над ударной гласной вопросительного слова.',
          ],
          en: [
            'Օ / Ո — initial “o” is written «օ» except in «ով» (who) and «ովքեր».',
            'Բութ (՝) — separates appositives and marks omitted predicates.',
            'Շեշտ (՛) — stress mark placed on imperative and vocative words.',
            'Պարույկ (՞) — Armenian question mark placed directly over the stressed vowel.',
          ],
        },
      },
      {
        id: 'arm-cases',
        title: { hy: 'Հայերենի 7 հոլովները', ru: '7 падежей армянского языка', en: 'The 7 Armenian Cases' },
        summary: {
          hy: 'Գոյականների թեքման հիմնական հարցերը։',
          ru: 'Вопросы и основные значения всех семи падежей.',
          en: 'Questions and grammatical roles for all seven noun cases.',
        },
        rows: [
          { term: { hy: 'Ուղղական', ru: 'Именительный', en: 'Nominative' }, detail: { hy: 'Ո՞վ, ի՞նչ', ru: 'Кто? Что?', en: 'Who? What?' } },
          { term: { hy: 'Սեռական', ru: 'Родительный', en: 'Genitive' }, detail: { hy: 'Ո՞ւմ, ինչի՞', ru: 'Кого? Чего? Чей?', en: 'Of whom? Whose?' } },
          { term: { hy: 'Տրական', ru: 'Дательный', en: 'Dative' }, detail: { hy: 'Ո՞ւմ, ինչի՞ն', ru: 'Кому? Чему?', en: 'To whom? To what?' } },
          { term: { hy: 'Հայցական', ru: 'Винительный', en: 'Accusative' }, detail: { hy: 'Ո՞ւմ, ի՞նչը', ru: 'Кого? Что?', en: 'Whom? What? (object)' } },
          { term: { hy: 'Բացառական', ru: 'Исходный (аблатив)', en: 'Ablative' }, detail: { hy: 'Ումի՞ց, ինչի՞ց', ru: 'От кого? От чего?', en: 'From whom? From what?' } },
          { term: { hy: 'Գործիական', ru: 'Творительный', en: 'Instrumental' }, detail: { hy: 'Ումո՞վ, ինչո՞վ', ru: 'Кем? Чем?', en: 'By / with what?' } },
          { term: { hy: 'Ներգոյական', ru: 'Местный (локатив)', en: 'Locative' }, detail: { hy: 'Ո՞ւմ մեջ, ինչո՞ւմ', ru: 'В чём? Где?', en: 'In what? Where?' } },
        ],
      },
    ],
  },
  armenian_lit: {
    subjectId: 'armenian_lit',
    intro: {
      hy: 'Հայ գրականության դասական հեղինակները, առանցքային ստեղծագործությունները և գրական ժանրերը։',
      ru: 'Классики армянской литературы, их главные произведения и основные литературные жанры.',
      en: 'Classic Armenian authors, landmark works, and core literary genres.',
    },
    sections: [
      {
        id: 'lit-authors',
        title: { hy: 'Դասական հեղինակներ', ru: 'Классические авторы', en: 'Classic Authors' },
        summary: {
          hy: 'Հայ գրականության կարևորագույն դեմքերը և նրանց հայտնի գործերը։',
          ru: 'Главные имена армянской литературы и их ключевые произведения.',
          en: 'Essential figures of Armenian literature and famous works.',
        },
        rows: [
          { term: { hy: 'Խաչատուր Աբովյան', ru: 'Хачатур Абовян', en: 'Khachatur Abovyan' }, detail: { hy: '«Վերք Հայաստանի» — նոր գրականության հիմնադիր', ru: '«Раны Армении» — основоположник новой литературы', en: '“Wounds of Armenia” — pioneer of modern literature' } },
          { term: { hy: 'Հովհաննես Թումանյան', ru: 'Ованес Туманян', en: 'Hovhannes Tumanyan' }, detail: { hy: '«Անուշ», «Սասունցի Դավիթ», քառյակներ և հեքիաթներ', ru: '«Ануш», поэмы, баллады и сказки', en: '“Anush”, ballads, fairy tales, and quatrains' } },
          { term: { hy: 'Եղիշե Չարենց', ru: 'Егише Чаренц', en: 'Yeghishe Charents' }, detail: { hy: '«Ես իմ անուշ Հայաստանի», XX դարի պոեզիա', ru: '«Я мою сладкую Армению...», поэзия XX века', en: '“I Love My Sweet Armenia”, 20th-century poetry' } },
          { term: { hy: 'Ավետիք Իսահակյան', ru: 'Аветик Исаакян', en: 'Avetik Isahakyan' }, detail: { hy: '«Աբու-Լալա Մահարի», քնարերգություն', ru: '«Абу-Лала Маари», лирическая поэзия', en: '“Abu-Lala Mahari”, lyric poetry' } },
          { term: { hy: 'Վիլյամ Սարոյան', ru: 'Уильям Сароян', en: 'William Saroyan' }, detail: { hy: 'Պատմվածքներ և պիեսներ մարդկայնության մասին', ru: 'Рассказы и пьесы о добре и человеческом тепле', en: 'Short stories and plays celebrating humanity' } },
        ],
      },
    ],
  },
  english: {
    subjectId: 'english',
    intro: {
      hy: 'Անգլերենի ժամանակաձևերի, պայմանական նախադասությունների և անկանոն բայերի ամփոփ տեղեկատու։',
      ru: 'Сводный справочник по временам английского языка, условным предложениям и неправильным глаголам.',
      en: 'Quick grammar handbook covering English tenses, conditionals, and common irregular verbs.',
    },
    sections: [
      {
        id: 'eng-tenses',
        title: { hy: 'Հիմնական ժամանակաձևեր', ru: 'Основные времена', en: 'Core Tenses' },
        summary: {
          hy: 'Ե՞րբ և ինչպե՞ս կիրառել ամենահաճախ օգտագործվող ժամանակաձևերը։',
          ru: 'Краткая таблица самых важных времён английского языка.',
          en: 'Structure and usage for the most essential English tenses.',
        },
        rows: [
          { term: 'Present Simple', detail: { hy: 'Սովորություններ, փաստեր', ru: 'Привычки и факты', en: 'Habits & general truths' }, example: 'I study every day.' },
          { term: 'Present Continuous', detail: { hy: 'Գործողություն հենց հիմա', ru: 'Действие прямо сейчас', en: 'Action happening now' }, example: 'She is reading now.' },
          { term: 'Past Simple', detail: { hy: 'Անցյալում ավարտված գործողություն', ru: 'Завершённое действие в прошлом', en: 'Completed past action' }, example: 'We visited Yerevan.' },
          { term: 'Present Perfect', detail: { hy: 'Արդյունք՝ կապված ներկայի հետ', ru: 'Опыт или результат к настоящему', en: 'Experience / present result' }, example: 'I have finished.' },
          { term: 'Future Simple', detail: { hy: 'Կանխատեսումներ և որոշումներ', ru: 'Предсказания и решения', en: 'Predictions & spontaneous decisions' }, example: 'I will help you.' },
        ],
      },
      {
        id: 'eng-irregular',
        title: { hy: 'Հաճախ հանդիպող անկանոն բայեր', ru: 'Частые неправильные глаголы', en: 'Common Irregular Verbs' },
        summary: {
          hy: 'Բայի երեք հիմնական ձևերը (V1 – V2 – V3)։',
          ru: 'Три базовые формы глагола (V1 – V2 – V3).',
          en: 'Base, past simple, and past participle forms.',
        },
        formulas: [
          'be — was/were — been',
          'go — went — gone',
          'do — did — done',
          'have — had — had',
          'see — saw — seen',
          'write — wrote — written',
          'take — took — taken',
        ],
      },
    ],
  },
};

export function getSubjectReference(subjectId: SubjectId): SubjectReference | undefined {
  return SUBJECT_REFERENCES[subjectId];
}
