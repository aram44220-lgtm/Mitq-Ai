import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Brain,
  Check,
  Cloud,
  CloudOff,
  Flame,
  Globe2,
  HardDrive,
  Loader2,
  Lock,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getLanguageEntry, languageName, speechLocale, type LanguageEntry } from '../../data/languages/catalog';
import { getUnits, type Unit, type Word } from '../../data/languages/course';
import { getAuthIdToken } from '../../services/auth';
import { primeSpeechVoices, speakText, stopSpeaking } from '../../services/languageApi';
import {
  applyReview,
  completeSession,
  dueWordIds,
  emptyProgress,
  loadLanguageProgress,
  pickNewerProgress,
  readLanguageCache,
  saveLanguageProgress,
  todayXp,
  writeLanguageCache,
  type LanguageProgress,
  type ReviewGrade,
} from '../../services/languageProgress';
import type { AppScreen, Language } from '../../types/app';
import {
  buildReviewTasks,
  buildUnitTasks,
  levelInfo,
  nextUnit,
  type LessonTask,
  unitProgress,
} from '../../utils/languageEngine';
import { DictionaryPanel, GrammarPanel, ReviewPanel } from './CoursePanels';
import { LanguageArtwork } from './LanguageArtwork';
import { LessonPlayer } from './LessonPlayer';

type Tab = 'path' | 'review' | 'dictionary' | 'grammar';

interface SessionState {
  key: number;
  mode: 'unit' | 'review';
  tasks: LessonTask[];
  title: string;
  unitId: string | null;
}

const DAILY_GOAL_XP = 50;

export function LanguageCourse({
  id,
  language,
  soundEnabled = true,
  onNavigate,
}: {
  id: string;
  language: Language;
  soundEnabled?: boolean;
  onNavigate: (screen: AppScreen) => void;
}) {
  const entry = getLanguageEntry(id);
  if (!entry) {
    return (
      <div className="rounded-[26px] bg-white dark:bg-[#171B2E] p-8 text-center mitq-card">
        <p className="text-[#6F758A] dark:text-slate-400">
          {{ hy: 'Լեզուն չգտնվեց։', ru: 'Язык не найден.', en: 'Language not found.' }[language]}
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'languages' })}
          className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#7566E8] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> {{ hy: 'Լեզուներ', ru: 'Языки', en: 'Languages' }[language]}
        </button>
      </div>
    );
  }
  return <CourseContent key={id} entry={entry} language={language} soundEnabled={soundEnabled} onNavigate={onNavigate} />;
}

