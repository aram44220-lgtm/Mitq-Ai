import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Brain,
  CalendarClock,
  Check,
  Copy,
  Languages,
  Loader2,
  MessageCircle,
  Search,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import {
  flagUrl,
  languageLabel,
  speechLocale,
  type LanguageEntry,
} from '../../data/languages/catalog';
import type { Unit, Word } from '../../data/languages/course';
import {
  askLanguageTutor,
  LanguageApiError,
  lookupEnglishWord,
  speakText,
  translateText,
  type TranslationResult,
  type WordLookup,
} from '../../services/languageApi';
import type { LanguageProgress } from '../../services/languageProgress';
import type { Language } from '../../types/app';

const panelClass =
  'rounded-[26px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/80 p-5 sm:p-6 mitq-card';

/* -------------------------------------------------------------------------- */
/*                               Grammar panel                                */
/* -------------------------------------------------------------------------- */

export function GrammarPanel({
  entry,
  units,
  language,
}: {
  entry: LanguageEntry;
  units: Unit[];
  language: Language;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const deck = units.filter((unit) => unit.grammar);
  return (
    <div className="space-y-4">
      {deck.length === 0 && (
        <div className={`${panelClass} text-center py-8`}>
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#F0EDFF] dark:bg-[#2E2855] text-[#6556D9] dark:text-[#C9C2FF] flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#20243A] dark:text-white">
            {tr('Այս մակարդակում քերականական առանձին դասեր դեռ չկան', 'На этом уровне отдельных грамматических уроков пока нет', 'This level focuses on vocabulary before formal grammar')}
          </h3>
          <p className="mt-2 text-sm text-[#6F758A] dark:text-slate-400 max-w-lg mx-auto">
            {tr(
              'Սկզբնական դասընթացը նվիրված է առաջին 12 բառերին և արտասանությանը։ Ամբողջական A1 ուղին՝ 6 քերականական թեմաներով, հասանելի է անգլերեն, հայերեն, ռուսերեն, ֆրանսերեն, գերմաներեն, իսպաներեն, իտալերեն և պորտուգալերեն լեզուներով։',
              'Стартовый курс посвящён первым 12 словам и произношению. Полный путь A1 с шестью грамматическими темами доступен для английского, армянского, русского, французского, немецкого, испанского, итальянского и португальского.',
              'The starter course builds your first 12 words and pronunciation. The full A1 path with six grammar topics is available in English, Armenian, Russian, French, German, Spanish, Italian and Portuguese.'
            )}
          </p>
        </div>
      )}
      {deck.map((unit, index) => (
        <article key={unit.id} className={`${panelClass} relative overflow-hidden`}>
          <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#7566E8]/8 dark:bg-[#7566E8]/15" />
          <div className="relative flex items-start gap-4">
            <span className="shrink-0 w-10 h-10 rounded-2xl bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] text-sm font-extrabold flex items-center justify-center">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B91A5] dark:text-slate-500">
                {tr('Քերականություն', 'Грамматика', 'Grammar')} · {unit.title[language]}
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-[#2E3348] dark:text-slate-200">
                {unit.grammar?.[language]}
              </p>
              {unit.example && (
                <div className="mt-4 rounded-2xl bg-[#F7F8FC] dark:bg-[#20243A] p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-[#20243A] dark:text-white" dir="auto">{unit.example}</p>
                    {unit.exampleMeaning && (
                      <p className="mt-0.5 text-sm text-[#6F758A] dark:text-slate-400">{unit.exampleMeaning[language]}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(unit.example ?? '', speechLocale(entry.id))}
                    aria-label={tr('Լսել օրինակը', 'Прослушать пример', 'Listen to example')}
                    className="shrink-0 w-10 h-10 rounded-xl bg-white dark:bg-[#2A3152] border border-[#E7E9F2] dark:border-slate-600 text-[#5C4ED1] dark:text-[#C9C2FF] flex items-center justify-center hover:bg-[#F0EDFF] dark:hover:bg-[#343C63] transition cursor-pointer"
                  >
                    <Volume2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Dictionary panel                              */
/* -------------------------------------------------------------------------- */

function errorMessage(error: unknown, tr: (hy: string, ru: string, en: string) => string): string {
  if (error instanceof LanguageApiError) {
    if (error.code === 'not_found') return tr('Բառը չգտնվեց բառարանում։', 'Слово не найдено в словаре.', 'No entry was found in the dictionary.');
    if (error.code === 'rate_limited') return tr('Շատ հարցումներ էին։ Փորձիր մի փոքր ուշ։', 'Слишком много запросов. Попробуй чуть позже.', 'Too many requests. Please try again in a moment.');
    if (error.code === 'no_translation') return tr('Այս բառի կամ արտահայտության թարգմանությունը չգտնվեց։ Փորձիր այլ բառ կամ ավելի կարճ արտահայտություն։', 'Не удалось подобрать перевод. Попробуй другое слово или фразу покороче.', 'No translation was found. Try another word or a shorter phrase.');
    if (error.code === 'invalid') return tr('Մուտքագրիր բառ կամ կարճ արտահայտություն։', 'Введи слово или короткую фразу.', 'Enter a word or a short phrase.');
  }
  return tr('Առցանց բառարանը հիմա անհասանելի է։ Փորձիր կրկին։', 'Онлайн-словарь сейчас недоступен. Попробуй ещё раз.', 'The online dictionary is unavailable right now. Please try again.');
}

export function DictionaryPanel({
  entry,
  units,
  language,
}: {
  entry: LanguageEntry;
  units: Unit[];
  language: Language;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const allWords = useMemo(() => units.flatMap((unit) => unit.words), [units]);
  const [filter, setFilter] = useState('');
  const [lookupText, setLookupText] = useState('');
  const [direction, setDirection] = useState<'toBase' | 'toTarget'>('toBase');
  const [loading, setLoading] = useState(false);
  const [translation, setTranslation] = useState<TranslationResult | null>(null);
  const [definition, setDefinition] = useState<WordLookup | null>(null);
  const [lookupWord, setLookupWord] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const source = direction === 'toBase' ? entry.id : language;
  const target = direction === 'toBase' ? language : entry.id;
  const targetLocale = target === 'hy' ? 'hy-AM' : target === 'ru' ? 'ru-RU' : target === 'en' ? 'en-US' : speechLocale(target);

  const filtered = useMemo(() => {
    const q = filter.trim().toLocaleLowerCase();
    if (!q) return allWords;
    return allWords.filter((word) =>
      `${word.text} ${word.meaning[language]}`.toLocaleLowerCase().includes(q)
    );
  }, [allWords, filter, language]);

  function findLocalTranslation(query: string, from: string): TranslationResult | null {
    const normalized = query.toLocaleLowerCase().trim();
    const match = allWords.find((word) =>
      from === entry.id
        ? word.text.toLocaleLowerCase() === normalized
        : word.meaning[language].toLocaleLowerCase() === normalized
    );
    if (!match) return null;
    const translated = from === entry.id ? match.meaning[language] : match.text;
    if (!translated.trim()) return null;
    return { translation: translated, match: 1, source: 'course' };
  }

  async function runLookup(raw?: string) {
    const query = (raw ?? lookupText).trim();
    if (!query || loading) return;
    setLoading(true);
    setError('');
    setTranslation(null);
    setDefinition(null);
    setCopied(false);
    setLookupWord(query);
    try {
      const result = await translateText(query, source, target);
      setTranslation(result);
    } catch (err) {
      const local = findLocalTranslation(query, source);
      if (local) setTranslation(local);
      else setError(errorMessage(err, tr));
    }
    const isEnglishWord = /^[a-z][a-z'-]{0,39}$/i.test(query);
    if (isEnglishWord && (entry.id === 'en' || language === 'en')) {
      try {
        const dict = await lookupEnglishWord(query);
        setDefinition(dict);
      } catch {
        // Definitions are an enhancement; a missing entry should not hide the translation.
      }
    }
    setLoading(false);
  }

  function useQuickWord(word: Word) {
    setDirection('toBase');
    setLookupText(word.text);
    void runLookupWith(word.text, entry.id, language);
  }

  async function runLookupWith(query: string, from: string, to: string) {
    setLoading(true);
    setError('');
    setTranslation(null);
    setDefinition(null);
    setCopied(false);
    setLookupWord(query);
    try {
      setTranslation(await translateText(query, from, to));
    } catch (err) {
      const local = findLocalTranslation(query, from);
      if (local) setTranslation(local);
      else setError(errorMessage(err, tr));
    }
    setLoading(false);
  }

  async function copyTranslation() {
    if (!translation) return;
    try {
      await navigator.clipboard.writeText(translation.translation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked; the text stays selectable.
    }
  }

  function playAudio() {
    if (!definition?.audio) return;
    const src = definition.audio.startsWith('//') ? `https:${definition.audio}` : definition.audio;
    const audio = new Audio(src);
    audio.play().catch(() => speakText(definition.word || lookupWord, 'en-US'));
  }

  const quickWords = allWords.slice(0, 4);

  return (
    <div className="space-y-5">
      {/* Live word explorer */}
      <section className={`${panelClass} relative overflow-hidden`}>
        <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#5B9BEE]/10 dark:bg-[#5B9BEE]/15" />
        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EAF3FF] dark:bg-[#1C2C47] text-[#2F7ADB] dark:text-[#8FC0FF] flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
                {tr('Ուղիղ թարգմանիչ և բառարան', 'Живой переводчик и словарь', 'Live translator & dictionary')}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#6F758A] dark:text-slate-400 mt-0.5">
                {tr('Ցանկացած բառ կամ արտահայտություն՝ բառարանից այն կողմ։', 'Любое слово или фраза — не только из урока.', 'Any word or phrase — beyond the lesson list.')}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] dark:bg-[#123326] text-[#15803D] dark:text-[#86EFAC] px-2.5 py-1 text-[10px] font-bold">
            <Sparkles className="w-3 h-3" /> {tr('Անվճար API', 'Бесплатный API', 'Free API')}
          </span>
        </div>

        <div className="relative mt-5 flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#F5F6FB] dark:bg-[#20243A] p-1">
            <button
              type="button"
              onClick={() => setDirection('toBase')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                direction === 'toBase' ? 'bg-white dark:bg-[#2D3452] text-[#4E40C4] dark:text-white shadow-sm' : 'text-[#6F758A] dark:text-slate-400'
              }`}
            >
              <img src={flagUrl(entry)} alt="" className="w-4 h-3 rounded-[2px] object-cover" />
              {entry.native} <ArrowRight className="w-3 h-3" /> {languageLabel(language)}
            </button>
            <button
              type="button"
              onClick={() => setDirection('toTarget')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                direction === 'toTarget' ? 'bg-white dark:bg-[#2D3452] text-[#4E40C4] dark:text-white shadow-sm' : 'text-[#6F758A] dark:text-slate-400'
              }`}
            >
              {languageLabel(language)} <ArrowRight className="w-3 h-3" /> {entry.native}
            </button>
          </div>
          <span className="text-[11px] font-medium text-[#8B91A5] dark:text-slate-500">
            {tr('DeepL և MyMemory', 'DeepL и MyMemory', 'Powered by DeepL & MyMemory')}
          </span>
        </div>

        <div className="relative mt-3 flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 flex items-center gap-2.5 rounded-2xl border border-[#E7E9F2] dark:border-slate-700 bg-[#FAFAFD] dark:bg-[#1B2036] px-4 py-3 focus-within:border-[#7566E8] focus-within:ring-4 focus-within:ring-[#7566E8]/10 transition">
            <Search className="w-4.5 h-4.5 text-[#8B91A5] shrink-0" />
            <input
              value={lookupText}
              onChange={(event) => setLookupText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') void runLookup();
              }}
              maxLength={200}
              dir="auto"
              placeholder={
                direction === 'toBase'
                  ? tr(`Գրիր բառ ${entry.native} լեզվով…`, `Введи слово на языке «${entry.native}»…`, `Type a word in ${entry.native}…`)
                  : tr('Գրիր բառ կամ արտահայտություն…', 'Введи слово или фразу…', 'Type a word or phrase…')
              }
              className="bg-transparent outline-none text-sm w-full text-[#20243A] dark:text-white placeholder:text-[#9BA0B2] dark:placeholder:text-slate-500"
            />
          </div>
          <button
            type="button"
            onClick={() => void runLookup()}
            disabled={!lookupText.trim() || loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] disabled:opacity-50 px-5 py-3 text-sm font-bold text-white transition cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {tr('Թարգմանել', 'Перевести', 'Translate')}
          </button>
        </div>

        {quickWords.length > 0 && (
          <div className="relative mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-[#8B91A5] dark:text-slate-500">{tr('Արագ փորձարկում', 'Быстрый старт', 'Try a word')}:</span>
            {quickWords.map((word) => (
              <button
                key={word.id}
                type="button"
                onClick={() => useQuickWord(word)}
                disabled={loading}
                className="rounded-full bg-[#F3F4F9] dark:bg-[#242A44] hover:bg-[#E9E6FF] dark:hover:bg-[#303762] px-3 py-1 text-xs font-semibold text-[#4B5165] dark:text-slate-300 transition cursor-pointer disabled:opacity-50"
                dir="auto"
              >
                {word.text}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="relative mt-4 rounded-2xl border border-[#FECDD3] dark:border-[#7F1D1D] bg-[#FFF1F2] dark:bg-[#34131F] p-3.5 flex items-start gap-2.5 text-sm text-[#BE123C] dark:text-[#FDA4AF]">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {(translation || definition) && (
          <div className="relative mt-4 grid lg:grid-cols-2 gap-3.5 animate-fade-up">
            {translation && (
              <div className="rounded-[22px] bg-gradient-to-br from-[#F0EDFF] to-[#EAF3FF] dark:from-[#2A2452] dark:to-[#1B2A47] border border-[#DCD7FB] dark:border-[#3A3F6A] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6556D9] dark:text-[#C9C2FF]">
                    {lookupWord}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakText(translation.translation, targetLocale)}
                      aria-label={tr('Լսել թարգմանությունը', 'Прослушать перевод', 'Listen to translation')}
                      className="w-8 h-8 rounded-xl bg-white/70 dark:bg-white/10 text-[#5C4ED1] dark:text-[#D7D0FF] flex items-center justify-center hover:bg-white dark:hover:bg-white/20 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyTranslation()}
                      aria-label={tr('Պատճենել', 'Скопировать', 'Copy')}
                      className="w-8 h-8 rounded-xl bg-white/70 dark:bg-white/10 text-[#5C4ED1] dark:text-[#D7D0FF] flex items-center justify-center hover:bg-white dark:hover:bg-white/20 cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#16A34A]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-[#20243A] dark:text-white" dir="auto">
                  {translation.translation}
                </p>
                <p className="mt-2 text-[11px] font-medium text-[#6F758A] dark:text-slate-400">
                  {translation.source === 'course'
                    ? tr('Թարգմանեց դասընթացի բառարանը', 'Перевод из словаря курса', 'From the course dictionary')
                    : translation.source === 'deepl'
                      ? tr('Թարգմանեց DeepL-ը', 'Перевод: DeepL', 'Translated by DeepL')
                      : tr('Թարգմանեց MyMemory-ն', 'Перевод: MyMemory', 'Translated by MyMemory')}
                  {translation.source === 'mymemory' && translation.match > 0
                    ? ` · ${tr('համընկնում', 'совпадение', 'match')} ${Math.round(translation.match * 100)}%`
                    : ''}
                  {' · '}
                  {translation.source === 'course'
                    ? tr('ստուգված թարգմանություն դասընթացից', 'проверенный перевод из курса', 'verified course translation')
                    : tr('կարճ արտահայտությունների համար ստուգիր համատեքստը', 'для коротких фраз проверяй контекст', 'check context for idiomatic phrases')}
                </p>
              </div>
            )}

            {definition && (
              <div className="rounded-[22px] bg-[#F7F8FC] dark:bg-[#20243A] border border-[#ECEEF4] dark:border-slate-700 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#2F7ADB] dark:text-[#8FC0FF]">
                      {tr('Անգլերեն բառարան', 'Английский словарь', 'English dictionary')}
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#20243A] dark:text-white">
                      {definition.word || lookupWord}
                      {definition.phonetic && (
                        <span className="ml-2 text-sm font-medium text-[#6F758A] dark:text-slate-400">{definition.phonetic}</span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={definition.audio ? playAudio : () => speakText(definition.word || lookupWord, 'en-US')}
                    aria-label={tr('Լսել արտասանությունը', 'Прослушать произношение', 'Listen to pronunciation')}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-[#2A3152] border border-[#E7E9F2] dark:border-slate-600 text-[#2F7ADB] dark:text-[#8FC0FF] flex items-center justify-center hover:bg-[#EAF3FF] dark:hover:bg-[#323B61] cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3 space-y-2.5 max-h-52 overflow-y-auto pr-1">
                  {definition.meanings.slice(0, 3).map((meaning) => (
                    <div key={meaning.partOfSpeech}>
                      <p className="text-xs font-bold italic text-[#6556D9] dark:text-[#C9C2FF]">{meaning.partOfSpeech}</p>
                      <ol className="mt-1 space-y-1.5">
                        {meaning.definitions.slice(0, 2).map((item, index) => (
                          <li key={index} className="text-[13px] leading-relaxed text-[#3D4358] dark:text-slate-300">
                            {item.definition}
                            {item.example && (
                              <span className="block text-xs italic text-[#777D91] dark:text-slate-400 mt-0.5">“{item.example}”</span>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[10px] font-medium text-[#8B91A5] dark:text-slate-500">
                  {tr('Աղբյուրը՝ Free Dictionary API', 'Источник: Free Dictionary API', 'Source: Free Dictionary API')}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Offline course dictionary */}
      <section className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#7566E8]" />
            <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
              {tr('Դասընթացի բառարան', 'Словарь курса', 'Course dictionary')}
            </h2>
            <span className="rounded-full bg-[#F3F4F9] dark:bg-[#242A44] text-[#6F758A] dark:text-slate-400 text-[11px] font-bold px-2 py-0.5 tabular-nums">
              {allWords.length}
            </span>
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-[#E7E9F2] dark:border-slate-700 bg-[#FAFAFD] dark:bg-[#1B2036] px-3 py-2 sm:w-56 focus-within:border-[#7566E8] transition">
            <Search className="w-4 h-4 text-[#8B91A5]" />
            <input
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder={tr('Փնտրել բառը…', 'Найти слово…', 'Find a word…')}
              className="bg-transparent outline-none text-sm w-full text-[#20243A] dark:text-white placeholder:text-[#9BA0B2] dark:placeholder:text-slate-500"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-5 text-sm text-[#6F758A] dark:text-slate-400">
            {tr('Բառը չգտնվեց դասընթացի ցանկում։ Փորձիր վերևի առցանց թարգմանիչը։', 'Слово не найдено в списке курса. Попробуй живой переводчик выше.', 'Not in the course list. Try the live translator above.')}
          </p>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 gap-x-6">
            {filtered.map((word) => (
              <div
                key={word.id}
                className="flex items-center justify-between gap-3 py-3 border-b border-[#F0F1F6] dark:border-slate-800"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[15px] text-[#20243A] dark:text-white" dir="auto">{word.text}</p>
                  <p className="text-sm text-[#6F758A] dark:text-slate-400">{word.meaning[language]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(word.text, speechLocale(entry.id))}
                  aria-label={`${tr('Լսել', 'Прослушать', 'Listen')}: ${word.text}`}
                  className="shrink-0 w-9 h-9 rounded-xl bg-[#F5F6FB] dark:bg-[#242A44] text-[#5C4ED1] dark:text-[#C9C2FF] flex items-center justify-center hover:bg-[#EAE6FF] dark:hover:bg-[#303762] transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Review panel                                */
/* -------------------------------------------------------------------------- */

const MODE_META: Record<'explain' | 'roleplay' | 'quiz' | 'feedback', { hy: string; ru: string; en: string }> = {
  explain: { hy: 'Բացատրիր', ru: 'Объясни', en: 'Explain' },
  roleplay: { hy: 'Դերախաղ', ru: 'Диалог', en: 'Roleplay' },
  quiz: { hy: 'Հարցրու ինձ', ru: 'Проверь меня', en: 'Quiz me' },
  feedback: { hy: 'Ստուգիր նախադասությունը', ru: 'Проверь фразу', en: 'Check my sentence' },
};

function buildForecast(cards: LanguageProgress['cards'], now: Date): { label: string; count: number }[] {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const counts = Array.from({ length: 7 }, () => 0);
  for (const card of Object.values(cards)) {
    const due = new Date(card.due);
    const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate()).getTime();
    const diff = Math.round((dueDay - start) / 86_400_000);
    if (diff >= 0 && diff < 7) counts[diff] += 1;
  }
  const locale = 'en-GB';
  return counts.map((count, index) => {
    const day = new Date(start + index * 86_400_000);
    return {
      count,
      label: index === 0 ? '•' : new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(day).slice(0, 2),
    };
  });
}

export function ReviewPanel({
  entry,
  units,
  language,
  progress,
  dueCount,
  onStartReview,
}: {
  entry: LanguageEntry;
  units: Unit[];
  language: Language;
  progress: LanguageProgress;
  dueCount: number;
  onStartReview: () => void;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const allWords = useMemo(() => units.flatMap((unit) => unit.words), [units]);
  const accuracy = progress.totalAnswers > 0 ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100) : 0;
  const cards = Object.keys(progress.cards).length;
  const forecast = useMemo(() => buildForecast(progress.cards, new Date()), [progress.cards]);
  const maxForecast = Math.max(1, ...forecast.map((item) => item.count));

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: tr('Կրկնել այսօր', 'Повторить сегодня', 'Due today'), value: dueCount, tone: 'text-[#E11D48] dark:text-[#FDA4AF]' },
          { label: tr('Բառեր հիշողությունում', 'Слов в памяти', 'Words in memory'), value: cards, tone: 'text-[#5C4ED1] dark:text-[#C9C2FF]' },
          { label: tr('Ճշտություն', 'Точность', 'Accuracy'), value: `${accuracy}%`, tone: 'text-[#15803D] dark:text-[#86EFAC]' },
          { label: tr('Լավագույն շարք', 'Лучшая серия', 'Best streak'), value: progress.bestStreak, tone: 'text-[#D97706] dark:text-[#FCD34D]' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-[22px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/70 p-4 mitq-card">
            <p className={`text-2xl font-bold tabular-nums ${stat.tone}`}>{stat.value}</p>
            <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#777D91] dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid lg:grid-cols-[1.05fr_0.95fr] gap-5">
        <div className="relative overflow-hidden rounded-[26px] hero-ai-gradient text-white p-6 sm:p-7 shadow-[0_20px_45px_-22px_rgba(84,68,208,0.75)]">
          <div className="absolute -right-10 -top-12 w-44 h-44 rounded-full bg-white/10" />
          <div className="absolute right-5 bottom-4 opacity-20">
            <Brain className="w-32 h-32" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold ring-1 ring-white/20">
              <Brain className="w-3.5 h-3.5" /> FSRS-5 · 90% {tr('մոռացման շեմ', 'удержания', 'retention')}
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">
              {dueCount > 0
                ? tr(`${dueCount} բառ պատրաստ է կրկնության`, `${dueCount} слов(а) готовы к повторению`, `${dueCount} word${dueCount === 1 ? '' : 's'} ready to review`)
                : tr('Հիշողությունը թարմ է', 'Память свежа', 'Your memory is fresh')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 max-w-md">
              {dueCount > 0
                ? tr('Ալգորիթմը ընտրել է բառերը՝ ըստ քո պատասխանների և յուրաքանչյուրի մոռանալու հավանականության։', 'Алгоритм подобрал слова по твоим ответам и вероятности забывания каждого из них.', 'The scheduler picked words from your answers and each card’s predicted forgetting probability.')
                : tr('Նոր բառեր սովորելուց հետո FSRS-5-ը կկանչի դրանք հենց այն պահին, երբ սկսում ես մոռանալ։', 'После изучения новых слов FSRS-5 вернёт их именно тогда, когда ты начинаешь забывать.', 'As you learn new words, FSRS-5 will bring them back right before you would forget them.')}
            </p>
            <button
              type="button"
              onClick={onStartReview}
              disabled={dueCount === 0}
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white text-[#4E40C4] hover:bg-[#F4F1FF] disabled:opacity-55 disabled:cursor-not-allowed px-5 py-3 text-sm font-extrabold shadow-lg transition cursor-pointer"
            >
              <CalendarClock className="w-4 h-4" /> {tr('Սկսել խելացի կրկնությունը', 'Начать умное повторение', 'Start smart review')}
            </button>
          </div>
        </div>

        <div className={`${panelClass} flex flex-col`}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold text-[#20243A] dark:text-white">{tr('Առաջիկա 7 օրվա պլանը', 'План на 7 дней', 'Next 7 days')}</h2>
            <span className="text-[11px] font-semibold text-[#8B91A5] dark:text-slate-500">{tr('կրկնություններ', 'повторений', 'reviews')}</span>
          </div>
          <div className="mt-5 flex-1 flex items-end justify-between gap-2 min-h-[140px]">
            {forecast.map((day, index) => {
              const height = day.count === 0 ? 8 : Math.max(14, Math.round((day.count / maxForecast) * 100));
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-bold text-[#5A6075] dark:text-slate-300 tabular-nums">{day.count || ''}</span>
                  <div className="w-full max-w-8 rounded-t-xl bg-[#F0EDFF] dark:bg-[#252B47] h-28 flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-xl transition-all ${index === 0 ? 'bg-[#7566E8]' : 'bg-[#B9AEF8] dark:bg-[#5B4FC4]'}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-bold uppercase ${index === 0 ? 'text-[#5C4ED1] dark:text-[#C9C2FF]' : 'text-[#8B91A5] dark:text-slate-500'}`}>{day.label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-[#8B91A5] dark:text-slate-500">
            {tr('Յուրաքանչյուր ճիշտ պատասխան երկարացնում է հաջորդ կրկնության միջակայքը։ Սխալի դեպքում բառը վերադառնում է շուտ։', 'Каждый верный ответ увеличивает интервал до следующего повторения. При ошибке слово возвращается раньше.', 'Each correct answer stretches the next interval. A slip brings the word back sooner.')}
          </p>
        </div>
      </section>

      <TutorCard entry={entry} allWords={allWords} language={language} />
    </div>
  );
}

function TutorCard({
  entry,
  allWords,
  language,
}: {
  entry: LanguageEntry;
  allWords: Word[];
  language: Language;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const [mode, setMode] = useState<'explain' | 'roleplay' | 'quiz' | 'feedback'>('explain');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [conversation, setConversation] = useState<{ role: 'user' | 'coach'; text: string }[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const starters: Record<typeof mode, string> = {
    explain: tr(
      'Բացատրիր իմ վերջին սովորած բառերի քերականական տարբերությունը պարզ օրինակներով։',
      'Объясни разницу между последними выученными словами на простых примерах.',
      'Explain the difference between my recent words with simple examples.'
    ),
    roleplay: tr(
      'Եկեք խաղանք սրճարանում պատվեր կատարելու տեսարան։ Դու սկսիր։',
      'Давай разыграем сцену заказа в кафе. Начни первым.',
      'Let’s role-play ordering at a café. You start the conversation.'
    ),
    quiz: tr(
      'Տուր ինձ 3 կարճ հարց իմ սովորած բառերից և սպասիր պատասխաններիս։',
      'Задай мне 3 коротких вопроса по выученным словам и дождись ответов.',
      'Give me 3 short questions using my recent words and wait for my answers.'
    ),
    feedback: tr(
      'Ստուգիր այս նախադասությունը և բացատրիր սխալները․ ',
      'Проверь это предложение и объясни ошибки: ',
      'Check this sentence and explain any mistakes: '
    ),
  };

  async function send(messageOverride?: string) {
    const message = (messageOverride ?? input).trim();
    if (!message || loading) return;
    setInput('');
    setError('');
    setSuggestions([]);
    setConversation((items) => [...items, { role: 'user', text: message }]);
    setLoading(true);
    try {
      const result = await askLanguageTutor({
        learningLanguage: entry.id,
        learningName: entry.native,
        uiLanguage: language,
        mode,
        message,
        word: allWords[0]?.text,
        recentWords: allWords.slice(0, 10).map((word) => word.text),
      });
      setConversation((items) => [...items, { role: 'coach', text: result.content }]);
      setSuggestions(result.suggestedFollowUps.slice(0, 3));
    } catch (err) {
      const code = err instanceof LanguageApiError ? err.code : 'unavailable';
      setError(
        code === 'session_required'
          ? tr('AI ուղեկցի հետ խոսելու համար մուտք գործիր հաշիվ։', 'Чтобы поговорить с AI-проводником, войди в аккаунт.', 'Sign in to chat with the AI coach.')
          : code === 'rate_limited'
            ? tr('Հարցումները շատ էին։ Հանգստացիր մի քանի վայրկյան։', 'Слишком много запросов. Переведи дух на несколько секунд.', 'Too many requests. Take a breath for a few seconds.')
            : tr('AI ուղեկիցը հիմա անհասանելի է։ Սերվերի AI բանալին դեռ չի ավելացվել կամ ցանցը ընդհատվել է։', 'AI-проводник сейчас недоступен: на сервере ещё не добавлен AI-ключ или пропала сеть.', 'The AI coach is unavailable: the server’s AI provider key may not be configured yet, or the network dropped.')
      );
    }
    setLoading(false);
  }

  return (
    <section className={`${panelClass} overflow-hidden`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={APP_ASSETS.robotMascot} alt="Mitq" className="w-14 h-14 rounded-[20px] object-cover shadow-md ring-2 ring-white dark:ring-[#1B2036]" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#20243A] dark:text-white">{tr('Mitq AI ուղեկից', 'AI-проводник Mitq', 'Mitq AI Coach')}</h2>
              <span className="rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-2 py-0.5 text-[10px] font-bold">AI</span>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-[#6F758A] dark:text-slate-400">
              {tr(`Հարցրու ցանկացած բան ${entry.native} լեզվի մասին և պատասխանը ստացիր ${languageLabel(language)} քեզ հարմար լեզվով։`, `Спроси что угодно о языке «${entry.native}» и получи ответ на удобном тебе языке.`, `Ask anything about ${entry.native} and get a friendly answer in your interface language.`)}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(MODE_META) as (keyof typeof MODE_META)[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setMode(key);
                setError('');
              }}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                mode === key
                  ? 'bg-[#7566E8] text-white'
                  : 'bg-[#F3F4F9] dark:bg-[#242A44] text-[#5A6075] dark:text-slate-300 hover:bg-[#EAE7FF] dark:hover:bg-[#303762]'
              }`}
            >
              {MODE_META[key][language]}
            </button>
          ))}
        </div>
      </div>

      {conversation.length > 0 && (
        <div className="mt-5 space-y-3 max-h-[360px] overflow-y-auto pr-1">
          {conversation.map((item, index) => (
            <div key={index} className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] rounded-[20px] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  item.role === 'user'
                    ? 'bg-[#7566E8] text-white rounded-br-md'
                    : 'bg-[#F5F6FB] dark:bg-[#20243A] text-[#2E3348] dark:text-slate-200 rounded-bl-md border border-[#ECEEF4] dark:border-slate-700'
                }`}
              >
                {item.role === 'coach' && (
                  <span className="flex items-center gap-1.5 mb-1 text-[10px] font-bold uppercase tracking-wider text-[#6556D9] dark:text-[#C9C2FF]">
                    <MessageCircle className="w-3 h-3" /> Mitq
                  </span>
                )}
                {item.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-[20px] rounded-bl-md bg-[#F5F6FB] dark:bg-[#20243A] border border-[#ECEEF4] dark:border-slate-700 px-4 py-3 flex items-center gap-1.5">
                <span className="typing-dot-1 w-2 h-2 rounded-full bg-[#7566E8]" />
                <span className="typing-dot-2 w-2 h-2 rounded-full bg-[#7566E8]" />
                <span className="typing-dot-3 w-2 h-2 rounded-full bg-[#7566E8]" />
              </div>
            </div>
          )}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => void send(suggestion)}
              className="rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-3 py-1.5 text-xs font-semibold hover:bg-[#E5E0FF] dark:hover:bg-[#383064] transition cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-2xl border border-[#FDE68A] dark:border-[#854D0E] bg-[#FFFBEB] dark:bg-[#302713] p-3.5 flex items-start gap-2.5 text-sm text-[#92400E] dark:text-[#FCD34D]">
          <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {(Object.keys(MODE_META) as (keyof typeof MODE_META)[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setInput(starters[key])}
            className="rounded-xl bg-[#F7F8FC] dark:bg-[#20243A] border border-[#ECEEF4] dark:border-slate-700 px-3 py-2 text-left text-xs font-medium text-[#5A6075] dark:text-slate-300 hover:border-[#C9C1FA] dark:hover:border-[#5A4F9E] transition cursor-pointer"
          >
            {tr('Օրինակ՝', 'Пример:', 'Try:')} {MODE_META[key][language].toLowerCase()}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-end gap-2">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              void send();
            }
          }}
          rows={2}
          maxLength={1200}
          placeholder={tr('Գրիր հարց կամ նախադասություն…', 'Напиши вопрос или предложение…', 'Write a question or a sentence…')}
          className="flex-1 resize-none rounded-2xl border border-[#E7E9F2] dark:border-slate-700 bg-[#FAFAFD] dark:bg-[#1B2036] px-4 py-3 text-sm text-[#20243A] dark:text-white outline-none focus:border-[#7566E8] focus:ring-4 focus:ring-[#7566E8]/10 placeholder:text-[#9BA0B2] dark:placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={() => void send()}
          disabled={!input.trim() || loading}
          aria-label={tr('Ուղարկել', 'Отправить', 'Send')}
          className="w-12 h-12 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] disabled:opacity-45 text-white flex items-center justify-center transition cursor-pointer shrink-0"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>
    </section>
  );
}
