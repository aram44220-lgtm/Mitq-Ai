import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { getExamById } from '../../data/exams';
import type { AppScreen, Language, QuizResult } from '../../types/app';
import { formatTimerSeconds, gradeQuiz } from '../../utils/logic';
import { pickText } from '../../utils/localize';

interface QuizRunnerProps {
  examId: string;
  language: Language;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onSaveResult: (result: QuizResult) => void;
}

type QuizPhase = 'intro' | 'active' | 'results';

type AnswerFeedback = {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
};

export function QuizRunner({ examId, language, t, onNavigate, onSaveResult }: QuizRunnerProps) {
  const exam = getExamById(examId);
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState((exam?.durationMinutes ?? 5) * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [answerFeedback, setAnswerFeedback] = useState<AnswerFeedback | null>(null);
  const [isAdvancing, setIsAdvancing] = useState(false);

  useEffect(() => {
    if (phase !== 'active' || !exam) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, exam]);

  useEffect(() => {
    if (phase === 'active' && secondsLeft === 0 && exam) {
      finishQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  if (!exam) {
    return (
      <div className="bg-white dark:bg-[#171B2E] rounded-[24px] p-8 text-center mitq-card">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams' })}
          className="px-5 py-2.5 rounded-xl bg-[#7566E8] text-white text-sm font-semibold cursor-pointer"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  const finishQuiz = (finalAnswers: Record<string, number> = answers) => {
    const graded = gradeQuiz(exam, finalAnswers);
    onSaveResult({
      id: `qr-${Date.now()}`,
      examId: exam.id,
      examTitle: pickText(exam.title, language),
      examTitleI18n: typeof exam.title === 'string' ? undefined : exam.title,
      subjectId: exam.subjectId,
      correctCount: graded.correctCount,
      totalQuestions: graded.totalQuestions,
      percentage: graded.percentage,
      timeSpentSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
      answers: finalAnswers,
    });
    setPhase('results');
  };

  const restartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setSecondsLeft(exam.durationMinutes * 60);
    setAnswerFeedback(null);
    setIsAdvancing(false);
    setPhase('active');
  };

  const handleAnswer = (questionId: string, selectedIndex: number) => {
    if (isAdvancing || answers[questionId] !== undefined) return;
    const currentQuestion = exam.questions[currentIndex];
    const correct = selectedIndex === currentQuestion.correctIndex;
    setAnswers((prev) => ({ ...prev, [questionId]: selectedIndex }));
    setAnswerFeedback({ questionId, selectedIndex, correct });
    setIsAdvancing(true);

    window.setTimeout(() => {
      setAnswerFeedback(null);
      setIsAdvancing(false);
      if (currentIndex < exam.questions.length - 1) {
        setCurrentIndex((index) => index + 1);
      } else {
        finishQuiz({ ...answers, [questionId]: selectedIndex });
      }
    }, 720);
  };

  if (phase === 'intro') {
    return (
      <div className="max-w-xl mx-auto space-y-5 animate-fade-up">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.nav.exams}</span>
        </button>

        <div className="bg-white dark:bg-[#171B2E] rounded-[28px] p-7 mitq-card text-center space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-[#FFF3D6] dark:bg-[#3A2F18] flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 text-[#F5A623]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#20243A] dark:text-white">
              {pickText(exam.title, language)}
            </h1>
            <p className="mt-2 text-sm text-[#6F758A] dark:text-slate-400 leading-relaxed">
              {pickText(exam.description, language)}
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 text-sm font-semibold text-[#5A6075] dark:text-slate-300 tabular-nums">
            <span>
              {exam.questions.length} {t.exams.questionsCount}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#7566E8]" />
              {exam.durationMinutes} {t.common.minutes}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPhase('active')}
            className="w-full py-3.5 rounded-2xl bg-[#7566E8] hover:bg-[#5C4ED1] text-white font-bold text-sm shadow-lg shadow-[#7566E8]/25 transition cursor-pointer"
          >
            {t.exams.startTest}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const graded = gradeQuiz(exam, answers);
    return (
      <div className="max-w-2xl mx-auto space-y-5 animate-fade-up">
        <div className="bg-white dark:bg-[#171B2E] rounded-[28px] p-6 sm:p-8 mitq-card text-center">
          <div className="w-16 h-16 rounded-full bg-[#EEEAFE] dark:bg-[#2A2352] flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 text-[#7566E8]" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#20243A] dark:text-white">
            {t.exams.resultsTitle}
          </h1>
          <div className="mt-3 text-5xl font-bold text-[#7566E8] tabular-nums">
            {graded.percentage}%
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-[#E4F5E9] dark:bg-[#1B3A26] p-3">
              <div className="text-lg font-bold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                {graded.correctCount}
              </div>
              <div className="text-xs text-[#2F6A44] dark:text-[#86EFAC]">
                {t.exams.correctLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FCE8EF] dark:bg-[#422031] p-3">
              <div className="text-lg font-bold text-[#C81E52] dark:text-[#FDA4AF] tabular-nums">
                {graded.incorrectCount}
              </div>
              <div className="text-xs text-[#9D264A] dark:text-[#FECDD3]">
                {t.exams.incorrectLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-[#E8F2FF] dark:bg-[#1C2E4A] p-3">
              <div className="text-lg font-bold text-[#2563EB] dark:text-[#93C5FD] tabular-nums">
                {formatTimerSeconds(elapsedSeconds)}
              </div>
              <div className="text-xs text-[#315599] dark:text-[#BFDBFE]">
                {t.exams.timeSpentLabel}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={restartQuiz}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#7566E8] hover:bg-[#5C4ED1] text-white font-bold text-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.common.retry}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'exams' })}
              className="flex-1 py-3 rounded-2xl bg-[#F3F4F9] dark:bg-[#222742] text-[#20243A] dark:text-white font-bold text-sm transition cursor-pointer"
            >
              {t.nav.exams}
            </button>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
            {t.exams.explanationsTitle}
          </h2>
          {graded.breakdown.map((item, idx) => (
            <div
              key={item.question.id}
              className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 sm:p-5 mitq-card space-y-2"
            >
              <div className="flex items-start gap-2.5">
                {item.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#18A058] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-bold text-[#20243A] dark:text-white">
                    {idx + 1}. {pickText(item.question.question, language)}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#18A058] dark:text-[#4ADE80]">
                    {pickText(item.question.options[item.question.correctIndex], language)}
                  </p>
                  <p className="mt-1.5 text-xs text-[#6F758A] dark:text-slate-300 leading-relaxed">
                    {pickText(item.question.explanation, language)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  const question = exam.questions[currentIndex];
  const selected = answers[question.id];
  const progressPct = ((currentIndex + 1) / exam.questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-[#20243A] dark:text-white tabular-nums">
          {t.exams.questionProgress} {currentIndex + 1} / {exam.questions.length}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#171B2E] text-xs font-bold text-[#7566E8] mitq-card tabular-nums">
          <Clock className="w-3.5 h-3.5" />
          {formatTimerSeconds(secondsLeft)}
        </span>
      </div>

      <div className="h-2 rounded-full bg-[#ECEEF6] dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#7566E8] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="bg-white dark:bg-[#171B2E] rounded-[26px] p-6 sm:p-7 mitq-card space-y-5">
        <h2 className="text-lg sm:text-xl font-bold text-[#20243A] dark:text-white leading-snug">
          {pickText(question.question, language)}
        </h2>

        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const isChosen = selected === idx;
            const isCorrect = idx === question.correctIndex;
            const feedbackForThisQuestion = answerFeedback?.questionId === question.id;
            const showCorrect = feedbackForThisQuestion && isCorrect;
            const showWrong = feedbackForThisQuestion && isChosen && !isCorrect;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(question.id, idx)}
                disabled={isAdvancing || selected !== undefined}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold transition flex items-center gap-3 cursor-pointer disabled:cursor-default ${
                  showWrong
                    ? 'border-[#E11D48] bg-[#FCE8EF] dark:bg-[#3A1B27] text-[#9F1239] dark:text-[#FECDD3]'
                    : showCorrect
                      ? 'border-[#18A058] bg-[#E4F5E9] dark:bg-[#173022] text-[#14532D] dark:text-[#BBF7D0]'
                      : isChosen
                    ? 'border-[#7566E8] bg-[#F3F0FF] dark:bg-[#2A2352] text-[#5243C8] dark:text-white'
                    : 'border-[#ECEEF4] dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#1E233A] text-[#20243A] dark:text-slate-200 hover:border-[#7566E8]/40'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 ${
                    showWrong
                      ? 'bg-[#E11D48] text-white'
                      : showCorrect
                        ? 'bg-[#18A058] text-white'
                        : isChosen
                      ? 'bg-[#7566E8] text-white'
                      : 'bg-white dark:bg-[#171B2E] text-[#6F758A]'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{pickText(opt, language)}</span>
              </button>
            );
          })}
        </div>

        {answerFeedback?.questionId === question.id && (
          <div
            role="status"
            className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
              answerFeedback.correct
                ? 'bg-[#E4F5E9] text-[#15803D] dark:bg-[#173022] dark:text-[#86EFAC]'
                : 'bg-[#FCE8EF] text-[#B4234B] dark:bg-[#3A1B27] dark:text-[#FDA4AF]'
            }`}
          >
            {answerFeedback.correct
              ? t.exams.correctLabel
              : `${t.exams.incorrectLabel} · ${pickText(question.options[question.correctIndex], language)}`}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIndex === 0 || isAdvancing}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#171B2E] text-sm font-semibold text-[#5A6075] dark:text-slate-300 disabled:opacity-40 mitq-card cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.back}</span>
        </button>

        {currentIndex < exam.questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => i + 1)}
            disabled={isAdvancing || selected === undefined}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7566E8] hover:bg-[#5C4ED1] text-white text-sm font-bold shadow-lg shadow-[#7566E8]/25 transition cursor-pointer"
          >
            <span>{t.common.next}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => finishQuiz()}
            disabled={isAdvancing || selected === undefined}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#18A058] hover:bg-[#148A4B] text-white text-sm font-bold shadow-lg transition cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t.exams.finishTest}</span>
          </button>
        )}
      </div>
    </div>
  );
}
