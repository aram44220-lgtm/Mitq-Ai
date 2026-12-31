import type { ReactNode } from 'react';
import {
  CheckSquare,
  Code2,
  Home,
  Globe2,
  Library,
  LogOut,
  MessageCircle,
  Settings,
  Trophy,
  User,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import type { Translations } from '../../constants/i18n';
import type { AppScreen } from '../../types/app';
import { SafeImage } from '../common/SafeImage';
import { PWAInstallButton } from '../common/PWAWidgets';

interface AppShellProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  t: Translations;
  studentName: string;
  onLogout?: () => void;
  children: ReactNode;
}

function isTabActive(screen: AppScreen, tab: string): boolean {
  if (tab === 'home') return screen.name === 'home';
  if (tab === 'subjects')
    return screen.name === 'subjects' || screen.name === 'subject' || screen.name === 'lesson';
  if (tab === 'ai') return screen.name === 'ai';
  if (tab === 'exams') return screen.name === 'exams' || screen.name === 'quiz';
  if (tab === 'profile') return screen.name === 'profile' || screen.name === 'settings';
  if (tab === 'homework') return screen.name === 'homework';
  if (tab === 'languages') return screen.name === 'languages' || screen.name === 'language-course';
  if (tab === 'programming')
    return screen.name === 'programming' || screen.name === 'programming-lang';
  return false;
}