function CourseContent({
  entry,
  language,
  soundEnabled,
  onNavigate,
}: {
  entry: LanguageEntry;
  language: Language;
  soundEnabled: boolean;
  onNavigate: (screen: AppScreen) => void;
}) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  const units = useMemo(() => getUnits(entry), [entry]);
  const allWords = useMemo<Word[]>(() => units.flatMap((unit) => unit.words), [units]);
  const [progress, setProgress] = useState<LanguageProgress>(emptyProgress);
  const progressRef = useRef<LanguageProgress>(progress);
  const [status, setStatus] = useState<'loading' | 'cloud' | 'local' | 'error'>('loading');
  const [tab, setTab] = useState<Tab>('path');
  const [session, setSession] = useState<SessionState | null>(null);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const cloudReady = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    primeSpeechVoices();
    const cached = readLanguageCache(entry.id);
    progressRef.current = cached;
    setProgress(cached);
    if (!getAuthIdToken()) {
      setStatus('local');
      return () => {
        mounted.current = false;
        stopSpeaking();
      };
    }
    loadLanguageProgress(entry.id)
      .then((remote) => {
        if (!mounted.current) return;
        const chosen = pickNewerProgress(cached, remote);
        const cachedStamp = cached.updatedAt ?? '';
        const remoteStamp = remote?.updatedAt ?? '';
        const shouldUpload =
          Boolean(cached.lastStudiedAt || cached.updatedAt) &&
          (!remote || cachedStamp > remoteStamp);
        progressRef.current = chosen;
        setProgress(chosen);
        writeLanguageCache(entry.id, chosen);
        cloudReady.current = true;
        setStatus('cloud');
        if (shouldUpload) {
          queue.current = queue.current
            .catch(() => undefined)
            .then(() => saveLanguageProgress(entry.id, chosen))
            .catch((error) => {
              console.error('[Mitq Languages] Initial upload failed', error);
              if (mounted.current) setStatus('error');
            });
        }
      })
      .catch((error) => {
        if (!mounted.current) return;
        console.error('[Mitq Languages] Load failed', error);
        setStatus('error');
      });
    return () => {
      mounted.current = false;
      stopSpeaking();
    };
  }, [entry.id]);

  function commit(next: LanguageProgress) {
    progressRef.current = next;
    setProgress(next);
    writeLanguageCache(entry.id, next);
    if (cloudReady.current) {
      queue.current = queue.current
        .catch(() => undefined)
        .then(() => saveLanguageProgress(entry.id, next))
        .then(() => {
          if (mounted.current) setStatus('cloud');
        })
        .catch((error) => {
          console.error('[Mitq Languages] Save failed', error);
          if (mounted.current) setStatus('error');
        });
    }
  }

  const dueIds = dueWordIds(progress);
  const dueCount = dueIds.length;
  const completedCount = units.filter((unit) => progress.completedUnits.includes(unit.id)).length;
  const overallPercent = Math.round((completedCount / units.length) * 100);
  const level = levelInfo(progress.xp);
  const next = nextUnit(units, progress.completedUnits);
  const dailyXp = todayXp(progress);
  const dailyPercent = Math.min(100, Math.round((dailyXp / DAILY_GOAL_XP) * 100));
  const ringRadius = 24;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (dailyPercent / 100) * ringCircumference;
  const wordsInMemory = Object.keys(progress.cards).length;
  const unlockedIndex = Math.min(units.length - 1, units.reduce((max, unit, index) => (progress.completedUnits.includes(unit.id) ? Math.max(max, index + 1) : max), 0));
  const levelTitle = {
    explorer: tr('Հետազոտող', 'Исследователь', 'Explorer'),
    communicator: tr('Զրուցակից', 'Собеседник', 'Communicator'),
    traveller: tr('Ճանապարհորդ', 'Путешественник', 'Traveller'),
    ambassador: tr('Դեսպան', 'Посол', 'Ambassador'),
  }[level.title];

  function startUnit(unit: Unit) {
    if (status === 'loading') return;
    const index = units.findIndex((item) => item.id === unit.id);
    if (index > unlockedIndex && !progressRef.current.completedUnits.includes(unit.id)) return;
    stopSpeaking();
    const seed = progressRef.current.sessions + (Date.now() % 4);
    setSession({
      key: Date.now(),
      mode: 'unit',
      tasks: buildUnitTasks(unit, language, seed),
      title: unit.title[language],
      unitId: unit.id,
    });
  }

  function startReview() {
    if (status === 'loading') return;
    const tasks = buildReviewTasks(allWords, progressRef.current, language, progressRef.current.sessions, new Date());
    if (tasks.length === 0) return;
    stopSpeaking();
    setSession({
      key: Date.now(),
      mode: 'review',
      tasks,
      title: tr('Խելացի կրկնություն', 'Умное повторение', 'Smart review'),
      unitId: null,
    });
  }

  function handleAnswer(task: LessonTask, grade: ReviewGrade, xpEarned: number) {
    commit(applyReview(progressRef.current, task.word.id, grade, xpEarned));
  }

  function handleSessionComplete() {
    commit(completeSession(progressRef.current, session?.mode === 'unit' ? session.unitId : null));
  }

  function closeSession() {
    stopSpeaking();
    if (session?.mode === 'unit') setTab('path');
    setSession(null);
  }

  const tabs: { id: Tab; label: string; icon: typeof BookOpen; badge?: number }[] = [
    { id: 'path', label: tr('Ուղին', 'Путь', 'Path'), icon: BookOpen },
    { id: 'review', label: tr('Կրկնություն', 'Повторение', 'Review'), icon: Brain, badge: dueCount },
    { id: 'dictionary', label: tr('Բառարան', 'Словарь', 'Dictionary'), icon: Globe2 },
    { id: 'grammar', label: tr('Քերականություն', 'Грамматика', 'Grammar'), icon: Sparkles },
  ];

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'languages' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#5C4ED1] dark:hover:text-[#C9C2FF] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> {tr('Լեզուների կատալոգ', 'Каталог языков', 'Language catalog')}
        </button>
        <SyncBadge status={status} language={language} />
      </div>

      {/* Course hero */}
      <section className="rounded-[30px] overflow-hidden bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/80 mitq-card">
        <div className="relative h-40 sm:h-48 lg:h-52 overflow-hidden">
          <LanguageArtwork scene={entry.scene} variant={allWords.length % 6} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171533]/80 via-[#171533]/35 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <img src={`/flags/${entry.flag}.svg`} alt="" className="w-12 h-8 sm:w-14 sm:h-10 rounded-[10px] object-cover shadow-lg ring-2 ring-white/80" />
              <span className="rounded-full bg-black/30 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 ring-1 ring-white/25">
                {entry.expanded ? 'CEFR A1' : tr('Սկզբնական մակարդակ', 'Стартовый уровень', 'Starter level')}
              </span>
            </div>
            <div className="text-white">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">Mitq Language Studio</p>
              <div className="mt-1 flex flex-wrap items-end gap-x-3 gap-y-1">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-sm">{languageName(entry.id, language)}</h1>
                <p className="text-sm sm:text-base font-semibold text-white/80 pb-1" dir="auto">{entry.native}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 grid lg:grid-cols-[1fr_auto] gap-5 items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-3 py-1.5 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> {tr('Մակարդակ', 'Уровень', 'Level')} {level.level} · {levelTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4DC] dark:bg-[#372C18] text-[#B7791F] dark:text-[#F6C453] px-3 py-1.5 text-xs font-bold tabular-nums">
                <Sparkles className="w-3.5 h-3.5" /> {progress.xp} XP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEDE3] dark:bg-[#3A2418] text-[#C2410C] dark:text-[#FDBA74] px-3 py-1.5 text-xs font-bold tabular-nums">
                <Flame className="w-3.5 h-3.5" /> {progress.streak} {tr('օր', 'дней', 'days')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] dark:bg-[#173126] text-[#15803D] dark:text-[#86EFAC] px-3 py-1.5 text-xs font-bold tabular-nums">
                <Brain className="w-3.5 h-3.5" /> {wordsInMemory} {tr('բառ հիշողությունում', 'слов в памяти', 'words in memory')}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#6F758A] dark:text-slate-400 mb-1.5">
                <span>{tr('Ընդհանուր առաջընթաց', 'Общий прогресс', 'Course progress')}</span>
                <span className="tabular-nums">{completedCount}/{units.length} {tr('բաժին', 'юнитов', 'units')} · {overallPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#ECEEF6] dark:bg-[#252B47] overflow-hidden">
                <div className="h-full rounded-full hero-ai-gradient transition-all duration-500" style={{ width: `${overallPercent}%` }} />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[#8B91A5] dark:text-slate-500">
                <span>{tr('Մակարդակի առաջընթաց', 'Прогресс уровня', 'Level progress')}: {level.current}/{level.needed} XP</span>
                <span>{tr('Ամենօրյա նպատակ', 'Цель на день', 'Daily goal')}: {dailyXp}/{DAILY_GOAL_XP} XP</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative w-[68px] h-[68px] shrink-0">
              <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
                <circle cx="32" cy="32" r={ringRadius} fill="none" stroke="currentColor" strokeWidth="6" className="text-[#ECEEF6] dark:text-[#252B47]" />
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#goalGradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700"
                />
                <defs>
                  <linearGradient id="goalGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#7566E8" />
                    <stop offset="1" stopColor="#5B9BEE" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-extrabold text-[#20243A] dark:text-white tabular-nums">{dailyPercent}%</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#8B91A5] dark:text-slate-500">{tr('նպատակ', 'цель', 'goal')}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startUnit(next)}
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] disabled:opacity-50 px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(117,102,232,0.9)] transition cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              {completedCount === units.length && completedCount > 0
                ? tr('Կրկնել դասը', 'Повторить урок', 'Practise again')
                : tr('Շարունակել', 'Продолжить', 'Continue')}
            </button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-2xl px-4 sm:px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
                active
                  ? 'bg-[#7566E8] text-white shadow-[0_10px_22px_-10px_rgba(117,102,232,0.9)]'
                  : 'bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 text-[#5A6075] dark:text-slate-300 hover:border-[#C9C1FA] dark:hover:border-[#5A4F9E]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
              {Boolean(item.badge) && (
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums ${active ? 'bg-white/20 text-white' : 'bg-[#FFE4E6] dark:bg-[#4A1D2A] text-[#BE123C] dark:text-[#FDA4AF]'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {tab === 'path' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#20243A] dark:text-white">
                {entry.expanded
                  ? tr('A1 ուղի · առօրյա հաղորդակցություն', 'Путь A1 · повседневное общение', 'A1 pathway · everyday communication')
                  : tr('Առաջին քայլերը', 'Первые шаги', 'Your first steps')}
              </h2>
              <p className="mt-0.5 text-sm text-[#6F758A] dark:text-slate-400">
                {entry.expanded
                  ? tr('6 թեմա, 48 բառ և 6 քերականական կանոն՝ խաղային վարժություններով։', '6 тем, 48 слов и 6 грамматических правил в игровых упражнениях.', '6 topics, 48 words and 6 grammar rules wrapped in playful exercises.')
                  : tr('12 կարևոր բառ՝ լսելու, թարգմանելու և գրելու վարժություններով։', '12 важных слов с упражнениями на аудирование, перевод и письмо.', '12 essential words with listening, translation and writing practice.')}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6F758A] dark:text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> {tr('ավարտված', 'пройдено', 'completed')}
              <span className="w-2.5 h-2.5 rounded-full bg-[#7566E8] ml-2" /> {tr('հասանելի', 'доступно', 'available')}
              <span className="w-2.5 h-2.5 rounded-full bg-[#CBD0DE] dark:bg-slate-600 ml-2" /> {tr('փակ', 'закрыто', 'locked')}
            </div>
          </div>

          <div className="space-y-3">
            {units.map((unit, index) => {
              const done = progress.completedUnits.includes(unit.id);
              const unlocked = index <= unlockedIndex || done;
              const percent = unitProgress(unit, progress);
              const playing = !done && percent > 0;
              return (
                <div
                  key={unit.id}
                  className={`relative rounded-[26px] border p-4 sm:p-5 transition-all ${
                    done
                      ? 'bg-[#F4FCF7] dark:bg-[#13271F] border-[#BBF7D0] dark:border-[#166534]'
                      : unlocked
                        ? 'bg-white dark:bg-[#171B2E] border-[#ECEEF4] dark:border-slate-700/80 mitq-card hover:border-[#C9C1FA] dark:hover:border-[#5A4F9E]'
                        : 'bg-[#F7F8FC]/70 dark:bg-[#151A2C]/70 border-[#ECEEF4] dark:border-slate-800 opacity-70'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-extrabold text-base ${
                        done
                          ? 'bg-[#22C55E] text-white'
                          : unlocked
                            ? 'bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF]'
                            : 'bg-[#ECEEF4] dark:bg-[#242A44] text-[#9BA0B2] dark:text-slate-500'
                      }`}
                    >
                      {done ? <Check className="w-6 h-6" strokeWidth={3} /> : unlocked ? String(index + 1).padStart(2, '0') : <Lock className="w-5 h-5" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className={`text-base sm:text-lg font-bold ${unlocked ? 'text-[#20243A] dark:text-white' : 'text-[#6F758A] dark:text-slate-400'}`}>
                          {unit.title[language]}
                        </h3>
                        {done && (
                          <span className="rounded-full bg-[#DCFCE7] dark:bg-[#14532D] text-[#15803D] dark:text-[#86EFAC] px-2 py-0.5 text-[10px] font-bold">
                            {tr('Ավարտված', 'Пройдено', 'Completed')}
                          </span>
                        )}
                        {playing && !done && (
                          <span className="rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-2 py-0.5 text-[10px] font-bold">
                            {tr('Ընթացքի մեջ', 'В процессе', 'In progress')}
                          </span>
                        )}
                        {unit.grammar && (
                          <span className="rounded-full bg-[#F3F4F9] dark:bg-[#242A44] text-[#6F758A] dark:text-slate-400 px-2 py-0.5 text-[10px] font-bold">
                            {tr('Քերականություն', 'Грамматика', 'Grammar')}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#6F758A] dark:text-slate-400">
                        {unit.words.length} {tr('բառ', 'слов', 'words')}
                        {unit.example ? ` · ${tr('1 նախադասություն', '1 предложение', '1 sentence')}` : ''}
                        {unit.example ? (
                          <button
                            type="button"
                            onClick={() => speakText(unit.example ?? '', speechLocale(entry.id))}
                            className="ml-2 inline-flex items-center gap-1 font-semibold text-[#5C4ED1] dark:text-[#C9C2FF] hover:underline cursor-pointer"
                            dir="auto"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> {unit.example}
                          </button>
                        ) : null}
                      </p>
                      {unlocked && (
                        <div className="mt-3 flex items-center gap-2.5 max-w-md">
                          <div className="h-1.5 flex-1 rounded-full bg-[#ECEEF6] dark:bg-[#252B47] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${done ? 'bg-[#22C55E]' : 'hero-ai-gradient'}`}
                              style={{ width: `${done ? 100 : percent}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-bold text-[#8B91A5] dark:text-slate-500 tabular-nums w-8 text-right">{done ? 100 : percent}%</span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!unlocked || status === 'loading'}
                      onClick={() => startUnit(unit)}
                      className={`shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${
                        !unlocked
                          ? 'bg-[#ECEEF4] dark:bg-[#242A44] text-[#9BA0B2] dark:text-slate-500 cursor-not-allowed'
                          : done
                            ? 'bg-white dark:bg-[#20243A] border border-[#BBF7D0] dark:border-[#166534] text-[#15803D] dark:text-[#86EFAC] hover:bg-[#ECFDF3] dark:hover:bg-[#193829] cursor-pointer'
                            : 'bg-[#7566E8] hover:bg-[#6253D4] text-white shadow-[0_10px_22px_-12px_rgba(117,102,232,0.9)] cursor-pointer'
                      }`}
                    >
                      {!unlocked ? (
                        <>
                          <Lock className="w-4 h-4" /> {tr('Փակ է', 'Закрыто', 'Locked')}
                        </>
                      ) : done ? (
                        <>
                          <Play className="w-4 h-4" /> {tr('Կրկնել', 'Повторить', 'Replay')}
                        </>
                      ) : percent > 0 ? (
                        <>
                          <Play className="w-4 h-4" /> {tr('Շարունակել', 'Продолжить', 'Continue')}
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" /> {tr('Սկսել', 'Начать', 'Start')}
                        </>
                      )}
                    </button>
                  </div>
                  {!unlocked && (
                    <p className="mt-3 sm:ml-16 text-xs font-medium text-[#8B91A5] dark:text-slate-500">
                      {tr('Բացելու համար ավարտիր նախորդ թեման։', 'Чтобы открыть, заверши предыдущую тему.', 'Complete the previous topic to unlock this one.')}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'review' && (
        <ReviewPanel
          entry={entry}
          units={units}
          language={language}
          progress={progress}
          dueCount={dueCount}
          onStartReview={startReview}
        />
      )}

      {tab === 'dictionary' && <DictionaryPanel entry={entry} units={units} language={language} />}

      {tab === 'grammar' && <GrammarPanel entry={entry} units={units} language={language} />}

      {session && (
        <LessonPlayer
          key={session.key}
          entry={entry}
          uiLanguage={language}
          tasks={session.tasks}
          mode={session.mode}
          title={session.title}
          soundEnabled={soundEnabled}
          onAnswer={handleAnswer}
          onSessionComplete={handleSessionComplete}
          onClose={closeSession}
        />
      )}
    </div>
  );
}

function SyncBadge({ status, language }: { status: 'loading' | 'cloud' | 'local' | 'error'; language: Language }) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[language];
  if (status === 'loading') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-[#6F758A] dark:text-slate-400">
        <Loader2 className="w-3.5 h-3.5 animate-spin" /> {tr('Բեռնվում է…', 'Загрузка…', 'Loading…')}
      </span>
    );
  }
  if (status === 'cloud') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] dark:bg-[#123326] px-3 py-1.5 text-[11px] font-semibold text-[#15803D] dark:text-[#86EFAC]">
        <Cloud className="w-3.5 h-3.5" /> {tr('Համաժամեցված է Firebase-ի հետ', 'Синхронизировано с Firebase', 'Synced with Firebase')}
      </span>
    );
  }
  if (status === 'local') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-[#6F758A] dark:text-slate-400">
        <HardDrive className="w-3.5 h-3.5" /> {tr('Պահվում է այս սարքում', 'Сохраняется на этом устройстве', 'Saved on this device')}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] dark:bg-[#3A2618] px-3 py-1.5 text-[11px] font-semibold text-[#C2410C] dark:text-[#FDBA74]">
      <CloudOff className="w-3.5 h-3.5" /> {tr('Ամպը հասանելի չէ․ պահվում է սարքում', 'Облако недоступно · сохраняем на устройстве', 'Cloud unavailable · saving locally')}
    </span>
  );
}
