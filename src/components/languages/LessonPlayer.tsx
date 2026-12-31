import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Heart,
  HeartCrack,
  Keyboard,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import { speechLocale, type LanguageEntry } from '../../data/languages/catalog';
import { speakText, stopSpeaking } from '../../services/languageApi';
import { gradeFromAttempt, type ReviewGrade } from '../../services/languageProgress';
import type { Language } from '../../types/app';
import {
  calculateXp,
  checkTaskAnswer,
  isAlmostCorrect,
  type LessonTask,
} from '../../utils/languageEngine';

export interface LessonSummary {
  total: number;
  correct: number;
  xp: number;
  maxCombo: number;
  missedWordIds: string[];
}

interface LessonPlayerProps {
  entry: LanguageEntry;
  uiLanguage: Language;
  tasks: LessonTask[];
  mode: 'unit' | 'review';
  title: string;
  soundEnabled?: boolean;
  onAnswer: (task: LessonTask, grade: ReviewGrade, xpEarned: number) => void;
  onSessionComplete: () => void;
  onClose: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function playTone(correct: boolean, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const context = new AudioCtor();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(correct ? 660 : 220, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(correct ? 990 : 160, context.currentTime + 0.14);
    gain.gain.setValueAtTime(0.06, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.24);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.25);
    oscillator.onended = () => void context.close();
  } catch {
    // Sound feedback is optional; ignore autoplay restrictions.
  }
}

