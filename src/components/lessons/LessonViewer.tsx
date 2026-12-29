import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Lightbulb,
  MessageCircle,
} from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { getLessonById, getLessonsBySubject } from '../../data/lessons';
import { getSubjectById } from '../../data/subjects';
import type { AppScreen, PersistedState } from '../../types/app';
import { pickText } from '../../utils/localize';

interface LessonViewerProps {
  lessonId: string;
  subjectId: string;
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onCompleteLesson: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
}

export function LessonViewer({
  lessonId,
  subjectId,
  state,
  t,
  onNavigate,
  onCompleteLesson,
  onToggleBookmark,
}: LessonViewerProps) {
  const lesson = getLessonById(lessonId);
  const subject = getSubjectById(subjectId);
  const allLessons = getLessonsBySubject(subjectId).filter((l) => !l.locked);
  const { language } = state.settings;

  if (!lesson || !subject) {
    return (
      <div className="bg-white dark:bg-[#171B2E] rounded-[24px] p-8 text-center mitq-card">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="px-5 py-2.5 rounded-xl bg-[#7566E8] text-white text-sm font-semibold cursor-pointer"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  const currentIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const isCompleted = state.completedLessonIds.includes(lesson.id);
  const isBookmarked = state.bookmarkedLessonIds.includes(lesson.id);

  return (
    <div className="space-y-5 max-w-3xl mx-auto animate-fade-up">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject', subjectId: subject.id })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{subject.title[language]}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleBookmark(lesson.id)}
          aria-label={isBookmarked ? t.subjects.bookmarkRemoved : t.subjects.bookmarkSaved}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            isBookmarked
              ? 'bg-[#FFF3D6] dark:bg-[#3A2F18] text-[#C68400] dark:text-[#F8CC5B]'
              : 'bg-white dark:bg-[#171B2E] text-[#5A6075] dark:text-slate-300 mitq-card'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          <span>{t.subjects.bookmarked}</span>
        </button>
      </div>

      {/* Lesson Card */}
      <article className="bg-white dark:bg-[#171B2E] rounded-[26px] p-6 sm:p-8 mitq-card space-y-6">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6F758A] dark:text-slate-400">
            <span>{pickText(lesson.chapter, language)}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {lesson.durationMinutes} {t.common.minutes}
            </span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white leading-tight">
            {pickText(lesson.title, language)}
          </h1>
        </header>

        {/* Explanation */}
        <div className="space-y-3">
          {lesson.explanation.map((para, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-base leading-relaxed text-[#383E54] dark:text-slate-200"
            >
              {pickText(para, language)}
            </p>
          ))}
        </div>

        {/* Formulas */}
        {lesson.formulas && lesson.formulas.length > 0 && (
          <section className="rounded-2xl bg-[#F4F2FF] dark:bg-[#241F46] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[#5C4ED1] dark:text-[#CFC8FF]">
              {t.subjects.formulas}
            </h2>
            <div className="space-y-2">
              {lesson.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="font-mono text-sm sm:text-base font-semibold text-[#20243A] dark:text-white bg-white/80 dark:bg-[#1A1634] px-4 py-2.5 rounded-xl"
                >
                  {f}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Concepts */}
        <section className="space-y-2.5">
          <h2 className="text-base font-bold text-[#20243A] dark:text-white">
            {t.subjects.keyConcepts}
          </h2>
          <ul className="space-y-2">
            {lesson.keyConcepts.map((concept, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#3E445C] dark:text-slate-200"
              >
                <span className="w-5 h-5 rounded-full bg-[#EEEAFE] dark:bg-[#2A2352] text-[#6B5CE7] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <span>{pickText(concept, language)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Worked Examples */}
        {lesson.examples.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base font-bold text-[#20243A] dark:text-white">
              {t.subjects.examples}
            </h2>
            {lesson.examples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#F7F8FC] dark:bg-[#1E233A] p-4 sm:p-5 space-y-2"
              >
                <div className="text-sm font-bold text-[#20243A] dark:text-white">
                  {pickText(ex.title, language)}
                </div>
                <p className="text-sm text-[#4D536B] dark:text-slate-300">{pickText(ex.problem, language)}</p>
                <p className="text-sm font-semibold text-[#18A058] dark:text-[#4ADE80] pt-1 border-t border-[#E6E9F2] dark:border-slate-700">
                  {pickText(ex.solution, language)}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Summary */}
        <section className="rounded-2xl bg-[#FFF6DF] dark:bg-[#3A2F18] p-4 sm:p-5 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#D99116] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs font-bold text-[#9A6500] dark:text-[#F8CC5B] mb-1">
              {t.subjects.summary}
            </h2>
            <p className="text-sm text-[#4A3B1B] dark:text-[#F1E2BD] leading-relaxed">
              {pickText(lesson.summary, language)}
            </p>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => onCompleteLesson(lesson.id)}
            className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm font-bold transition cursor-pointer ${
              isCompleted
                ? 'bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#15803D] dark:text-[#4ADE80]'
                : 'bg-[#7566E8] hover:bg-[#5C4ED1] text-white shadow-lg shadow-[#7566E8]/25 active:scale-[0.98]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{isCompleted ? t.subjects.lessonCompleted : t.subjects.completeLesson}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'ai',
                initialPrompt:
                  language === 'ru'
                    ? `Объясни тему «${pickText(lesson.title, language)}» на простом примере`
                    : language === 'en'
                      ? `Explain "${pickText(lesson.title, language)}" with a simple example`
                      : `Բացատրի՛ր «${pickText(lesson.title, language)}» թեման ավելի պարզ օրինակով`,
              })
            }
            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm font-bold bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF] hover:opacity-90 transition cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.subjects.askAiAboutLesson}</span>
          </button>
        </div>
      </article>

      {/* Previous / Next Navigation */}
      <div className="flex items-center justify-between gap-3">
        {prevLesson ? (
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'lesson', lessonId: prevLesson.id, subjectId: subject.id })
            }
            className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#171B2E] text-sm font-semibold text-[#20243A] dark:text-white mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1F243D] transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="truncate max-w-[140px] sm:max-w-[200px]">{t.subjects.prevLesson}</span>
          </button>
        ) : (
          <div />
        )}

        {nextLesson && (
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'lesson', lessonId: nextLesson.id, subjectId: subject.id })
            }
            className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#171B2E] text-sm font-semibold text-[#20243A] dark:text-white mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1F243D] transition cursor-pointer"
          >
            <span className="truncate max-w-[140px] sm:max-w-[200px]">{t.subjects.nextLesson}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
