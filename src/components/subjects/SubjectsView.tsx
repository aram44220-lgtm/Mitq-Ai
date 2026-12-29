import { useMemo, useState } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { getLessonsBySubject } from '../../data/lessons';
import { SUBJECTS } from '../../data/subjects';
import type { AppScreen, PersistedState, Subject } from '../../types/app';
import { calculateSubjectProgress } from '../../utils/logic';
import { SubjectIcon } from '../common/Icons';

interface SubjectsViewProps {
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
}

type CategoryFilter = 'all' | Subject['category'];

export function SubjectsView({ state, t, onNavigate }: SubjectsViewProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const { language, theme } = state.settings;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      const matchCat = filter === 'all' || s.category === filter;
      const matchQuery =
        q.length === 0 ||
        s.title.hy.toLowerCase().includes(q) ||
        s.title.ru.toLowerCase().includes(q) ||
        s.title.en.toLowerCase().includes(q) ||
        s.description[language].toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, filter, language]);

  const filterOptions: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t.subjects.filterAll },
    { key: 'stem', label: t.subjects.filterStem },
    { key: 'humanities', label: t.subjects.filterHumanities },
    { key: 'languages', label: t.subjects.filterLanguages },
  ];

  return (
    <div className="space-y-5 animate-fade-up">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight">
          {t.subjects.title}
        </h1>
        <p className="text-sm text-[#6C7288] dark:text-slate-400 mt-1">
          {t.subjects.subtitle}
        </p>
      </header>

      {/* Search & Filter Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#777D91] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.subjects.searchPlaceholder}
            aria-label={t.subjects.searchPlaceholder}
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#171B2E] border border-[#ECEEF4] dark:border-slate-800 text-sm text-[#20243A] dark:text-white placeholder:text-[#8E94A8] focus:outline-none focus:ring-2 focus:ring-[#7566E8] mitq-card"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.common.close}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-[#777D91] absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#171B2E] mitq-card overflow-x-auto">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setFilter(opt.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                filter === opt.key
                  ? 'bg-[#7566E8] text-white shadow-sm'
                  : 'text-[#5A6075] dark:text-slate-300 hover:bg-[#F3F4FA] dark:hover:bg-slate-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subjects Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#171B2E] rounded-[24px] p-12 text-center mitq-card">
          <p className="text-base font-bold text-[#20243A] dark:text-white">
            {t.subjects.noMatches}
          </p>
          <p className="text-sm text-[#777D91] mt-1">{t.common.emptySubtitle}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((subject) => {
            const subjectLessons = getLessonsBySubject(subject.id);
            const progress = calculateSubjectProgress(
              subject,
              subjectLessons,
              state.completedLessonIds
            );
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onNavigate({ name: 'subject', subjectId: subject.id })}
                className="text-left bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card hover:-translate-y-0.5 transition flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: theme === 'dark' ? subject.bgDark : subject.bgLight,
                    }}
                  >
                    <SubjectIcon icon={subject.icon} className="w-6 h-6" color={subject.accent} />
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#9AA0B4] shrink-0 mt-1" />
                </div>

                <div>
                  <h2 className="text-base font-bold text-[#20243A] dark:text-white">
                    {subject.title[language]}
                  </h2>
                  <p className="mt-1 text-xs text-[#6F758A] dark:text-slate-400 leading-relaxed line-clamp-2">
                    {subject.description[language]}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 tabular-nums">
                    <span className="text-[#6F758A] dark:text-slate-400">
                      {progress.completed} / {progress.total} {t.subjects.lessonsCount}
                    </span>
                    <span className="font-bold" style={{ color: subject.accent }}>
                      {progress.percentage}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#ECEEF6] dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progress.percentage}%`,
                        backgroundColor: subject.accent,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
