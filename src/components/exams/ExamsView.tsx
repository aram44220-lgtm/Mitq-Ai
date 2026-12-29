import { Clock, Play, Star, Trophy } from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { EXAMS } from '../../data/exams';
import { getSubjectById } from '../../data/subjects';
import type { AppScreen, PersistedState } from '../../types/app';
import { getBestExamScore } from '../../utils/logic';
import { pickText } from '../../utils/localize';
import { SubjectIcon } from '../common/Icons';

interface ExamsViewProps {
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
}

export function ExamsView({ state, t, onNavigate }: ExamsViewProps) {
  const { language, theme } = state.settings;
  const totalTests = state.quizResults.length;
  const avgScore =
    totalTests > 0
      ? Math.round(state.quizResults.reduce((acc, r) => acc + r.percentage, 0) / totalTests)
      : 0;

  const dailyChallenge = EXAMS.find((e) => e.isDailyChallenge);
  const regularExams = EXAMS.filter((e) => !e.isDailyChallenge);

  const difficultyLabel = (d: 'easy' | 'medium' | 'hard') => {
    if (d === 'easy') return t.exams.difficultyEasy;
    if (d === 'hard') return t.exams.difficultyHard;
    return t.exams.difficultyMedium;
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight">
          {t.exams.title}
        </h1>
        <p className="text-sm text-[#6C7288] dark:text-slate-400 mt-1">
          {t.exams.subtitle}
        </p>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card">
          <p className="text-xs text-[#6F758A] dark:text-slate-400">{t.exams.testsCompleted}</p>
          <p className="text-2xl font-bold text-[#20243A] dark:text-white mt-1 tabular-nums">
            {totalTests}
          </p>
        </div>
        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card">
          <p className="text-xs text-[#6F758A] dark:text-slate-400">{t.exams.avgScore}</p>
          <p className="text-2xl font-bold text-[#7566E8] mt-1 tabular-nums">{avgScore}%</p>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card">
          <p className="text-xs text-[#6F758A] dark:text-slate-400">{t.exams.bestScore}</p>
          <p className="text-2xl font-bold text-[#18A058] mt-1 tabular-nums">
            {totalTests > 0 ? Math.max(...state.quizResults.map((r) => r.percentage)) : 0}%
          </p>
        </div>
      </div>

      {/* Featured Daily Challenge */}
      {dailyChallenge && (
        <section className="challenge-gold-gradient rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mitq-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FBC531] to-[#F0932B] flex items-center justify-center shadow-md shrink-0">
              <Star className="w-7 h-7 text-white fill-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#20243A] dark:text-[#FFF4DC]">
                {pickText(dailyChallenge.title, language)}
              </h2>
              <p className="text-xs sm:text-sm text-[#57492E] dark:text-[#E5D3AD] mt-0.5">
                {pickText(dailyChallenge.description, language)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'quiz', examId: dailyChallenge.id })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F5B82E] hover:bg-[#E5A71D] text-[#20243A] font-bold text-sm shadow-md transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t.exams.startTest}</span>
          </button>
        </section>
      )}

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {regularExams.map((exam) => {
          const subject = getSubjectById(exam.subjectId);
          const best = getBestExamScore(exam.id, state.quizResults);
          return (
            <div
              key={exam.id}
              className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        theme === 'dark' ? subject?.bgDark ?? '#262147' : subject?.bgLight ?? '#ECE7FE',
                    }}
                  >
                    <SubjectIcon
                      icon={subject?.icon ?? 'book-open'}
                      className="w-6 h-6"
                      color={subject?.accent ?? '#7566E8'}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#6F758A] dark:text-slate-400">
                    {difficultyLabel(exam.difficulty)}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#20243A] dark:text-white leading-snug">
                  {pickText(exam.title, language)}
                </h3>
                <p className="mt-1.5 text-xs text-[#6F758A] dark:text-slate-400 leading-relaxed">
                  {pickText(exam.description, language)}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#5A6075] dark:text-slate-300 tabular-nums">
                  <span>
                    {exam.questions.length} {t.exams.questionsCount}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {exam.durationMinutes} {t.common.minutes}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#18A058] dark:text-[#4ADE80]">
                    {best !== null ? `${t.exams.bestScore}: ${best}%` : t.exams.notAttempted}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ name: 'quiz', examId: exam.id })}
                className="w-full py-2.5 rounded-2xl bg-[#EEEAFE] dark:bg-[#2A2352] hover:bg-[#7566E8] hover:text-white text-[#5C4ED1] dark:text-[#CFC8FF] text-sm font-bold transition cursor-pointer"
              >
                {t.exams.startTest}
              </button>
            </div>
          );
        })}
      </div>

      {/* Previous Results */}
      {state.quizResults.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
            {t.exams.previousResults}
          </h2>
          <div className="space-y-2">
            {state.quizResults.slice(0, 5).map((res) => (
              <div
                key={res.id}
                className="bg-white dark:bg-[#171B2E] rounded-[18px] p-4 flex items-center justify-between gap-3 mitq-card"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#18A058] flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#20243A] dark:text-white truncate">
                      {res.examTitle}
                    </div>
                    <div className="text-xs text-[#6F758A] dark:text-slate-400 tabular-nums">
                      {res.correctCount}/{res.totalQuestions} · {getSubjectById(res.subjectId)?.title[language] ?? res.subjectId}
                    </div>
                  </div>
                </div>
                <span className="text-base font-bold text-[#7566E8] tabular-nums shrink-0">
                  {res.percentage}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
