import type { Language, LocalizedText } from '../../types/app';

export const localized = (hy: string, ru: string, en: string): LocalizedText => ({ hy, ru, en });
export const ui = (language: Language, hy: string, ru: string, en: string) =>
  ({ hy, ru, en })[language];

export type Scene =
  | 'europe'
  | 'east-asia'
  | 'middle-east'
  | 'south-asia'
  | 'central-asia'
  | 'africa';

export type RegionId = Scene;

export interface LanguageEntry {
  id: string;
  /** Endonym shown on cards and in the course header. */
  native: string;
  /** ISO 3166-1 alpha-2 code used for the locally bundled flag image. */
  flag: string;
  scene: Scene;
  /** True when the course includes the full six-unit A1 pathway. */
  expanded?: boolean;
  /** Twelve essentials, aligned with STARTER_MEANINGS in course.ts. */
  starter: string[];
}

type Row = [id: string, native: string, flag: string, scene: Scene, starter: string, expanded?: boolean];

// Ordered roughly by how often learners choose them, then alphabetically by region.
const rows: Row[] = [
  ['en', 'English', 'gb', 'europe', 'hello|hi|thank you|yes|no|sorry|water|bread|coffee|house|friend|goodbye', true],
  ['hy', 'Հայերեն', 'am', 'middle-east', 'բարև ձեզ|բարև|շնորհակալություն|այո|ոչ|ներեցեք|ջուր|հաց|սուրճ|տուն|ընկեր|ցտեսություն', true],
  ['ru', 'Русский', 'ru', 'europe', 'здравствуйте|привет|спасибо|да|нет|извините|вода|хлеб|кофе|дом|друг|до свидания', true],
  ['fr', 'Français', 'fr', 'europe', 'bonjour|salut|merci|oui|non|pardon|eau|pain|café|maison|ami|au revoir', true],
  ['de', 'Deutsch', 'de', 'europe', 'Guten Tag|Hallo|danke|ja|nein|Entschuldigung|Wasser|Brot|Kaffee|Haus|Freund|auf Wiedersehen', true],
  ['es', 'Español', 'es', 'europe', 'hola|buenas|gracias|sí|no|perdón|agua|pan|café|casa|amigo|adiós', true],
  ['it', 'Italiano', 'it', 'europe', 'buongiorno|ciao|grazie|sì|no|scusa|acqua|pane|caffè|casa|amico|arrivederci', true],
  ['pt', 'Português', 'pt', 'europe', 'olá|oi|obrigado|sim|não|desculpa|água|pão|café|casa|amigo|adeus', true],
  ['ja', '日本語', 'jp', 'east-asia', 'こんにちは|やあ|ありがとう|はい|いいえ|すみません|水|パン|コーヒー|家|友達|さようなら'],
  ['zh', '中文', 'cn', 'east-asia', '你好|嗨|谢谢|是|不|对不起|水|面包|咖啡|房子|朋友|再见'],
  ['ko', '한국어', 'kr', 'east-asia', '안녕하세요|안녕|감사합니다|네|아니요|죄송합니다|물|빵|커피|집|친구|안녕히 가세요'],
  ['tr', 'Türkçe', 'tr', 'middle-east', 'merhaba|selam|teşekkürler|evet|hayır|affedersiniz|su|ekmek|kahve|ev|arkadaş|hoşça kal'],
  ['ar', 'العربية', 'sa', 'middle-east', 'مرحباً|أهلاً|شكراً|نعم|لا|عذراً|ماء|خبز|قهوة|منزل|صديق|مع السلامة'],
  ['hi', 'हिन्दी', 'in', 'south-asia', 'नमस्ते|हैलो|धन्यवाद|हाँ|नहीं|माफ़ कीजिए|पानी|रोटी|कॉफ़ी|घर|दोस्त|अलविदा'],
  ['fa', 'فارسی', 'ir', 'middle-east', 'سلام|درود|ممنون|بله|نه|ببخشید|آب|نان|قهوه|خانه|دوست|خداحافظ'],
  ['el', 'Ελληνικά', 'gr', 'europe', 'γεια σας|γεια|ευχαριστώ|ναι|όχι|συγγνώμη|νερό|ψωμί|καφές|σπίτι|φίλος|αντίο'],
  ['nl', 'Nederlands', 'nl', 'europe', 'goedendag|hallo|dank je|ja|nee|sorry|water|brood|koffie|huis|vriend|tot ziens'],
  ['sv', 'Svenska', 'se', 'europe', 'god dag|hej|tack|ja|nej|ursäkta|vatten|bröd|kaffe|hus|vän|hej då'],
  ['no', 'Norsk', 'no', 'europe', 'god dag|hei|takk|ja|nei|unnskyld|vann|brød|kaffe|hus|venn|ha det'],
  ['da', 'Dansk', 'dk', 'europe', 'goddag|hej|tak|ja|nej|undskyld|vand|brød|kaffe|hus|ven|farvel'],
  ['fi', 'Suomi', 'fi', 'europe', 'hyvää päivää|hei|kiitos|kyllä|ei|anteeksi|vesi|leipä|kahvi|talo|ystävä|näkemiin'],
  ['pl', 'Polski', 'pl', 'europe', 'dzień dobry|cześć|dziękuję|tak|nie|przepraszam|woda|chleb|kawa|dom|przyjaciel|do widzenia'],
  ['cs', 'Čeština', 'cz', 'europe', 'dobrý den|ahoj|děkuji|ano|ne|promiňte|voda|chléb|káva|dům|přítel|na shledanou'],
  ['uk', 'Українська', 'ua', 'europe', 'добрий день|привіт|дякую|так|ні|вибачте|вода|хліб|кава|дім|друг|до побачення'],
  ['ro', 'Română', 'ro', 'europe', 'bună ziua|salut|mulțumesc|da|nu|scuzați|apă|pâine|cafea|casă|prieten|la revedere'],
  ['hu', 'Magyar', 'hu', 'europe', 'jó napot|szia|köszönöm|igen|nem|elnézést|víz|kenyér|kávé|ház|barát|viszontlátásra'],
  ['sr', 'Српски', 'rs', 'europe', 'добар дан|здраво|хвала|да|не|извините|вода|хлеб|кафа|кућа|пријатељ|довиђења'],
  ['hr', 'Hrvatski', 'hr', 'europe', 'dobar dan|bok|hvala|da|ne|oprostite|voda|kruh|kava|kuća|prijatelj|doviđenja'],
  ['bg', 'Български', 'bg', 'europe', 'здравейте|здравей|благодаря|да|не|извинете|вода|хляб|кафе|дом|приятел|довиждане'],
  ['sk', 'Slovenčina', 'sk', 'europe', 'dobrý deň|ahoj|ďakujem|áno|nie|prepáčte|voda|chlieb|káva|dom|priateľ|dovidenia'],
  ['lt', 'Lietuvių', 'lt', 'europe', 'laba diena|labas|ačiū|taip|ne|atsiprašau|vanduo|duona|kava|namas|draugas|iki pasimatymo'],
  ['et', 'Eesti', 'ee', 'europe', 'tere päevast|tere|aitäh|jah|ei|vabandage|vesi|leib|kohv|maja|sõber|head aega'],
  ['is', 'Íslenska', 'is', 'europe', 'góðan dag|hæ|takk|já|nei|afsakið|vatn|brauð|kaffi|hús|vinur|bless'],
  ['sq', 'Shqip', 'al', 'europe', 'përshëndetje|tungjatjeta|faleminderit|po|jo|më falni|ujë|bukë|kafe|shtëpi|mik|mirupafshim'],
  ['mk', 'Македонски', 'mk', 'europe', 'добар ден|здраво|благодарам|да|не|извинете|вода|леб|кафе|куќа|пријател|догледање'],
  ['be', 'Беларуская', 'by', 'europe', 'добры дзень|прывітанне|дзякуй|так|не|прабачце|вада|хлеб|кава|дом|сябар|да пабачэння'],
  ['ka', 'ქართული', 'ge', 'middle-east', 'გამარჯობა|სალამი|მადლობა|დიახ|არა|ბოდიში|წყალი|პური|ყავა|სახლი|მეგობარი|ნახვამდის'],
  ['he', 'עברית', 'il', 'middle-east', 'שלום|היי|תודה|כן|לא|סליחה|מים|לחם|קפה|בית|חבר|להתראות'],
  ['az', 'Azərbaycanca', 'az', 'middle-east', 'salam|salamlar|təşəkkürlər|bəli|xeyr|bağışlayın|su|çörək|qəhvə|ev|dost|sağ olun'],
  ['bn', 'বাংলা', 'bd', 'south-asia', 'নমস্কার|হ্যালো|ধন্যবাদ|হ্যাঁ|না|দুঃখিত|জল|রুটি|কফি|বাড়ি|বন্ধু|বিদায়'],
  ['ur', 'اردو', 'pk', 'south-asia', 'السلام علیکم|سلام|شکریہ|ہاں|نہیں|معاف کیجیے|پانی|روٹی|کافی|گھر|دوست|خدا حافظ'],
  ['ta', 'தமிழ்', 'in', 'south-asia', 'வணக்கம்|ஹலோ|நன்றி|ஆம்|இல்லை|மன்னிக்கவும்|தண்ணீர்|ரொட்டி|காபி|வீடு|நண்பன்|பிரியாவிடை'],
  ['ne', 'नेपाली', 'np', 'south-asia', 'नमस्ते|नमस्कार|धन्यवाद|हो|होइन|माफ गर्नुहोस्|पानी|रोटी|कफी|घर|साथी|बिदा'],
  ['id', 'Bahasa Indonesia', 'id', 'east-asia', 'selamat siang|halo|terima kasih|ya|tidak|maaf|air|roti|kopi|rumah|teman|selamat tinggal'],
  ['vi', 'Tiếng Việt', 'vn', 'east-asia', 'xin chào|chào|cảm ơn|vâng|không|xin lỗi|nước|bánh mì|cà phê|nhà|bạn|tạm biệt'],
  ['th', 'ไทย', 'th', 'east-asia', 'สวัสดี|หวัดดี|ขอบคุณ|ใช่|ไม่|ขอโทษ|น้ำ|ขนมปัง|กาแฟ|บ้าน|เพื่อน|ลาก่อน'],
  ['ms', 'Bahasa Melayu', 'my', 'east-asia', 'selamat sejahtera|helo|terima kasih|ya|tidak|maaf|air|roti|kopi|rumah|kawan|selamat tinggal'],
  ['kk', 'Қазақша', 'kz', 'central-asia', 'сәлеметсіз бе|сәлем|рақмет|иә|жоқ|кешіріңіз|су|нан|кофе|үй|дос|сау болыңыз'],
  ['mn', 'Монгол', 'mn', 'central-asia', 'сайн байна уу|сайн уу|баярлалаа|тийм|үгүй|уучлаарай|ус|талх|кофе|гэр|найз|баяртай'],
  ['sw', 'Kiswahili', 'ke', 'africa', 'habari|hujambo|asante|ndiyo|hapana|samahani|maji|mkate|kahawa|nyumba|rafiki|kwaheri'],
  ['am', 'አማርኛ', 'et', 'africa', 'ሰላም|ሃሎ|አመሰግናለሁ|አዎ|አይ|ይቅርታ|ውሃ|ዳቦ|ቡና|ቤት|ጓደኛ|ደህና ሁን'],
  ['ha', 'Hausa', 'ng', 'africa', 'sannu|ina kwana|na gode|eh|a\'a|yi haƙuri|ruwa|burodi|kofi|gida|aboki|sai anjima'],
  ['af', 'Afrikaans', 'za', 'africa', 'goeie dag|hallo|dankie|ja|nee|verskoon my|water|brood|koffie|huis|vriend|totsiens'],
];

