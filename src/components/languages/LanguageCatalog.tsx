import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Fuse from 'fuse.js';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  Globe2,
  Heart,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import {
  LANGUAGE_CATALOG,
  REGIONS,
  SCENE_LABEL,
  flagUrl,
  languageName,
  type LanguageEntry,
  type RegionId,
} from '../../data/languages/catalog';
import { getCourseMeta, getUnits } from '../../data/languages/course';
import { getAuthIdToken } from '../../services/auth';
import {
  loadAllLanguageProgress,
  pickNewerProgress,
  readLanguageCache,
  writeLanguageCache,
  type LanguageProgress,
} from '../../services/languageProgress';
import type { AppScreen, Language } from '../../types/app';
import { LanguageArtwork } from './LanguageArtwork';

interface LanguageCatalogProps {
  language: Language;
  onNavigate: (screen: AppScreen) => void;
}

type IndexedLanguage = LanguageEntry & { displayName: string; variant: number };

export function hasLanguageActivity(progress: LanguageProgress | undefined): boolean {
  return Boolean(progress && (progress.sessions > 0 || progress.xp > 0 || progress.completedUnits.length > 0));
}

export function LanguageCatalog({ language, onNavigate }: LanguageCatalogProps) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<'all' | RegionId>('all');
  const [view, setView] = useState<'explore' | 'mine'>('explore');
  const [showAll, setShowAll] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, LanguageProgress>>({});

  const refreshProgress = () => {
    const next: Record<string, LanguageProgress> = {};
    for (const entry of LANGUAGE_CATALOG) next[entry.id] = readLanguageCache(entry.id);
    setProgressMap(next);
  };

  useEffect(() => {
    refreshProgress();
    if (!getAuthIdToken()) return;
    let live = true;
    loadAllLanguageProgress()
      .then((remote) => {
        if (!live) return;
        const merged: Record<string, LanguageProgress> = {};
        for (const entry of LANGUAGE_CATALOG) {
          const local = readLanguageCache(entry.id);
          const chosen = pickNewerProgress(local, remote[entry.id] ?? null);
          merged[entry.id] = chosen;
          writeLanguageCache(entry.id, chosen);
        }
        setProgressMap(merged);
      })
      .catch((error) => console.warn('[Mitq Languages] Cloud overview unavailable', error));
    return () => {
      live = false;
    };
  }, []);

  const indexed = useMemo<IndexedLanguage[]>(
    () =>
      LANGUAGE_CATALOG.map((entry, index) => ({
        ...entry,
        displayName: languageName(entry.id, language),
        variant: index,
      })),
    [language]
  );

  const fuse = useMemo(
    () =>
      new Fuse(indexed, {
        keys: ['displayName', 'native', 'id'],
        threshold: 0.34,
        ignoreLocation: true,
        minMatchCharLength: 1,
      }),
    [indexed]
  );

  const mine = useMemo(
    () =>
      indexed
        .filter((entry) => hasLanguageActivity(progressMap[entry.id]))
        .sort((a, b) => {
          const aTime = progressMap[a.id]?.lastStudiedAt ?? progressMap[a.id]?.updatedAt ?? '';
          const bTime = progressMap[b.id]?.lastStudiedAt ?? progressMap[b.id]?.updatedAt ?? '';
          return bTime.localeCompare(aTime);
        }),
    [indexed, progressMap]
  );

  const filtered = useMemo(() => {
    const trimmed = query.trim();
    const searched = trimmed ? fuse.search(trimmed).map((result) => result.item) : indexed;
    return searched.filter((entry) => {
      if (region !== 'all' && entry.scene !== region) return false;
      if (view === 'mine' && !hasLanguageActivity(progressMap[entry.id])) return false;
      return true;
    });
  }, [fuse, indexed, progressMap, query, region, view]);

  const overview = useMemo(() => {
    let totalXp = 0;
    let bestStreak = 0;
    let words = 0;
    let started = 0;
    for (const entry of LANGUAGE_CATALOG) {
      const progress = progressMap[entry.id];
      if (!progress) continue;
      if (hasLanguageActivity(progress)) started += 1;
      totalXp += progress.xp;
      bestStreak = Math.max(bestStreak, progress.bestStreak, progress.streak);
      words += Object.keys(progress.cards).length;
    }
    return { totalXp, bestStreak, words, started };
  }, [progressMap]);

  const activeEntry = mine[0];
  const activeProgress = activeEntry ? progressMap[activeEntry.id] : undefined;
  const activeUnits = activeEntry ? getUnits(activeEntry) : [];
  const activeCompleted = activeUnits.filter((unit) => activeProgress?.completedUnits.includes(unit.id)).length;
  const activePercent = activeUnits.length ? Math.round((activeCompleted / activeUnits.length) * 100) : 0;
  const activeNextUnit = activeUnits.find((unit) => !activeProgress?.completedUnits.includes(unit.id)) ?? activeUnits[0];

  const trimmedQuery = query.trim();
  const forceAll = Boolean(trimmedQuery) || region !== 'all' || view === 'mine';
  const visible = showAll || forceAll ? filtered : filtered.slice(0, 12);
  const hiddenCount = Math.max(0, filtered.length - visible.length);
  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of indexed) counts[entry.scene] = (counts[entry.scene] ?? 0) + 1;
    return counts;
  }, [indexed]);

  function resetFilters() {
    setQuery('');
    setRegion('all');
    setView('explore');
    setShowAll(false);
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[30px] sm:rounded-[34px] hero-ai-gradient text-white shadow-[0_24px_60px_-28px_rgba(84,68,208,0.75)]">
        <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-28 -left-16 w-80 h-80 rounded-full bg-[#5B9BEE]/30 blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        />
        <div className="relative grid md:grid-cols-[1.15fr_0.85fr] gap-6 items-center p-6 sm:p-9 lg:p-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide ring-1 ring-white/20">
              <Globe2 className="w-3.5 h-3.5" /> MITQ LANGUAGES
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.08]">
              {tr('Աշխարհը սկսվում է մեկ բառից', 'Мир начинается с одного слова', 'The world starts with one word')}
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-white/85 max-w-lg">
              {tr(
                '53 լեզու, գիտականորեն հիմնված կրկնություն և Mitq ուղեկիցը՝ քո գրպանում։ Սովորիր օրական ընդամենը 5 րոպե։',
                '53 языка, научно обоснованное интервальное повторение и проводник Mitq рядом. Учись всего 5 минут в день.',
                '53 languages, science-backed spaced repetition and Mitq as your guide. Learn in just 5 minutes a day.'
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15">
                <Sparkles className="w-3.5 h-3.5 text-[#FFE08A]" /> FSRS-5 {tr('հիշողության ալգորիթմ', 'алгоритм памяти', 'memory engine')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15">
                <Flame className="w-3.5 h-3.5 text-[#FFB86B]" /> {tr('Խաղային դասեր', 'Игровые уроки', 'Game-based lessons')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8EF0B2]" /> {tr('Առաջընթացը՝ ամպում', 'Прогресс в облаке', 'Cloud-synced progress')}
              </span>
            </div>
          </div>
          <div className="relative hidden md:block h-56 lg:h-64">
            <div className="absolute right-4 top-1 w-[78%] h-44 rounded-[26px] overflow-hidden rotate-[2.5deg] ring-1 ring-white/25 shadow-2xl">
              <LanguageArtwork scene="europe" variant={0} />
            </div>
            <div className="absolute left-6 bottom-0 w-40 h-28 rounded-[22px] overflow-hidden -rotate-[4deg] ring-1 ring-white/25 shadow-xl hidden lg:block">
              <LanguageArtwork scene="east-asia" variant={1} />
            </div>
            <img
              src={APP_ASSETS.robotMascot}
              alt="Mitq"
              className="absolute right-0 -bottom-1 w-28 h-28 lg:w-32 lg:h-32 rounded-[28px] object-cover border-[3px] border-white/80 shadow-2xl rotate-[3deg]"
            />
            <div className="absolute left-0 top-2 rounded-2xl bg-white/95 text-[#4E40C4] px-3 py-2 shadow-xl -rotate-[3deg]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8B8FA5]">{tr('Այսօր', 'Сегодня', 'Today')}</p>
              <p className="text-sm font-extrabold flex items-center gap-1"><Star className="w-3.5 h-3.5 text-[#F5B82E] fill-current" /> +10 XP</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          icon={<BookOpen className="w-5 h-5" />}
          tint="bg-[#EEEAFE] text-[#6556D9] dark:bg-[#2B2552] dark:text-[#C9C2FF]"
          value={String(overview.started)}
          label={tr('Սովորվող լեզուներ', 'Изучается языков', 'Languages in progress')}
        />
        <StatCard
          icon={<Sparkles className="w-5 h-5" />}
          tint="bg-[#FFF4DC] text-[#C8860A] dark:bg-[#372C18] dark:text-[#F6C453]"
          value={overview.totalXp.toLocaleString()}
          label={tr('Ընդհանուր XP', 'Всего XP', 'Total experience')}
        />
        <StatCard
          icon={<Flame className="w-5 h-5" />}
          tint="bg-[#FFEDE3] text-[#E25A17] dark:bg-[#3A2418] dark:text-[#FDBA74]"
          value={String(overview.bestStreak)}
          label={tr('Լավագույն շարք', 'Лучшая серия', 'Best day streak')}
        />
        <StatCard
          icon={<Heart className="w-5 h-5" />}
          tint="bg-[#E8F7EF] text-[#198754] dark:bg-[#173126] dark:text-[#86EFAC]"
          value={String(overview.words)}
          label={tr('Բառեր հիշողությունում', 'Слов в памяти', 'Words in memory')}
        />
      </section>

      {/* Continue learning */}
      {activeEntry && activeProgress && activeNextUnit && (
        <section className="rounded-[28px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/80 mitq-card overflow-hidden">
          <div className="grid sm:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr]">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'language-course', languageId: activeEntry.id })}
              className="relative h-36 sm:h-full min-h-[150px] overflow-hidden group cursor-pointer"
              aria-label={languageName(activeEntry.id, language)}
            >
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                <LanguageArtwork scene={activeEntry.scene} variant={activeEntry.variant} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              <img src={flagUrl(activeEntry)} alt="" className="absolute left-4 top-4 w-11 h-8 rounded-lg object-cover ring-2 ring-white/85 shadow-md" />
            </button>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7566E8] dark:text-[#B9AFFF]">
                  {tr('Շարունակիր ուսումը', 'Продолжить обучение', 'Continue learning')}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#20243A] dark:text-white">{languageName(activeEntry.id, language)}</h2>
                <p className="mt-0.5 text-sm text-[#6F758A] dark:text-slate-400">
                  {tr('Հաջորդ քայլը', 'Следующий шаг', 'Up next')}: <span className="font-semibold text-[#20243A] dark:text-slate-200">{activeNextUnit.title[language]}</span>
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2 flex-1 rounded-full bg-[#ECEEF6] dark:bg-[#262C47] overflow-hidden">
                    <div className="h-full rounded-full hero-ai-gradient transition-all" style={{ width: `${activePercent}%` }} />
                  </div>
                  <span className="text-xs font-bold text-[#6F758A] dark:text-slate-400 tabular-nums w-9 text-right">{activePercent}%</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#777D91] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-[#F97316]" /> {activeProgress.streak} {tr('օր', 'дн.', 'days')}</span>
                  <span className="inline-flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-[#D9920B]" /> {activeProgress.xp} XP</span>
                  <span className="inline-flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-[#7566E8]" /> {activeCompleted}/{activeUnits.length} {tr('բաժին', 'юнитов', 'units')}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'language-course', languageId: activeEntry.id })}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] px-5 py-3.5 font-bold text-white shadow-[0_12px_24px_-12px_rgba(117,102,232,0.9)] transition cursor-pointer"
              >
                {tr('Շարունակել', 'Продолжить', 'Continue')} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Catalog header and controls */}
      <section className="space-y-4 pt-1">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#20243A] dark:text-white">
              {tr('Լեզուների կատալոգ', 'Каталог языков', 'Language catalog')}
            </h2>
            <p className="mt-1 text-sm text-[#6F758A] dark:text-slate-400">
              {tr('Ընտրիր լեզուն, որը վաղուց ուզում էիր սովորել։', 'Выбери язык, который давно хотел выучить.', 'Pick the language you have always wanted to learn.')}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="inline-flex p-1 rounded-2xl bg-[#ECEEF6] dark:bg-[#20243A] self-start">
              <button
                type="button"
                onClick={() => setView('explore')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  view === 'explore' ? 'bg-white dark:bg-[#2C3352] text-[#4E40C4] dark:text-white shadow-sm' : 'text-[#6F758A] dark:text-slate-400'
                }`}
              >
                <Compass className="w-4 h-4" /> {tr('Բոլորը', 'Обзор', 'Explore')}
              </button>
              <button
                type="button"
                onClick={() => setView('mine')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  view === 'mine' ? 'bg-white dark:bg-[#2C3352] text-[#4E40C4] dark:text-white shadow-sm' : 'text-[#6F758A] dark:text-slate-400'
                }`}
              >
                <BookOpen className="w-4 h-4" /> {tr('Իմը', 'Мои', 'My courses')}
                {mine.length > 0 && (
                  <span className="ml-0.5 rounded-full bg-[#7566E8] text-white text-[10px] px-1.5 py-0.5 tabular-nums">{mine.length}</span>
                )}
              </button>
            </div>
            <label className="flex items-center gap-2.5 rounded-2xl border border-[#E7E9F2] dark:border-slate-700 bg-white dark:bg-[#1B2036] px-4 py-2.5 focus-within:border-[#7566E8] focus-within:ring-4 focus-within:ring-[#7566E8]/10 transition sm:w-64">
              <Search className="w-4.5 h-4.5 text-[#8B91A5] shrink-0" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={tr('Փնտրել լեզու…', 'Найти язык…', 'Search languages…')}
                aria-label={tr('Փնտրել լեզու', 'Найти язык', 'Search languages')}
                className="bg-transparent outline-none text-sm w-full text-[#20243A] dark:text-white placeholder:text-[#9BA0B2] dark:placeholder:text-slate-500"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label={tr('Մաքրել', 'Очистить', 'Clear')} className="text-[#8B91A5] hover:text-[#20243A] dark:hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              )}
            </label>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {REGIONS.map((item) => {
            const count = item.id === 'all' ? LANGUAGE_CATALOG.length : regionCounts[item.id] ?? 0;
            const active = region === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setRegion(item.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#7566E8] text-white shadow-[0_8px_18px_-8px_rgba(117,102,232,0.9)]'
                    : 'bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 text-[#5A6075] dark:text-slate-300 hover:border-[#C9C1FA] dark:hover:border-[#5A4F9E]'
                }`}
              >
                {item[language]}
                <span className={`text-[11px] tabular-nums ${active ? 'text-white/75' : 'text-[#9BA0B2] dark:text-slate-500'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Cards */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 pt-1">
            {visible.map((entry) => (
              <LanguageCard
                key={entry.id}
                entry={entry}
                variant={entry.variant}
                displayName={entry.displayName}
                language={language}
                progress={progressMap[entry.id]}
                onOpen={() => onNavigate({ name: 'language-course', languageId: entry.id })}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-dashed border-[#D9DCEA] dark:border-slate-700 bg-white/60 dark:bg-[#171B2E]/60 p-10 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#F0EDFF] dark:bg-[#2B2552] flex items-center justify-center text-[#6556D9] dark:text-[#C9C2FF]">
              {view === 'mine' ? <BookOpen className="w-6 h-6" /> : <Search className="w-6 h-6" />}
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#20243A] dark:text-white">
              {view === 'mine' && !trimmedQuery && region === 'all'
                ? tr('Դեռ չկան սկսված լեզուներ', 'Пока нет начатых языков', 'No languages started yet')
                : tr('Ոչինչ չգտնվեց', 'Ничего не найдено', 'No languages found')}
            </h3>
            <p className="mt-1 text-sm text-[#6F758A] dark:text-slate-400 max-w-sm mx-auto">
              {view === 'mine' && !trimmedQuery && region === 'all'
                ? tr('Ընտրիր կատալոգից ցանկացած լեզու և սկսիր առաջին 2 րոպեանոց դասը։', 'Выбери любой язык из каталога и начни первый двухминутный урок.', 'Pick any language from the catalog and start a two-minute first lesson.')
                : tr('Փորձիր փոխել որոնումը կամ վերականգնել զտիչները։', 'Попробуй изменить запрос или сбросить фильтры.', 'Try another spelling or reset the filters.')}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] px-5 py-2.5 text-sm font-bold text-white transition cursor-pointer"
            >
              {tr('Ցույց տալ բոլորը', 'Показать все', 'Show all languages')}
            </button>
          </div>
        )}

        {!forceAll && filtered.length > 12 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[#1B2036] border border-[#E7E9F2] dark:border-slate-700 px-5 py-3 text-sm font-bold text-[#4E40C4] dark:text-[#C9C2FF] hover:border-[#C9C1FA] dark:hover:border-[#5A4F9E] transition cursor-pointer"
            >
              {showAll ? (
                <>
                  <ChevronUp className="w-4 h-4" /> {tr('Ցույց տալ ավելի քիչ', 'Показать меньше', 'Show fewer')}
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" /> {tr(`Ցույց տալ բոլոր ${filtered.length} լեզուները`, `Показать все ${filtered.length} языков`, `Show all ${filtered.length} languages`)}
                </>
              )}
            </button>
          </div>
        )}
        {!forceAll && !showAll && hiddenCount > 0 && (
          <p className="text-center text-xs font-medium text-[#8B91A5] dark:text-slate-500">
            {tr(`Եվս ${hiddenCount} լեզու սպասում է քեզ`, `Ещё ${hiddenCount} языков ждут тебя`, `${hiddenCount} more languages are waiting for you`)}
          </p>
        )}
      </section>
    </div>
  );
}

function StatCard({ icon, tint, value, label }: { icon: ReactNode; tint: string; value: string; label: string }) {
  return (
    <div className="rounded-[22px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/70 p-4 sm:p-5 mitq-card flex items-center gap-3.5">
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${tint}`}>{icon}</div>
      <div className="min-w-0">
        <p className="text-xl sm:text-2xl font-bold leading-none text-[#20243A] dark:text-white tabular-nums">{value}</p>
        <p className="mt-1.5 text-[11px] sm:text-xs font-semibold text-[#777D91] dark:text-slate-400 leading-tight">{label}</p>
      </div>
    </div>
  );
}

function LanguageCard({
  entry,
  variant,
  displayName,
  language,
  progress,
  onOpen,
}: {
  entry: LanguageEntry;
  variant: number;
  displayName: string;
  language: Language;
  progress?: LanguageProgress;
  onOpen: () => void;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const meta = getCourseMeta(entry);
  const started = hasLanguageActivity(progress);
  const completed = progress ? meta.units.filter((unit) => progress.completedUnits.includes(unit.id)).length : 0;
  const percent = started ? Math.round((completed / meta.units.length) * 100) : 0;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex flex-col overflow-hidden rounded-[26px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/80 text-left mitq-card hover:-translate-y-1 hover:shadow-[0_22px_45px_-20px_rgba(45,42,110,0.35)] dark:hover:shadow-[0_22px_45px_-20px_rgba(0,0,0,0.7)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7566E8]/30"
      aria-label={`${displayName} — ${entry.native}`}
    >
      <div className="relative h-36 sm:h-40 overflow-hidden bg-[#7566E8]">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]">
          <LanguageArtwork scene={entry.scene} variant={variant} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#14142B]/65 via-transparent to-black/10" />
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <img
              src={flagUrl(entry)}
              alt=""
              loading="lazy"
              className="w-11 h-8 rounded-[9px] object-cover shadow-lg ring-2 ring-white/85 bg-white"
            />
            <span className="rounded-full bg-black/28 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 ring-1 ring-white/20">
              {entry.expanded ? tr('A1 · 6 բաժին', 'A1 · 6 юнитов', 'A1 · 6 units') : tr('Մեկնարկ · 1 բաժին', 'Старт · 1 юнит', 'Starter · 1 unit')}
            </span>
          </div>
          {started && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/92 text-[#B7791F] text-[10px] font-extrabold px-2.5 py-1 shadow-sm">
              <Sparkles className="w-3 h-3" /> {progress?.xp ?? 0} XP
            </span>
          )}
        </div>
        <div className="absolute left-4 right-4 bottom-3 text-white">
          <p className="text-[11px] font-semibold text-white/75">{SCENE_LABEL[entry.scene][language]}</p>
          <h3 className="text-[22px] sm:text-2xl font-bold tracking-tight leading-tight drop-shadow-sm">{displayName}</h3>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-base font-bold text-[#20243A] dark:text-white truncate" dir="auto">{entry.native}</p>
            <p className="text-xs text-[#777D91] dark:text-slate-400 mt-0.5">
              {meta.wordCount} {tr('բառ', 'слов', 'words')} · {entry.expanded ? tr('6 դաս', '6 уроков', '6 lessons') : tr('1 դաս', '1 урок', '1 lesson')}
            </p>
          </div>
          <span className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
            started
              ? 'bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF]'
              : 'bg-[#F3F4F9] dark:bg-[#232845] text-[#6F758A] dark:text-slate-300 group-hover:bg-[#7566E8] group-hover:text-white'
          }`}>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
            <span className={started ? 'text-[#6556D9] dark:text-[#C9C2FF]' : 'text-[#8B91A5] dark:text-slate-500'}>
              {started
                ? tr('Շարունակել ուսումը', 'Продолжить обучение', 'Continue learning')
                : tr('Սկսել լեզուն', 'Начать изучение', 'Start learning')}
            </span>
            {started && <span className="text-[#777D91] dark:text-slate-400 tabular-nums">{percent}%</span>}
          </div>
          <div className="h-1.5 rounded-full bg-[#ECEEF6] dark:bg-[#252B47] overflow-hidden">
            <div className="h-full rounded-full hero-ai-gradient transition-all" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>
    </button>
  );
}
