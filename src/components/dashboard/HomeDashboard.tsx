import {
  ArrowRight,
  BarChart3,
  Bell,
  BookCopy,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Clock,
  Code2,
  Flame,
  History,
  Layers,
  MessageCircle,
  Star,
  Trophy,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import type { Translations } from '../../constants/i18n';
import { getLessonsBySubject } from '../../data/lessons';
import { SUBJECTS } from '../../data/subjects';
import type { AppScreen, PersistedState } from '../../types/app';
import {
  calculateDailyProgress,
  calculateSubjectProgress,
  formatStudyTime,
} from '../../utils/logic';
import { SubjectIcon } from '../common/Icons';
import { SafeImage } from '../common/SafeImage';
import { PWAInstallButton } from '../common/PWAWidgets';

interface HomeDashboardProps {
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onOpenNotifications: () => void;
}

export function HomeDashboard({
  state,
  t,
  onNavigate,
  onOpenNotifications,
}: HomeDashboardProps) {
  const { language, theme } = state.settings;
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const completedTodayCount = state.completedLessonIds.length;
  const hasDailyProgress =
    completedTodayCount > 0 || state.profile.studyMinutesToday > 0 || state.profile.streakDays > 0;
  const dailyPercent = calculateDailyProgress(
    completedTodayCount,
    state.profile.dailyGoalLessons,
    state.profile.studyMinutesToday,
    state.profile.dailyGoalMinutes
  );

  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (dailyPercent / 100) * ringCircumference;

  const featuredSubjects = SUBJECTS.filter((s) => s.featuredOnHome);
  const recentItems = state.recentActivities.slice(0, 4);
  const pendingHomeworkCount = state.homeworkTasks.filter((hw) => !hw.completed).length;

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Top Header matching reference screenshot */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <SafeImage
            src={APP_ASSETS.brainLogo}
            alt="Mitq AI"
            className="w-11 h-11 rounded-2xl object-contain bg-white shadow-sm lg:hidden shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 lg:hidden">
              <span className="text-lg font-bold tracking-tight text-[#20243A] dark:text-white leading-none">
                {t.appName}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight truncate hidden lg:block">
              {t.home.greetingPrefix} {state.profile.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#6C7288] dark:text-slate-400 truncate mt-0.5 hidden lg:block">
              {t.home.greetingSubtitle}
            </p>
            {t.appSubtitle !== t.appName && (
              <p className="text-xs text-[#6C7288] dark:text-slate-400 lg:hidden">
                {t.appSubtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="lg:hidden">
            <PWAInstallButton t={t} compact />
          </div>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={t.notifications.title}
            className="relative w-11 h-11 rounded-2xl bg-white dark:bg-[#191D32] mitq-card flex items-center justify-center text-[#20243A] dark:text-white hover:bg-[#F5F4FF] dark:hover:bg-[#232845] transition cursor-pointer"
          >
            <Bell className="w-5 h-5" strokeWidth={2.1} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#EF4444] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'profile' })}
            aria-label={t.nav.profile}
            className="w-11 h-11 rounded-full p-0.5 bg-gradient-to-br from-[#7566E8] to-[#5B9BEE] shadow-md cursor-pointer active:scale-95 transition"
          >
            <SafeImage
              src={APP_ASSETS.studentAvatar}
              alt={state.profile.name}
              className="w-full h-full rounded-full object-cover bg-white"
            />
          </button>
        </div>
      </header>

      {/* Mobile Greeting */}
      <div className="lg:hidden">
        <h1 className="text-[24px] font-bold text-[#20243A] dark:text-white tracking-tight leading-snug">
          {t.home.greetingPrefix} {state.profile.name}
        </h1>
        <p className="text-sm text-[#5E647A] dark:text-slate-400 mt-0.5">
          {t.home.greetingSubtitle}
        </p>
      </div>

      {/* Desktop 2-column Hero + Daily Progress Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main AI Hero Card */}
        <section
          className={`${
            hasDailyProgress ? 'lg:col-span-7' : 'lg:col-span-12'
          } hero-ai-gradient rounded-[26px] p-4 sm:p-6 text-white relative overflow-hidden mitq-card flex items-center justify-between gap-2 sm:gap-4 min-h-[168px] sm:min-h-[188px]`}
        >
          {/* Soft ambient backdrop image blend */}
          <img
            src={APP_ASSETS.araratWelcome}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-[0.09] mix-blend-luminosity"
          />

          <div className="relative z-10 flex-1 min-w-0">
            <h2 className="text-[19px] sm:text-2xl font-bold tracking-tight leading-snug whitespace-nowrap sm:whitespace-normal">
              {t.home.aiCardTitle}
            </h2>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-white/90 leading-relaxed max-w-md">
              {t.home.aiCardSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'ai' })}
              className="mt-4 sm:mt-5 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white text-[#5243C8] font-bold text-xs sm:text-sm shadow-lg shadow-black/15 hover:bg-[#F5F3FF] active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-[#7566E8]/15" strokeWidth={2.3} />
              <span>{t.home.aiCardCta}</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>

          <div className="relative z-10 w-28 h-28 sm:w-44 sm:h-44 shrink-0 -mr-2 sm:-mr-1 [mask-image:radial-gradient(ellipse_at_center,black_54%,transparent_94%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_54%,transparent_94%)]">
            <SafeImage
              src={APP_ASSETS.robotMascot}
              alt="Mitq AI mascot reading a book"
              className="w-full h-full object-cover scale-115"
            />
          </div>
        </section>

        {/* Daily Progress Card — hidden completely until the student has real progress */}
        {hasDailyProgress && (
        <section className="lg:col-span-5 bg-white dark:bg-[#171B2E] rounded-[26px] p-5 sm:p-6 mitq-card flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="w-5 h-5 text-[#6B5CE7]" strokeWidth={2.4} />
              <h2 className="text-base sm:text-lg font-bold text-[#20243A] dark:text-white">
                {t.home.dailyProgressTitle}
              </h2>
            </div>
            <span className="text-sm font-bold text-[#5C4ED1] dark:text-[#CFC8FF] bg-[#EEEAFE] dark:bg-[#2A2352] px-3 py-1 rounded-full tabular-nums">
              {dailyPercent}%
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            {/* Circular Progress Ring with Trophy */}
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  stroke={theme === 'dark' ? '#2B3152' : '#ECEEF6'}
                  strokeWidth="8"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  stroke="#7566E8"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <Trophy className="absolute w-8 h-8 text-[#F5A623] fill-[#FBD36B]" strokeWidth={1.8} />
            </div>

            {/* 3 Metric Columns */}
            <div className="flex-1 grid grid-cols-3 divide-x divide-[#ECEEF4] dark:divide-slate-800 text-center">
              <div className="px-1">
                <BookOpen className="w-5 h-5 mx-auto text-[#5B8DEF] mb-1" />
                <div className="text-sm font-bold text-[#20243A] dark:text-white tabular-nums">
                  {completedTodayCount} / {state.profile.dailyGoalLessons}
                </div>
                <div className="text-[11px] text-[#777D91] dark:text-slate-400 leading-tight mt-0.5">
                  {t.home.lessonsLabel}
                </div>
              </div>
              <div className="px-1">
                <Clock className="w-5 h-5 mx-auto text-[#5B9BEE] mb-1" />
                <div className="text-sm font-bold text-[#20243A] dark:text-white tabular-nums">
                  {formatStudyTime(state.profile.studyMinutesToday, t.common.hours, t.common.minutes)}
                </div>
                <div className="text-[11px] text-[#777D91] dark:text-slate-400 leading-tight mt-0.5">
                  {t.home.studyTimeLabel}
                </div>
              </div>
              <div className="px-1">
                <Flame className="w-5 h-5 mx-auto text-[#F97316] fill-[#FDBA74] mb-1" />
                <div className="text-sm font-bold text-[#20243A] dark:text-white tabular-nums">
                  {state.profile.streakDays} {t.common.days}
                </div>
                <div className="text-[11px] text-[#777D91] dark:text-slate-400 leading-tight mt-0.5">
                  {t.home.streakLabel}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2 w-full rounded-full bg-[#ECEEF6] dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6B5CE7] to-[#8E7BFF] transition-all duration-500"
              style={{ width: `${dailyPercent}%` }}
            />
          </div>
        </section>
        )}
      </div>

      {/* Subjects Section (4 columns x 2 rows on mobile matching the reference mockup!) */}
      <section>
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#6B5CE7]" strokeWidth={2.3} />
            <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
              {t.home.subjectsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'subjects' })}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#6B5CE7] transition cursor-pointer"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {featuredSubjects.map((subject) => {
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
                className="rounded-[18px] sm:rounded-[20px] px-0.5 sm:px-2.5 py-2.5 sm:py-4 text-center flex flex-col items-center justify-center gap-1 sm:gap-1.5 transition-transform hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer mitq-card min-w-0"
                style={{
                  backgroundColor: theme === 'dark' ? subject.bgDark : subject.bgLight,
                }}
              >
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center">
                  <SubjectIcon icon={subject.icon} className="w-5 h-5 sm:w-6 sm:h-6" color={subject.accent} />
                </div>
                <div className="text-[8px] sm:text-xs font-bold tracking-[-0.04em] sm:tracking-normal text-[#20243A] dark:text-white leading-tight line-clamp-2 sm:line-clamp-1 w-full">
                  {subject.title[language]}
                </div>
                {progress.percentage > 0 && (
                  <div className="text-[10.5px] sm:text-xs font-bold tabular-nums text-[#3E445C] dark:text-slate-200">
                    {progress.percentage}%
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Challenge Banner */}
      <section className="challenge-gold-gradient rounded-[24px] p-4 sm:p-5 flex items-center justify-between gap-4 mitq-card">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FBC531] to-[#F0932B] flex items-center justify-center shadow-md shadow-[#F5A623]/30 shrink-0">
            <Star className="w-7 h-7 text-white fill-white" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#20243A] dark:text-[#FFF4DC] leading-tight">
              {t.home.dailyChallengeTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#57492E] dark:text-[#E5D3AD] mt-0.5 leading-snug">
              {t.home.dailyChallengeSubtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'quiz', examId: 'daily-challenge' })}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5B82E] hover:bg-[#E7A61C] text-[#20243A] font-bold text-sm shadow-md shadow-[#F5B82E]/30 active:scale-[0.98] transition cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>{t.common.start}</span>
          <ChevronRight className="w-4 h-4" strokeWidth={2.6} />
        </button>
      </section>

      {/* Bottom Split: Recent Activity (only when real activity exists) + Quick Study Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {recentItems.length > 0 && (
          <section className="lg:col-span-7">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#20243A] dark:text-white" strokeWidth={2.2} />
                <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
                  {t.home.recentActivityTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'exams' })}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#6B5CE7] transition cursor-pointer"
              >
                <span>{t.common.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {recentItems.map((item) => {
                const isLesson = item.type === 'lesson';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (isLesson && item.targetId) {
                        onNavigate({
                          name: 'lesson',
                          lessonId: item.targetId,
                          subjectId: item.subjectId,
                        });
                      } else if (item.type === 'quiz' && item.targetId) {
                        onNavigate({ name: 'quiz', examId: item.targetId });
                      } else {
                        onNavigate({ name: 'subjects' });
                      }
                    }}
                    className="w-full text-left bg-white dark:bg-[#171B2E] rounded-[20px] p-3.5 sm:p-4 flex items-center gap-3.5 mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1E233A] transition cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        isLesson
                          ? 'bg-[#ECE7FE] dark:bg-[#2A2352] text-[#6B5CE7]'
                          : 'bg-[#FCE6EF] dark:bg-[#422031] text-[#DF4F84]'
                      }`}
                    >
                      {isLesson ? (
                        <BookOpen className="w-5 h-5" />
                      ) : (
                        <CheckSquare className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#20243A] dark:text-white truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#6F758A] dark:text-slate-400 truncate mt-0.5 tabular-nums">
                        {item.subtitle}
                      </div>
                    </div>
                    {isLesson ? (
                      <CheckCircle2 className="w-6 h-6 text-[#18A058] fill-[#E1F5E8] shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#777D91] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Quick Tools: Programming & Homework */}
        <section className={recentItems.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'}>
          <div className="flex items-center gap-2 mb-3">
            <BookCopy className="w-5 h-5 text-[#5B9BEE]" strokeWidth={2.2} />
            <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
              {t.home.quickToolsTitle}
            </h2>
          </div>

          <div
            className={
              recentItems.length > 0
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5'
                : 'grid grid-cols-1 sm:grid-cols-3 gap-3'
            }
          >
            <button
              type="button"
              onClick={() => onNavigate({ name: 'programming' })}
              className="w-full text-left bg-white dark:bg-[#171B2E] rounded-[20px] p-4 flex items-center gap-3.5 mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1E233A] transition cursor-pointer"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#181D31] text-[#C2B5FF] flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#20243A] dark:text-white">
                  {t.nav.programming}
                </div>
                <div className="text-xs text-[#6F758A] dark:text-slate-400 truncate mt-0.5">
                  {t.home.programmingSubtitle}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#777D91] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ name: 'homework' })}
              className="w-full text-left bg-white dark:bg-[#171B2E] rounded-[20px] p-4 flex items-center gap-3.5 mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1E233A] transition cursor-pointer"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#18A058] flex items-center justify-center shrink-0">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#20243A] dark:text-white">
                  {t.nav.homework}
                </div>
                <div className="text-xs text-[#6F758A] dark:text-slate-400 truncate mt-0.5">
                  {t.home.homeworkSubtitle}
                  {pendingHomeworkCount > 0 && (
                    <>
                      {' '}
                      · <span className="tabular-nums font-semibold">{pendingHomeworkCount}</span>
                    </>
                  )}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#777D91] shrink-0" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