export const LANGUAGE_CATALOG: LanguageEntry[] = rows.map(([id, native, flag, scene, words, expanded]) => ({
  id,
  native,
  flag,
  scene,
  expanded,
  starter: words.split('|'),
}));

export const LANGUAGE_IDS = LANGUAGE_CATALOG.map((entry) => entry.id);

export const REGIONS: { id: 'all' | RegionId; hy: string; ru: string; en: string }[] = [
  { id: 'all', hy: 'Բոլորը', ru: 'Все', en: 'All' },
  { id: 'europe', hy: 'Եվրոպա', ru: 'Европа', en: 'Europe' },
  { id: 'east-asia', hy: 'Արևելյան Ասիա', ru: 'Восточная Азия', en: 'East Asia' },
  { id: 'middle-east', hy: 'Մերձավոր Արևելք', ru: 'Ближний Восток', en: 'Middle East' },
  { id: 'south-asia', hy: 'Հարավային Ասիա', ru: 'Южная Азия', en: 'South Asia' },
  { id: 'central-asia', hy: 'Կենտրոնական Ասիա', ru: 'Центральная Азия', en: 'Central Asia' },
  { id: 'africa', hy: 'Աֆրիկա', ru: 'Африка', en: 'Africa' },
];

export const SCENE_LABEL: Record<Scene, LocalizedText> = {
  europe: localized('Եվրոպա', 'Европа', 'Europe'),
  'east-asia': localized('Արևելյան Ասիա', 'Восточная Азия', 'East Asia'),
  'middle-east': localized('Մերձավոր Արևելք', 'Ближний Восток', 'Middle East'),
  'south-asia': localized('Հարավային Ասիա', 'Южная Азия', 'South Asia'),
  'central-asia': localized('Կենտրոնական Ասիա', 'Центральная Азия', 'Central Asia'),
  africa: localized('Աֆրիկա', 'Африка', 'Africa'),
};

