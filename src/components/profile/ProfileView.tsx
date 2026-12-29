import { useState } from 'react';
import { Award, BookOpen, Check, Clock, Flame, LogOut, Mail, Pencil, Settings, Trophy } from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import { GRADE_LABELS, LANGUAGE_OPTIONS, type Translations } from '../../constants/i18n';
import type { AppScreen, GradeLevel, PersistedState } from '../../types/app';
import { formatStudyTime } from '../../utils/logic';
import { SafeImage } from '../common/SafeImage';

interface ProfileViewProps {
  state: PersistedState;
  t: Translations;
  userEmail?: string;
  onNavigate: (screen: AppScreen) => void;
  onUpdateProfile: (patch: Partial<PersistedState['profile']>) => void;
  onLogout?: () => void;
}

const GRADES: GradeLevel[] = ['grade_5_7', 'grade_8_9', 'grade_10_12', 'university'];

export function ProfileView({
  state,
  t,
  userEmail,
  onNavigate,
  onUpdateProfile,
  onLogout,
}: ProfileViewProps) {
  const { language } = state.settings;
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(state.profile.name);
  const [draftGrade, setDraftGrade] = useState<GradeLevel>(state.profile.grade);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: draftName.trim() || state.profile.name,
      grade: draftGrade,
    });
    setEditing(false);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
  };

  const langLabel = LANGUAGE_OPTIONS.find((l) => l.code === language)?.native ?? 'Mitq';

  const badges = [
    {
      id: 'streak',
      title: t.profile.badgeStreak,
      unlocked: state.profile.streakDays >= 7,
      bg: 'bg-[#FFF3D6] dark:bg-[#3A2F18]',
      color: 'text-[#D99116]',
    },
    {
      id: 'lessons',
      title: t.profile.badgeLessons,
      unlocked: state.completedLessonIds.length >= 3,
      bg: 'bg-[#EEEAFE] dark:bg-[#2A2352]',
      color: 'text-[#6B5CE7]',
    },
    {
      id: 'quiz',
      title: t.profile.badgeQuiz,
      unlocked: state.quizResults.some((q) => q.percentage >= 80),
      bg: 'bg-[#E4F5E9] dark:bg-[#1B3A26]',
      color: 'text-[#18A058]',
    },
  ];

  return (
    <div className="space-y-5 max-w-3xl mx-auto animate-fade-up">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight">
          {t.profile.title}
        </h1>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'settings' })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#171B2E] text-sm font-semibold text-[#20243A] dark:text-white mitq-card hover:bg-[#FAF9FF] dark:hover:bg-[#1F243D] transition cursor-pointer"
        >
          <Settings className="w-4 h-4 text-[#7566E8]" />
          <span>{t.profile.settingsBtn}</span>
        </button>
      </header>

      {savedToast && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
          <Check className="w-4 h-4" />
          <span>{t.profile.profileSaved}</span>
        </div>
      )}

      {/* Profile Header Card */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[26px] p-6 mitq-card">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-br from-[#7566E8] to-[#5B9BEE] shrink-0">
            <SafeImage
              src={APP_ASSETS.studentAvatar}
              alt={state.profile.name}
              className="w-full h-full rounded-full object-cover bg-white"
            />
          </div>

          <div className="flex-1 min-w-0">
            {!editing ? (
              <>
                <h2 className="text-xl sm:text-2xl font-bold text-[#20243A] dark:text-white truncate">
                  {state.profile.name}
                </h2>
                <p className="text-sm text-[#6F758A] dark:text-slate-400 mt-0.5">
                  {GRADE_LABELS[state.profile.grade][language]} · {langLabel}
                </p>
                {userEmail && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6075] dark:text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-[#7566E8] shrink-0" />
                    <span className="truncate">{userEmail}</span>
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(state.profile.name);
                      setDraftGrade(state.profile.grade);
                      setEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF] text-xs font-bold cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{t.profile.editProfile}</span>
                  </button>
                  {onLogout && (
                    <button
                      type="button"
                      onClick={onLogout}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FCE8EF] dark:bg-[#422031] text-[#C81E52] dark:text-[#FDA4AF] text-xs font-bold cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{t.auth.signOut}</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <form onSubmit={handleSave} className="space-y-3">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  aria-label={t.profile.nameLabel}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#DCE0EA] dark:border-slate-700 text-sm text-[#20243A] dark:text-white"
                />
                <select
                  value={draftGrade}
                  onChange={(e) => setDraftGrade(e.target.value as GradeLevel)}
                  aria-label={t.profile.gradeLabel}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#DCE0EA] dark:border-slate-700 text-sm text-[#20243A] dark:text-white"
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {GRADE_LABELS[g][language]}
                    </option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#7566E8] text-white text-xs font-bold cursor-pointer"
                  >
                    {t.common.save}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 rounded-xl bg-[#F3F4F9] dark:bg-slate-800 text-[#5A6075] dark:text-slate-300 text-xs font-bold cursor-pointer"
                  >
                    {t.common.cancel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card text-center">
          <Clock className="w-5 h-5 mx-auto text-[#5B9BEE] mb-1.5" />
          <div className="text-lg font-bold text-[#20243A] dark:text-white tabular-nums">
            {formatStudyTime(state.profile.totalStudyMinutes, t.common.hours, t.common.minutes)}
          </div>
          <div className="text-xs text-[#6F758A] dark:text-slate-400 mt-0.5">
            {t.profile.totalStudyTime}
          </div>
        </div>

        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card text-center">
          <BookOpen className="w-5 h-5 mx-auto text-[#7566E8] mb-1.5" />
          <div className="text-lg font-bold text-[#20243A] dark:text-white tabular-nums">
            {state.completedLessonIds.length}
          </div>
          <div className="text-xs text-[#6F758A] dark:text-slate-400 mt-0.5">
            {t.profile.completedLessons}
          </div>
        </div>

        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card text-center">
          <Trophy className="w-5 h-5 mx-auto text-[#F5B82E] mb-1.5" />
          <div className="text-lg font-bold text-[#20243A] dark:text-white tabular-nums">
            {state.quizResults.length}
          </div>
          <div className="text-xs text-[#6F758A] dark:text-slate-400 mt-0.5">
            {t.profile.completedTests}
          </div>
        </div>

        <div className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 mitq-card text-center">
          <Flame className="w-5 h-5 mx-auto text-[#F97316] mb-1.5" />
          <div className="text-lg font-bold text-[#20243A] dark:text-white tabular-nums">
            {state.profile.streakDays} {t.common.days}
          </div>
          <div className="text-xs text-[#6F758A] dark:text-slate-400 mt-0.5">
            {t.profile.currentStreak}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
          {t.profile.achievements}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-[20px] p-4 flex items-center gap-3 mitq-card ${badge.bg} ${
                badge.unlocked ? 'opacity-100' : 'opacity-45 grayscale'
              }`}
            >
              <Award className={`w-7 h-7 shrink-0 ${badge.color}`} />
              <div className="text-sm font-bold text-[#20243A] dark:text-white">{badge.title}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