export function AppShell({ activeScreen, onNavigate, t, onLogout, children }: AppShellProps) {
  const sidebarMain: { key: string; label: string; icon: typeof Home; target: AppScreen }[] = [
    { key: 'home', label: t.nav.home, icon: Home, target: { name: 'home' } },
    { key: 'subjects', label: t.nav.subjects, icon: Library, target: { name: 'subjects' } },
    { key: 'ai', label: t.nav.ai, icon: MessageCircle, target: { name: 'ai' } },
    { key: 'exams', label: t.nav.exams, icon: Trophy, target: { name: 'exams' } },
    { key: 'profile', label: t.nav.profile, icon: User, target: { name: 'profile' } },
  ];

  const sidebarTools: { key: string; label: string; icon: typeof Code2; target: AppScreen }[] = [
    { key: 'languages', label: t.nav.languages, icon: Globe2, target: { name: 'languages' } },
    { key: 'programming', label: t.nav.programming, icon: Code2, target: { name: 'programming' } },
    { key: 'homework', label: t.nav.homework, icon: CheckSquare, target: { name: 'homework' } },
    { key: 'settings', label: t.nav.settings, icon: Settings, target: { name: 'settings' } },
  ];

  return (
    <div className="min-h-screen bg-mitq-canvas text-[#20243A] dark:text-[#F1F3FA] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white/90 dark:bg-[#14182A]/95 backdrop-blur-md border-r border-[#ECEEF4] dark:border-slate-800/80 z-30">
        <div className="p-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <SafeImage
              src={APP_ASSETS.brainLogo}
              alt="Mitq AI"
              className="w-10 h-10 rounded-xl object-contain bg-white shadow-sm shrink-0"
            />
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-[#20243A] dark:text-white whitespace-nowrap">
                {t.appName}
              </span>
              {t.appSubtitle !== t.appName && (
                <span className="block text-xs text-[#777D91] dark:text-slate-400">
                  {t.appSubtitle}
                </span>
              )}
            </span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {sidebarMain.map((item) => {
            const active = isTabActive(activeScreen, item.key);
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF]'
                    : 'text-[#5A6075] dark:text-slate-300 hover:bg-[#F4F5FA] dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.4 : 2} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-[#ECEEF4] dark:border-slate-800 space-y-1">
            {sidebarTools.map((item) => {
              const active =
                item.key === 'settings'
                  ? activeScreen.name === 'settings'
                  : isTabActive(activeScreen, item.key);
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onNavigate(item.target)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF]'
                      : 'text-[#5A6075] dark:text-slate-300 hover:bg-[#F4F5FA] dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.4 : 2} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 space-y-2.5 border-t border-[#ECEEF4] dark:border-slate-800">
          <PWAInstallButton t={t} />
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-[#C81E52] dark:text-[#FDA4AF] hover:bg-[#FCE8EF] dark:hover:bg-[#422031] transition cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-4.5 h-4.5 shrink-0" />
              <span className="truncate">{t.auth.signOut}</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 min-w-0 flex flex-col">
        <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-28 lg:pb-10">
          {children}
        </div>
      </main>

      {/* Mobile Floating Bottom Navigation Bar matching the reference mockup */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#161A2E]/95 backdrop-blur-md rounded-t-[24px] mitq-floating-nav border-t border-[#ECEEF4]/80 dark:border-slate-800 pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-6 items-end h-16 px-1 max-w-lg mx-auto">
          <MobileTabButton
            label={t.nav.home}
            active={isTabActive(activeScreen, 'home')}
            onClick={() => onNavigate({ name: 'home' })}
            icon={<Home className="w-5 h-5" />}
          />
          <MobileTabButton
            label={t.nav.subjects}
            active={isTabActive(activeScreen, 'subjects')}
            onClick={() => onNavigate({ name: 'subjects' })}
            icon={<Library className="w-5 h-5" />}
          />

          {/* Raised Center Floating AI Button */}
          <button
            type="button"
            onClick={() => onNavigate({ name: 'ai' })}
            className="flex flex-col items-center justify-end pb-1.5 -mt-6 cursor-pointer group"
            aria-label={t.nav.ai}
          >
            <span
              className={`w-13 h-13 rounded-full flex items-center justify-center text-white shadow-lg transition-transform group-active:scale-95 ${
                isTabActive(activeScreen, 'ai')
                  ? 'hero-ai-gradient ring-4 ring-[#EEEAFE] dark:ring-[#2A2352] shadow-[#7566E8]/45'
                  : 'hero-ai-gradient shadow-[#7566E8]/35'
              }`}
            >
              <MessageCircle className="w-6 h-6" strokeWidth={2.3} />
            </span>
            <span
              className={`mt-1 text-[10px] font-semibold leading-none whitespace-nowrap ${
                isTabActive(activeScreen, 'ai')
                  ? 'text-[#6B5CE7] dark:text-[#AFA4FF]'
                  : 'text-[#5A6075] dark:text-slate-400'
              }`}
            >
              {t.nav.ai}
            </span>
          </button>

          <MobileTabButton
            label={t.nav.languages}
            active={isTabActive(activeScreen, 'languages')}
            onClick={() => onNavigate({ name: 'languages' })}
            icon={<Globe2 className="w-5 h-5" />}
          />
          <MobileTabButton
            label={t.nav.exams}
            active={isTabActive(activeScreen, 'exams')}
            onClick={() => onNavigate({ name: 'exams' })}
            icon={<Trophy className="w-5 h-5" />}
          />
          <MobileTabButton
            label={t.nav.profile}
            active={isTabActive(activeScreen, 'profile')}
            onClick={() => onNavigate({ name: 'profile' })}
            icon={<User className="w-5 h-5" />}
          />
        </div>
      </nav>
    </div>
  );
}

interface MobileTabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
}

function MobileTabButton({ label, active, onClick, icon }: MobileTabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center h-full min-h-[44px] py-1.5 cursor-pointer relative"
      aria-current={active ? 'page' : undefined}
    >
      <span
        className={`transition-colors ${
          active ? 'text-[#6B5CE7] dark:text-[#AFA4FF]' : 'text-[#878DA1] dark:text-slate-400'
        }`}
      >
        {icon}
      </span>
      <span
        className={`mt-1 text-[9.5px] sm:text-[10px] font-semibold leading-none whitespace-nowrap tracking-tight ${
          active ? 'text-[#6B5CE7] dark:text-[#AFA4FF]' : 'text-[#6F758A] dark:text-slate-400'
        }`}
      >
        {label}
      </span>
      {active && (
        <span className="w-5 h-0.5 rounded-full bg-[#6B5CE7] dark:bg-[#AFA4FF] absolute bottom-1" />
      )}
    </button>
  );
}
