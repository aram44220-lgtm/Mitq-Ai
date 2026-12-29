import { useState } from 'react';
import { ArrowLeft, Bell, Globe, Info, LogOut, Mail, Moon, RotateCcw, Sun, Trash2, Volume2 } from 'lucide-react';
import { LANGUAGE_OPTIONS, type Translations } from '../../constants/i18n';
import type { AppScreen, AppSettings, PersistedState } from '../../types/app';
import { PWAInstallButton } from '../common/PWAWidgets';

interface SettingsViewProps {
  state: PersistedState;
  t: Translations;
  userEmail?: string;
  onNavigate: (screen: AppScreen) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onUpdateProfile: (patch: Partial<PersistedState['profile']>) => void;
  onClearProgress: () => void;
  onResetOnboarding: () => void;
  onLogout?: () => void;
}

export function SettingsView({
  state,
  t,
  userEmail,
  onNavigate,
  onUpdateSettings,
  onUpdateProfile,
  onClearProgress,
  onResetOnboarding,
  onLogout,
}: SettingsViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className="space-y-5 max-w-2xl mx-auto animate-fade-up">
      <button
        type="button"
        onClick={() => onNavigate({ name: 'profile' })}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.nav.profile}</span>
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight">
        {t.settings.title}
      </h1>

      {/* Language */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card space-y-3">
        <div className="flex items-center gap-2.5 text-sm font-bold text-[#20243A] dark:text-white">
          <Globe className="w-5 h-5 text-[#7566E8]" />
          <span>{t.settings.language}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {LANGUAGE_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => onUpdateSettings({ language: opt.code })}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                state.settings.language === opt.code
                  ? 'bg-[#7566E8] text-white'
                  : 'bg-[#F5F6FB] dark:bg-[#222742] text-[#20243A] dark:text-slate-200'
              }`}
            >
              {opt.native}
            </button>
          ))}
        </div>
      </section>

      {/* Appearance & Toggles */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card divide-y divide-[#ECEEF4] dark:divide-slate-800">
        <div className="flex items-center justify-between py-3 first:pt-0">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#20243A] dark:text-white">
            {state.settings.theme === 'dark' ? (
              <Moon className="w-5 h-5 text-[#7566E8]" />
            ) : (
              <Sun className="w-5 h-5 text-[#F5B82E]" />
            )}
            <span>{t.settings.theme}</span>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F5F6FB] dark:bg-[#222742]">
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'light' })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                state.settings.theme === 'light'
                  ? 'bg-white text-[#20243A] shadow-sm'
                  : 'text-[#6F758A]'
              }`}
            >
              {t.settings.lightMode}
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'dark' })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                state.settings.theme === 'dark'
                  ? 'bg-[#7566E8] text-white shadow-sm'
                  : 'text-[#6F758A]'
              }`}
            >
              {t.settings.darkMode}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between py-3.5">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#20243A] dark:text-white">
            <Bell className="w-5 h-5 text-[#5B9BEE]" />
            <span>{t.settings.notifications}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.notificationsEnabled}
            onClick={() =>
              onUpdateSettings({ notificationsEnabled: !state.settings.notificationsEnabled })
            }
            className={`w-12 h-7 rounded-full transition relative cursor-pointer ${
              state.settings.notificationsEnabled ? 'bg-[#7566E8]' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                state.settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3.5 last:pb-0">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#20243A] dark:text-white">
            <Volume2 className="w-5 h-5 text-[#18A058]" />
            <span>{t.settings.sound}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.soundEnabled}
            onClick={() => onUpdateSettings({ soundEnabled: !state.settings.soundEnabled })}
            className={`w-12 h-7 rounded-full transition relative cursor-pointer ${
              state.settings.soundEnabled ? 'bg-[#7566E8]' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                state.settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Daily Goal */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card space-y-4">
        <h2 className="text-sm font-bold text-[#20243A] dark:text-white">
          {t.settings.dailyGoal}
        </h2>
        <div className="space-y-3">
          <label className="block">
            <div className="flex justify-between text-xs font-semibold text-[#5A6075] dark:text-slate-300 mb-1.5 tabular-nums">
              <span>{t.settings.dailyGoalLessons}</span>
              <span>{state.profile.dailyGoalLessons}</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={state.profile.dailyGoalLessons}
              onChange={(e) => onUpdateProfile({ dailyGoalLessons: Number(e.target.value) })}
              className="w-full accent-[#7566E8]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs font-semibold text-[#5A6075] dark:text-slate-300 mb-1.5 tabular-nums">
              <span>{t.settings.dailyGoalMinutes}</span>
              <span>
                {state.profile.dailyGoalMinutes} {t.common.minutes}
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={180}
              step={15}
              value={state.profile.dailyGoalMinutes}
              onChange={(e) => onUpdateProfile({ dailyGoalMinutes: Number(e.target.value) })}
              className="w-full accent-[#7566E8]"
            />
          </label>
        </div>
      </section>

      {/* Install PWA */}
      <PWAInstallButton t={t} />

      {/* Account */}
      {(userEmail || onLogout) && (
        <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card space-y-3">
          <h2 className="text-sm font-bold text-[#20243A] dark:text-white">
            {t.auth.accountSectionTitle}
          </h2>
          {userEmail && (
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F5F6FB] dark:bg-[#222742] text-sm text-[#20243A] dark:text-slate-200">
              <Mail className="w-4 h-4 text-[#7566E8] shrink-0" />
              <span className="truncate font-medium">{userEmail}</span>
            </div>
          )}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FCE8EF] dark:bg-[#422031] text-sm font-semibold text-[#C81E52] dark:text-[#FDA4AF] transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.auth.signOut}</span>
            </button>
          )}
        </section>
      )}

      {/* Data actions */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card space-y-2.5">
        <button
          type="button"
          onClick={onResetOnboarding}
          className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F5F6FB] dark:bg-[#222742] text-sm font-semibold text-[#20243A] dark:text-white hover:bg-[#ECEEF6] dark:hover:bg-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#7566E8]" />
          <span>{t.settings.resetOnboarding}</span>
        </button>

        {!confirmClear ? (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FCE8EF] dark:bg-[#422031] text-sm font-semibold text-[#C81E52] dark:text-[#FDA4AF] transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.settings.clearProgress}</span>
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-[#FCE8EF] dark:bg-[#422031] space-y-3">
            <p className="text-xs font-semibold text-[#9D264A] dark:text-[#FECDD3]">
              {t.settings.clearProgressConfirm}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearProgress();
                  setConfirmClear(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
              >
                {t.settings.confirmAction}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#171B2E] text-xs font-bold text-[#20243A] dark:text-white cursor-pointer"
              >
                {t.common.cancel}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* About */}
      <section className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card flex items-start gap-3">
        <Info className="w-5 h-5 text-[#7566E8] shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-bold text-[#20243A] dark:text-white">
            {t.settings.aboutTitle}
          </h2>
          <p className="mt-1 text-xs text-[#6F758A] dark:text-slate-400 leading-relaxed">
            {t.settings.aboutBody}
          </p>
        </div>
      </section>
    </div>
  );
}