export function flagUrl(entry: Pick<LanguageEntry, 'flag'>): string {
  return `/flags/${entry.flag}.svg`;
}

export function getLanguageEntry(id: string): LanguageEntry | undefined {
  return LANGUAGE_CATALOG.find((entry) => entry.id === id);
}

/** Locale used by SpeechSynthesis for a course. */
export function speechLocale(id: string): string {
  const locales: Record<string, string> = {
    en: 'en-GB', hy: 'hy-AM', ru: 'ru-RU', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT',
    pt: 'pt-PT', ja: 'ja-JP', zh: 'zh-CN', ko: 'ko-KR', tr: 'tr-TR', ar: 'ar-SA', hi: 'hi-IN',
    fa: 'fa-IR', el: 'el-GR', nl: 'nl-NL', sv: 'sv-SE', no: 'nb-NO', da: 'da-DK', fi: 'fi-FI',
    pl: 'pl-PL', cs: 'cs-CZ', uk: 'uk-UA', ro: 'ro-RO', hu: 'hu-HU', sr: 'sr-RS', hr: 'hr-HR',
    bg: 'bg-BG', sk: 'sk-SK', lt: 'lt-LT', et: 'et-EE', is: 'is-IS', sq: 'sq-AL', mk: 'mk-MK',
    be: 'be-BY', ka: 'ka-GE', he: 'he-IL', az: 'az-AZ', bn: 'bn-BD', ur: 'ur-PK', ta: 'ta-IN',
    ne: 'ne-NP', id: 'id-ID', vi: 'vi-VN', th: 'th-TH', ms: 'ms-MY', kk: 'kk-KZ', mn: 'mn-MN',
    sw: 'sw-KE', am: 'am-ET', ha: 'ha-NG', af: 'af-ZA',
  };
  return locales[id] ?? id;
}

const displayNamesCache = new Map<string, Intl.DisplayNames | null>();

export function languageName(id: string, language: Language): string {
  try {
    if (!displayNamesCache.has(language)) {
      displayNamesCache.set(
        language,
        typeof Intl !== 'undefined' && 'DisplayNames' in Intl
          ? new Intl.DisplayNames([language], { type: 'language' })
          : null
      );
    }
    const names = displayNamesCache.get(language);
    const value = names?.of(id);
    if (value && value.toLowerCase() !== id.toLowerCase()) return value;
  } catch {
    // Fall through to the endonym, which is always available on the catalog entry.
  }
  return getLanguageEntry(id)?.native ?? id.toUpperCase();
}

/** Armenian/Russian/English name of the interface language itself. */
export function languageLabel(code: Language): string {
  return ({ hy: 'Հայերեն', ru: 'Русский', en: 'English' } as const)[code];
}