export function LessonPlayer({
  entry,
  uiLanguage,
  tasks,
  mode,
  title,
  soundEnabled = true,
  onAnswer,
  onSessionComplete,
  onClose,
}: LessonPlayerProps) {
  const tr = (hy: string, ru: string, en: string) => ({ hy, ru, en })[uiLanguage];
  const [sessionTasks, setSessionTasks] = useState<LessonTask[]>(tasks);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [typed, setTyped] = useState('');
  const [parts, setParts] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [almost, setAlmost] = useState(false);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [missed, setMissed] = useState<LessonTask[]>([]);
  const [coach, setCoach] = useState<'idle' | 'happy' | 'oops'>('idle');
  const [stage, setStage] = useState<'playing' | 'results' | 'failed'>('playing');
  const questionStartedAt = useRef(Date.now());
  const inputRef = useRef<HTMLInputElement>(null);
  const initialTasks = useRef(tasks);

  const task = sessionTasks[index];
  const locale = speechLocale(entry.id);
  const entered = useMemo(() => {
    if (!task) return '';
    if (task.kind === 'order') return parts.map((partIndex) => task.parts?.[partIndex] ?? '').join(' ');
    if (task.kind === 'write') return typed;
    return selected;
  }, [parts, selected, task, typed]);

  // Reset per-question state, play audio for listening tasks and focus typing inputs.
  useEffect(() => {
    if (stage !== 'playing' || !task) return;
    questionStartedAt.current = Date.now();
    setSelected('');
    setTyped('');
    setParts([]);
    setChecked(false);
    setWasCorrect(false);
    setAlmost(false);
    setCoach('idle');
    if (task.kind === 'listen') {
      const timer = window.setTimeout(() => speakText(task.word.text, locale), 260);
      return () => window.clearTimeout(timer);
    }
    if (task.kind === 'write') {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
  }, [index, locale, stage, task]);

  useEffect(() => () => stopSpeaking(), []);

  const check = useCallback(() => {
    if (!task || checked || !entered.trim()) return;
    const correct = checkTaskAnswer(task, entered);
    const elapsedMs = Date.now() - questionStartedAt.current;
    const nextCombo = correct ? combo + 1 : 0;
    const xpEarned = calculateXp({ correct, combo: nextCombo, elapsedMs, isReview: mode === 'review' });
    const grade = gradeFromAttempt(correct, elapsedMs < 4500, nextCombo);
    setChecked(true);
    setWasCorrect(correct);
    setAlmost(!correct && isAlmostCorrect(task, entered));
    setCombo(nextCombo);
    setMaxCombo((value) => Math.max(value, nextCombo));
    setEarnedXp((value) => value + xpEarned);
    if (correct) {
      setCorrectCount((value) => value + 1);
      setCoach('happy');
    } else {
      setHearts((value) => Math.max(0, value - 1));
      setMissed((value) => (value.some((item) => item.id === task.id) ? value : [...value, task]));
      setCoach('oops');
    }
    playTone(correct, soundEnabled);
    onAnswer(task, grade, xpEarned);
  }, [checked, combo, entered, mode, onAnswer, soundEnabled, task]);

  const finishSession = useCallback(() => {
    setStage('results');
    onSessionComplete();
  }, [onSessionComplete]);

  const next = useCallback(() => {
    if (!checked) return;
    if (hearts <= 0) {
      setStage('failed');
      return;
    }
    if (index + 1 < sessionTasks.length) {
      setIndex((value) => value + 1);
    } else {
      finishSession();
    }
  }, [checked, finishSession, hearts, index, sessionTasks.length]);

  // Physical keyboard support: Enter advances after checking.
  useEffect(() => {
    if (stage !== 'playing') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || !checked) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      event.preventDefault();
      next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [checked, next, stage]);

  function retry(tasksToUse: LessonTask[] = initialTasks.current) {
    setSessionTasks(tasksToUse);
    setIndex(0);
    setSelected('');
    setTyped('');
    setParts([]);
    setChecked(false);
    setWasCorrect(false);
    setAlmost(false);
    setHearts(5);
    setCombo(0);
    setMaxCombo(0);
    setEarnedXp(0);
    setCorrectCount(0);
    setMissed([]);
    setCoach('idle');
    setStage('playing');
  }

  function addPart(partIndex: number) {
    if (checked || parts.includes(partIndex)) return;
    setParts((value) => [...value, partIndex]);
  }

  function removePart(partIndex: number) {
    if (checked) return;
    setParts((value) => value.filter((item) => item !== partIndex));
  }

  const optionState = (option: string): 'idle' | 'selected' | 'correct' | 'wrong' => {
    if (!checked) return selected === option ? 'selected' : 'idle';
    if (option === task.answer) return 'correct';
    if (selected === option) return 'wrong';
    return 'idle';
  };

  const optionClasses: Record<string, string> = {
    idle: 'border-[#E7E9F2] dark:border-slate-700 bg-white dark:bg-[#1B2036] hover:border-[#B9AEF8] dark:hover:border-[#7A6DD8] hover:-translate-y-0.5',
    selected: 'border-[#7566E8] bg-[#F0EDFF] dark:bg-[#2E2855] text-[#4E40C4] dark:text-[#D7D0FF] shadow-[0_6px_18px_-8px_rgba(117,102,232,0.7)]',
    correct: 'border-[#22C55E] bg-[#ECFDF3] dark:bg-[#123326] text-[#15803D] dark:text-[#86EFAC]',
    wrong: 'border-[#F43F5E] bg-[#FFF1F2] dark:bg-[#3B1826] text-[#BE123C] dark:text-[#FDA4AF]',
  };

  const instruction = !task
    ? ''
    : task.kind === 'meaning'
      ? tr('Ի՞նչ է նշանակում այս բառը', 'Что означает это слово?', 'What does this word mean?')
      : task.kind === 'reverse'
        ? tr('Ընտրիր ճիշտ թարգմանությունը', 'Выбери правильный перевод', 'Choose the right translation')
        : task.kind === 'listen'
          ? tr('Լսիր և ընտրիր իմաստը', 'Послушай и выбери значение', 'Listen and choose the meaning')
          : task.kind === 'write'
            ? tr('Գրիր բառը սովորող լեզվով', 'Напиши слово на изучаемом языке', 'Type the word in the language you learn')
            : tr('Դասավորիր բառերը ճիշտ հերթականությամբ', 'Расставь слова в правильном порядке', 'Arrange the words in the right order');

  const coachText =
    coach === 'happy'
      ? tr('Հիանալի՜ Մի բառ էլ ամրացավ հիշողությանդ մեջ։', 'Отлично! Ещё одно слово закрепилось в памяти.', 'Brilliant! One more word is settling into your memory.')
      : coach === 'oops'
        ? tr('Ոչինչ, սխալը սովորելու մասն է։ Կրկնենք այս բառը վաղը։', 'Ничего страшного, ошибка — часть учёбы. Повторим это слово позже.', 'No worries — mistakes are part of learning. FSRS will bring this word back.')
        : tr('Լսիր արտասանությունը, կարդա ուղղագրությունը և վստահիր քեզ։', 'Слушай произношение, замечай написание и доверяй себе.', 'Listen to the pronunciation, notice the spelling, and trust yourself.');

  // ------------------------------- Result screens -------------------------------
  if (stage === 'failed') {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-mitq-canvas">
        <div className="min-h-full flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-lg rounded-[32px] bg-white dark:bg-[#171B2E] mitq-card p-7 sm:p-9 text-center animate-fade-up">
            <div className="mx-auto w-20 h-20 rounded-[28px] bg-[#FFF1F2] dark:bg-[#3B1826] flex items-center justify-center">
              <HeartCrack className="w-10 h-10 text-[#F43F5E]" />
            </div>
            <h1 className="mt-5 text-2xl sm:text-3xl font-bold">{tr('Սրտերը վերջացան', 'Сердца закончились', 'Out of hearts')}</h1>
            <p className="mt-2 text-sm text-[#6F758A] dark:text-slate-400">
              {tr('Մի՛ անհանգստացիր։ Կրկնիր և նորից փորձիր, քո առաջընթացը պահպանված է։', 'Не переживай. Повтори материал и попробуй снова — прогресс уже сохранён.', 'Don’t stress. Review the answers and try again — your progress is already saved.')}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-left">
              {missed.slice(0, 4).map((item) => (
                <div key={item.id} className="rounded-2xl bg-[#F7F8FC] dark:bg-[#20243A] p-3.5">
                  <p className="font-bold text-[#20243A] dark:text-white" dir="auto">{item.kind === 'order' ? item.answer : item.word.text}</p>
                  <p className="text-xs text-[#6F758A] dark:text-slate-400 mt-0.5">{item.kind === 'order' ? item.hint : item.word.meaning[uiLanguage]}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => retry()}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] px-5 py-3.5 font-bold text-white transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> {tr('Նորից փորձել', 'Попробовать снова', 'Try again')}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-2xl bg-[#F3F4F9] dark:bg-[#242A44] px-5 py-3.5 font-bold text-[#20243A] dark:text-white hover:bg-[#E9EBF5] dark:hover:bg-[#2C3352] transition cursor-pointer"
              >
                {tr('Վերադառնալ դասընթաց', 'Вернуться к курсу', 'Back to course')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'results') {
    const totalAnswered = Math.max(1, index + 1);
    const percent = Math.round((correctCount / totalAnswered) * 100);
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-mitq-canvas">
        <div className="min-h-full flex items-center justify-center p-4 sm:p-8">
          <div className="relative w-full max-w-2xl rounded-[34px] bg-white dark:bg-[#171B2E] mitq-card overflow-hidden animate-fade-up">
            <div className="hero-ai-gradient px-6 pt-8 pb-20 text-white text-center relative overflow-hidden">
              <div className="absolute -top-12 -left-10 w-40 h-40 rounded-full bg-white/10" />
              <div className="absolute -bottom-16 right-4 w-48 h-48 rounded-full bg-white/10" />
              <div className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" /> {mode === 'review' ? tr('Խելացի կրկնություն', 'Умное повторение', 'Smart review') : tr('Դասը ավարտված է', 'Урок завершён', 'Lesson complete')}
              </div>
              <h1 className="relative mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
                {percent >= 80 ? tr('Հիանալի՜ արդյունք', 'Отличный результат!', 'Fantastic work!') : tr('Դասը ավարտված է', 'Урок завершён!', 'Lesson complete!')}
              </h1>
              <p className="relative mt-2 text-sm text-white/85">{title}</p>
            </div>
            <div className="px-5 sm:px-9 pb-8 -mt-12 relative">
              <img
                src={APP_ASSETS.robotMascot}
                alt="Mitq"
                className="w-28 h-28 object-cover rounded-[28px] mx-auto border-4 border-white dark:border-[#171B2E] shadow-xl"
              />
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
                <div className="rounded-2xl bg-[#F7F8FC] dark:bg-[#20243A] p-3 sm:p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-[#7566E8] tabular-nums">{percent}%</p>
                  <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#6F758A] dark:text-slate-400">{tr('Ճշտություն', 'Точность', 'Accuracy')}</p>
                </div>
                <div className="rounded-2xl bg-[#FFF8E8] dark:bg-[#33291A] p-3 sm:p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-[#D9920B] tabular-nums">+{earnedXp}</p>
                  <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#8B6A2E] dark:text-[#E8C98E]">XP</p>
                </div>
                <div className="rounded-2xl bg-[#F7F8FC] dark:bg-[#20243A] p-3 sm:p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-[#F97316] tabular-nums">{maxCombo}×</p>
                  <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#6F758A] dark:text-slate-400">{tr('Շարք', 'Серия', 'Best combo')}</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#20243A] p-4 flex items-start gap-3">
                <img src={APP_ASSETS.robotMascot} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0" />
                <p className="text-sm leading-relaxed text-[#4B5165] dark:text-slate-300">
                  {missed.length === 0
                    ? tr('Բոլոր պատասխանները ճիշտ էին։ Հաջորդ դասին նոր բառեր կսովորենք։', 'Все ответы верные! На следующем уроке выучим новые слова.', 'Every answer was correct. Your next lesson is ready when you are.')
                    : tr(`${missed.length} բառ կրկնության կարիք ունի։ Խելացի ալգորիթմը դրանք կվերադարձնի ճիշտ պահին։`, `${missed.length} слов(а) требуют повторения. Умный алгоритм вернёт их в нужный момент.`, `${missed.length} word${missed.length > 1 ? 's' : ''} need another look. The smart scheduler will bring them back at the right time.`)}
                </p>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                {missed.length > 0 && (
                  <button
                    type="button"
                    onClick={() => retry(missed)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-5 py-3.5 font-bold hover:bg-[#E5E0FF] dark:hover:bg-[#383064] transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> {tr('Կրկնել սխալները', 'Повторить ошибки', 'Practice mistakes')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] px-5 py-3.5 font-bold text-white transition cursor-pointer"
                >
                  {tr('Շարունակել ուսումը', 'Продолжить обучение', 'Continue learning')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-mitq-canvas" role="dialog" aria-modal="true" aria-label={title}>
      <div className="min-h-full flex flex-col">
        {/* Lesson top bar */}
        <header className="sticky top-0 z-10 bg-mitq-canvas/92 backdrop-blur-md border-b border-[#ECEEF4]/80 dark:border-slate-800/70">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  onClose();
                }}
                aria-label={tr('Փակել դասը', 'Закрыть урок', 'Close lesson')}
                className="w-10 h-10 rounded-2xl bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 flex items-center justify-center text-[#6F758A] dark:text-slate-300 hover:text-[#20243A] dark:hover:text-white transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex-1 h-3 rounded-full bg-[#E9E7FA] dark:bg-[#252B47] overflow-hidden">
                <div
                  className="h-full rounded-full hero-ai-gradient transition-all duration-500"
                  style={{ width: `${Math.min(100, ((index + (checked ? 1 : 0)) / sessionTasks.length) * 100)}%` }}
                />
              </div>
              <div className="flex items-center gap-1 text-[#F97316] font-bold text-sm tabular-nums shrink-0" title={tr('Սրտեր', 'Сердца', 'Hearts')}>
                <Heart className="w-5 h-5 fill-current" />
                <span>{hearts}</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-[#777D91] dark:text-slate-400">
              <span className="truncate">{mode === 'review' ? tr('Խելացի կրկնություն', 'Умное повторение', 'Smart review') : title}</span>
              <div className="flex items-center gap-3 shrink-0">
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E6] dark:bg-[#3A2618] text-[#EA580C] px-2 py-0.5 animate-pop">
                    <Flame className="w-3.5 h-3.5" /> {combo}× {tr('շարք', 'серия', 'combo')}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#B7791F] dark:text-[#F6C453]">
                  <Sparkles className="w-3.5 h-3.5" /> {earnedXp} XP
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
          {/* Coach bubble */}
          <div className="flex items-start gap-3 mb-5 sm:mb-7">
            <img
              src={APP_ASSETS.robotMascot}
              alt="Mitq"
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-[20px] object-cover shrink-0 ring-2 ring-white dark:ring-[#1B2036] shadow-md transition-transform ${coach === 'happy' ? 'animate-pop' : ''}`}
            />
            <div className="relative rounded-[20px] rounded-tl-md bg-white dark:bg-[#1B2036] border border-[#ECEEF4] dark:border-slate-700 px-4 py-3 text-[13px] sm:text-sm leading-relaxed text-[#4B5165] dark:text-slate-300 shadow-sm max-w-xl">
              {coachText}
            </div>
          </div>

          <div className="rounded-[28px] bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-700/80 mitq-card p-5 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#20243A] dark:text-white">{instruction}</h1>
              <span className="shrink-0 text-xs font-bold text-[#777D91] dark:text-slate-400 tabular-nums rounded-full bg-[#F5F6FB] dark:bg-[#232845] px-2.5 py-1">
                {index + 1} / {sessionTasks.length}
              </span>
            </div>

            {/* Prompt area */}
            <div className="mt-5 sm:mt-7">
              {task.kind === 'meaning' && (
                <div className="flex flex-col items-center gap-3 py-4 sm:py-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-3 py-1 text-xs font-bold">
                    <img src={`/flags/${entry.flag}.svg`} alt="" className="w-5 h-3.5 rounded-[3px] object-cover" />
                    {entry.native}
                  </div>
                  <p className="text-4xl sm:text-5xl font-bold tracking-tight text-center text-[#20243A] dark:text-white" dir="auto">{task.word.text}</p>
                  <button
                    type="button"
                    onClick={() => speakText(task.word.text, locale)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F6FB] dark:bg-[#232845] px-4 py-2 text-sm font-semibold text-[#5C4ED1] dark:text-[#C9C2FF] hover:bg-[#EAE6FF] dark:hover:bg-[#2D3457] transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> {tr('Լսել', 'Послушать', 'Listen')}
                  </button>
                </div>
              )}

              {task.kind === 'listen' && (
                <div className="flex flex-col items-center gap-3 py-4 sm:py-6">
                  <button
                    type="button"
                    onClick={() => speakText(task.word.text, locale)}
                    aria-label={tr('Լսել բառը', 'Послушать слово', 'Play word audio')}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full hero-ai-gradient text-white flex items-center justify-center shadow-[0_18px_40px_-14px_rgba(117,102,232,0.8)] active:scale-95 transition cursor-pointer"
                  >
                    <Volume2 className="w-10 h-10 sm:w-11 sm:h-11" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(task.word.text, locale, 0.72)}
                    className="text-xs font-semibold text-[#777D91] dark:text-slate-400 hover:text-[#5C4ED1] dark:hover:text-[#C9C2FF] cursor-pointer"
                  >
                    {tr('Լսել ավելի դանդաղ', 'Прослушать медленнее', 'Play slowly')}
                  </button>
                </div>
              )}

              {task.kind === 'reverse' && (
                <div className="flex flex-col items-center gap-2 py-5 sm:py-7 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#777D91] dark:text-slate-400">
                    {tr('Թարգմանիր', 'Переведи на изучаемый язык', 'Say it in')} · {entry.native}
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20243A] dark:text-white">{task.prompt}</p>
                </div>
              )}

              {task.kind === 'write' && (
                <div className="flex flex-col items-center gap-2 py-4 sm:py-5 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F0EDFF] dark:bg-[#2E2855] text-[#5C4ED1] dark:text-[#D7D0FF] px-3 py-1 text-xs font-bold">
                    <Keyboard className="w-3.5 h-3.5" /> {entry.native}
                  </div>
                  <p className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20243A] dark:text-white">{task.prompt}</p>
                </div>
              )}

              {task.kind === 'order' && (
                <div className="flex flex-col items-center gap-2 py-2 sm:py-3 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#777D91] dark:text-slate-400">
                    {tr('Կառուցիր նախադասությունը', 'Составь предложение', 'Build the sentence')}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-[#20243A] dark:text-white">{task.hint}</p>
                </div>
              )}
            </div>

            {/* Answer area */}
            {(task.kind === 'meaning' || task.kind === 'reverse' || task.kind === 'listen') && (
              <div className="mt-5 grid sm:grid-cols-2 gap-2.5 sm:gap-3" dir="auto">
                {task.options.map((option, optionIndex) => {
                  const state = optionState(option);
                  return (
                    <button
                      key={`${option}-${optionIndex}`}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelected(option)}
                      className={`group flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 sm:py-4 text-left font-semibold text-[15px] sm:text-base transition-all duration-150 cursor-pointer disabled:cursor-default ${optionClasses[state]}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                          state === 'correct'
                            ? 'bg-[#22C55E] text-white'
                            : state === 'wrong'
                              ? 'bg-[#F43F5E] text-white'
                              : state === 'selected'
                                ? 'bg-[#7566E8] text-white'
                                : 'bg-[#F3F4F9] dark:bg-[#272D4A] text-[#6F758A] dark:text-slate-300'
                        }`}
                      >
                        {state === 'correct' ? <Check className="w-4 h-4" /> : state === 'wrong' ? <X className="w-4 h-4" /> : OPTION_LABELS[optionIndex]}
                      </span>
                      <span className="flex-1">{option}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {task.kind === 'write' && (
              <form
                className="mt-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (checked) next();
                  else check();
                }}
              >
                <input
                  ref={inputRef}
                  value={typed}
                  disabled={checked}
                  onChange={(event) => setTyped(event.target.value)}
                  placeholder={tr('Մուտքագրիր պատասխանը…', 'Введи ответ…', 'Type your answer…')}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  dir="auto"
                  className={`w-full rounded-2xl border-2 px-4 py-4 text-lg font-semibold bg-transparent outline-none transition ${
                    checked
                      ? wasCorrect
                        ? 'border-[#22C55E] text-[#15803D] dark:text-[#86EFAC] bg-[#ECFDF3] dark:bg-[#123326]'
                        : 'border-[#F43F5E] text-[#BE123C] dark:text-[#FDA4AF] bg-[#FFF1F2] dark:bg-[#3B1826]'
                      : 'border-[#E7E9F2] dark:border-slate-700 focus:border-[#7566E8] focus:ring-4 focus:ring-[#7566E8]/15 text-[#20243A] dark:text-white'
                  }`}
                />
                <p className="mt-2 text-xs text-[#777D91] dark:text-slate-400">
                  {tr('Մեծատառերը և կետադրությունը կարևոր չեն։', 'Регистр и знаки препинания не важны.', 'Capitalisation and punctuation don’t matter.')}
                </p>
              </form>
            )}

            {task.kind === 'order' && (
              <div className="mt-5 space-y-4">
                <div
                  className={`min-h-[64px] rounded-2xl border-2 border-dashed p-3 flex flex-wrap gap-2 items-center ${
                    checked
                      ? wasCorrect
                        ? 'border-[#22C55E] bg-[#ECFDF3] dark:bg-[#123326]'
                        : 'border-[#F43F5E] bg-[#FFF1F2] dark:bg-[#3B1826]'
                      : 'border-[#D9DCEA] dark:border-slate-600 bg-[#FAFAFD] dark:bg-[#1B2036]'
                  }`}
                  dir="auto"
                >
                  {parts.length === 0 && (
                    <span className="text-sm text-[#8B91A5] dark:text-slate-500 px-1">
                      {tr('Սեղմիր բառերին՝ նախադասությունը հավաքելու համար', 'Нажимай на слова, чтобы собрать предложение', 'Tap the words to build your sentence')}
                    </span>
                  )}
                  {parts.map((partIndex) => (
                    <button
                      key={`${partIndex}-${task.parts?.[partIndex]}`}
                      type="button"
                      disabled={checked}
                      onClick={() => removePart(partIndex)}
                      className="rounded-xl bg-white dark:bg-[#2A3152] border border-[#D9DCEA] dark:border-slate-600 px-3 py-2 text-sm font-semibold shadow-sm cursor-pointer disabled:cursor-default"
                    >
                      {task.parts?.[partIndex]}
                    </button>
                  ))}
                </div>
                {!checked && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2" dir="auto">
                      {task.parts?.map((part, partIndex) =>
                        parts.includes(partIndex) ? (
                          <span key={`${part}-${partIndex}`} className="rounded-xl border border-dashed border-[#D9DCEA] dark:border-slate-700 px-3 py-2 text-sm font-semibold text-transparent select-none">
                            {part}
                          </span>
                        ) : (
                          <button
                            key={`${part}-${partIndex}`}
                            type="button"
                            onClick={() => addPart(partIndex)}
                            className="rounded-xl bg-[#F3F4F9] dark:bg-[#252B47] hover:bg-[#E9E6FF] dark:hover:bg-[#303762] px-3 py-2 text-sm font-semibold text-[#20243A] dark:text-white transition cursor-pointer"
                          >
                            {part}
                          </button>
                        )
                      )}
                    </div>
                    {parts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setParts([])}
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#777D91] dark:text-slate-400 hover:text-[#5C4ED1] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> {tr('Մաքրել', 'Очистить', 'Clear')}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Feedback */}
            {checked && (
              <div
                className={`mt-5 rounded-2xl border p-4 flex items-start gap-3 animate-fade-up ${
                  wasCorrect
                    ? 'border-[#86EFAC] dark:border-[#166534] bg-[#F0FDF4] dark:bg-[#10291F]'
                    : almost
                      ? 'border-[#FDE68A] dark:border-[#854D0E] bg-[#FFFBEB] dark:bg-[#302713]'
                      : 'border-[#FDA4AF] dark:border-[#881337] bg-[#FFF1F2] dark:bg-[#34131F]'
                }`}
              >
                {wasCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className={`w-6 h-6 shrink-0 mt-0.5 ${almost ? 'text-[#D97706]' : 'text-[#E11D48]'}`} />
                )}
                <div className="min-w-0 flex-1">
                  <p className={`font-bold ${wasCorrect ? 'text-[#15803D] dark:text-[#86EFAC]' : almost ? 'text-[#B45309] dark:text-[#FCD34D]' : 'text-[#BE123C] dark:text-[#FDA4AF]'}`}>
                    {wasCorrect
                      ? tr('Ճիշտ է', 'Верно!', 'Correct!')
                      : almost
                        ? tr('Գրեթե ճիշտ է՝ ստուգիր ուղղագրությունը', 'Почти правильно — проверь написание', 'Almost — check the spelling')
                        : tr('Դեռ ոչ, բայց հիմա կհիշես', 'Не совсем — теперь ты запомнишь', 'Not quite — now you’ll remember')}
                  </p>
                  {!wasCorrect && (
                    <p className="mt-1 text-sm text-[#5A6075] dark:text-slate-300">
                      {tr('Ճիշտ պատասխան', 'Правильный ответ', 'Correct answer')}: <strong className="text-[#20243A] dark:text-white" dir="auto">{task.answer}</strong>
                    </p>
                  )}
                  {!wasCorrect && task.kind !== 'order' && (
                    <p className="mt-0.5 text-xs text-[#777D91] dark:text-slate-400" dir="auto">
                      {task.word.text} — {task.word.meaning[uiLanguage]}
                    </p>
                  )}
                </div>
                {task.kind !== 'order' && (
                  <button
                    type="button"
                    onClick={() => speakText(task.word.text, locale)}
                    aria-label={tr('Լսել', 'Послушать', 'Listen')}
                    className="w-9 h-9 rounded-xl bg-white/70 dark:bg-white/10 flex items-center justify-center text-[#5C4ED1] dark:text-[#C9C2FF] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </main>

        {/* Bottom action bar */}
        <footer className="sticky bottom-0 z-10 bg-mitq-canvas/95 backdrop-blur-md border-t border-[#ECEEF4]/80 dark:border-slate-800/70">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (checked) speakText(task.kind === 'order' ? task.answer : task.word.text, locale);
              }}
              disabled={!checked}
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#777D91] dark:text-slate-400 disabled:opacity-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> {tr('Լսել պատասխանը', 'Послушать ответ', 'Hear the answer')}
            </button>
            {!checked ? (
              <button
                type="button"
                disabled={!entered.trim()}
                onClick={check}
                className="ml-auto w-full sm:w-auto min-w-40 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] disabled:bg-[#C9C5EC] dark:disabled:bg-[#3A3F5C] disabled:cursor-not-allowed px-7 py-3.5 font-bold text-white shadow-[0_12px_24px_-12px_rgba(117,102,232,0.9)] transition cursor-pointer"
              >
                {tr('Ստուգել', 'Проверить', 'Check')}
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                className="ml-auto w-full sm:w-auto min-w-40 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7566E8] hover:bg-[#6253D4] px-7 py-3.5 font-bold text-white shadow-[0_12px_24px_-12px_rgba(117,102,232,0.9)] transition cursor-pointer"
              >
                {index + 1 < sessionTasks.length && hearts > 0 ? tr('Շարունակել', 'Продолжить', 'Continue') : tr('Տեսնել արդյունքը', 'Посмотреть результат', 'See results')}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
