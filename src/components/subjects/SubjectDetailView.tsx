import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { getLessonsBySubject } from '../../data/lessons';
import { getSubjectReference } from '../../data/subjectReference';
import { getSubjectById } from '../../data/subjects';
import type { AppScreen, PersistedState } from '../../types/app';
import { calculateSubjectProgress } from '../../utils/logic';
import { pickText } from '../../utils/localize';
import { SubjectIcon } from '../common/Icons';
import { WolframSolverPanel } from './WolframSolverPanel';

interface SubjectDetailViewProps {
  subjectId: string;
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
}

export function SubjectDetailView({ subjectId, state, t, onNavigate }: SubjectDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'lessons' | 'reference' | 'solver'>('lessons');
  const subject = getSubjectById(subjectId);
  const { language, theme } = state.settings;

  if (!subject) {
    return (
      <div className="bg-white dark:bg-[#171B2E] rounded-[24px] p-8 text-center mitq-card">
        <p className="font-bold text-[#20243A] dark:text-white">{t.subjects.noMatches}</p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="mt-4 px-5 py-2.5 rounded-xl bg-[#7566E8] text-white text-sm font-semibold cursor-pointer"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  const lessons = getLessonsBySubject(subject.id);
  const reference = getSubjectReference(subject.id);
  const progress = calculateSubjectProgress(subject, lessons, state.completedLessonIds);

  // Group lessons by localized chapter label
  const chapters = Array.from(new Set(lessons.map((l) => pickText(l.chapter, language))));

  return (
    <div className="space-y-5 animate-fade-up">
      <button
        type="button"
        onClick={() => onNavigate({ name: 'subjects' })}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.subjects.title}</span>
      </button>

      {/* Hero Header Card */}
      <section
        className="rounded-[26px] p-6 mitq-card flex flex-col sm:flex-row sm:items-center gap-5"
        style={{ backgroundColor: theme === 'dark' ? subject.bgDark : subject.bgLight }}
      >
        <div className="w-16 h-16 rounded-2xl bg-white/80 dark:bg-black/25 flex items-center justify-center shadow-sm shrink-0">
          <SubjectIcon icon={subject.icon} className="w-8 h-8" color={subject.accent} />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white">
            {subject.title[language]}
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5166] dark:text-slate-200 max-w-2xl">
            {subject.description[language]}
          </p>
          <div className="mt-4 max-w-md">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5 tabular-nums text-[#363B50] dark:text-slate-200">
              <span>
                {progress.completed} / {progress.total} {t.subjects.lessonsCount}
              </span>
              <span>{progress.percentage}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/70 dark:bg-black/25 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress.percentage}%`, backgroundColor: subject.accent }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Underline Tabs: Lessons | Reference */}
      <div className="flex items-center gap-6 border-b border-[#E5E8F0] dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab('lessons')}
          className={`inline-flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'lessons'
              ? 'text-[#20243A] dark:text-white'
              : 'border-transparent text-[#6F758A] dark:text-slate-400 hover:text-[#20243A] dark:hover:text-white'
          }`}
          style={{ borderColor: activeTab === 'lessons' ? subject.accent : 'transparent' }}
        >
          <BookOpen className="w-4 h-4" />
          <span>{t.subjects.tabLessons}</span>
        </button>

        {reference && (
          <button
            type="button"
            onClick={() => setActiveTab('reference')}
            className={`inline-flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'reference'
                ? 'text-[#20243A] dark:text-white'
                : 'border-transparent text-[#6F758A] dark:text-slate-400 hover:text-[#20243A] dark:hover:text-white'
            }`}
            style={{ borderColor: activeTab === 'reference' ? subject.accent : 'transparent' }}
          >
            <BookMarked className="w-4 h-4" />
            <span>{t.subjects.tabReference}</span>
          </button>
        )}

        {subject.category === 'stem' && (
          <button
            type="button"
            onClick={() => setActiveTab('solver')}
            className={`inline-flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'solver'
                ? 'text-[#20243A] dark:text-white'
                : 'border-transparent text-[#6F758A] dark:text-slate-400 hover:text-[#20243A] dark:hover:text-white'
            }`}
            style={{ borderColor: activeTab === 'solver' ? subject.accent : 'transparent' }}
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.subjects.tabSolver}</span>
          </button>
        )}
      </div>

      {/* STEM solver tab (Wolfram|Alpha) */}
      {activeTab === 'solver' && subject.category === 'stem' && (
        <WolframSolverPanel accent={subject.accent} t={t} />
      )}

      {/* Lessons Tab */}
      {activeTab === 'lessons' && (
        <section className="space-y-4">
          {chapters.map((chapter) => {
            const chapterLessons = lessons.filter((l) => pickText(l.chapter, language) === chapter);
            return (
              <div key={chapter} className="space-y-2.5">
                <h2 className="text-sm font-bold text-[#5A6075] dark:text-slate-300 px-1">
                  {chapter}
                </h2>
                <div className="space-y-2.5">
                  {chapterLessons.map((lesson) => {
                    const isDone = state.completedLessonIds.includes(lesson.id);
                    const isSaved = state.bookmarkedLessonIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        disabled={lesson.locked}
                        onClick={() =>
                          onNavigate({
                            name: 'lesson',
                            lessonId: lesson.id,
                            subjectId: subject.id,
                          })
                        }
                        className={`w-full text-left bg-white dark:bg-[#171B2E] rounded-[20px] p-4 flex items-center gap-4 mitq-card transition ${
                          lesson.locked
                            ? 'opacity-65 cursor-not-allowed'
                            : 'hover:bg-[#FAF9FF] dark:hover:bg-[#1F243D] cursor-pointer'
                        }`}
                      >
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: isDone
                              ? '#E4F5E9'
                              : theme === 'dark'
                                ? subject.bgDark
                                : subject.bgLight,
                          }}
                        >
                          {lesson.locked ? (
                            <Lock className="w-5 h-5 text-[#777D91]" />
                          ) : isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-[#18A058]" />
                          ) : (
                            <PlayCircle className="w-5 h-5" style={{ color: subject.accent }} />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="text-sm sm:text-base font-bold text-[#20243A] dark:text-white truncate">
                            {pickText(lesson.title, language)}
                          </div>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#6F758A] dark:text-slate-400 tabular-nums">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              {lesson.durationMinutes} {t.common.minutes}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {lesson.locked
                                ? t.subjects.upcoming
                                : isDone
                                  ? t.common.completed
                                  : t.common.start}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isSaved && (
                            <Bookmark className="w-4 h-4 text-[#F5B82E] fill-[#F5B82E]" />
                          )}
                          {!lesson.locked && <ChevronRight className="w-5 h-5 text-[#9AA0B4]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Reference Handbook Tab */}
      {activeTab === 'reference' && reference && (
        <section className="space-y-6">
          <div className="border-l-2 pl-4 py-0.5" style={{ borderColor: subject.accent }}>
            <p className="text-sm sm:text-base text-[#383E54] dark:text-slate-200 leading-relaxed">
              {reference.intro[language]}
            </p>
          </div>

          {reference.sections.map((sec) => (
            <article
              key={sec.id}
              className="bg-white dark:bg-[#171B2E] rounded-[22px] p-5 sm:p-6 mitq-card space-y-4"
            >
              <div>
                <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
                  {sec.title[language]}
                </h2>
                <p className="mt-1 text-sm text-[#5A6075] dark:text-slate-300 leading-relaxed">
                  {sec.summary[language]}
                </p>
              </div>

              {sec.formulas && sec.formulas.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6F758A] dark:text-slate-400">
                    {t.subjects.formulasTableLabel}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {sec.formulas.map((f, i) => (
                      <div
                        key={i}
                        className="font-mono text-xs sm:text-sm font-semibold text-[#1E2236] dark:text-slate-100 bg-[#F4F5FA] dark:bg-[#121626] px-4 py-2.5 rounded-xl overflow-x-auto"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sec.points && sec.points[language].length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6F758A] dark:text-slate-400">
                    {t.subjects.keyFactsLabel}
                  </div>
                  <ul className="space-y-2">
                    {sec.points[language].map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#383E54] dark:text-slate-200 leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: subject.accent }}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {sec.rows && sec.rows.length > 0 && (
                <div className="overflow-x-auto -mx-2 px-2">
                  <table className="w-full text-left border-collapse min-w-[360px]">
                    <tbody>
                      {sec.rows.map((row, i) => (
                        <tr
                          key={i}
                          className="border-t border-[#ECEEF4] dark:border-slate-800 first:border-t-0"
                        >
                          <td className="py-2.5 pr-4 align-top text-sm font-semibold text-[#20243A] dark:text-white whitespace-nowrap">
                            {pickText(row.term, language)}
                          </td>
                          <td className="py-2.5 pr-3 align-top text-sm text-[#4D536B] dark:text-slate-300">
                            {pickText(row.detail, language)}
                          </td>
                          {row.example && (
                            <td className="py-2.5 align-top font-mono text-xs text-[#5C4ED1] dark:text-[#C2B5FF] whitespace-nowrap text-right">
                              {row.example}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
