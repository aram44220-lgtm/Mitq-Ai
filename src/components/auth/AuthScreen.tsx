import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import { GRADE_LABELS, TRANSLATIONS } from '../../constants/i18n';
import {
  getPasswordStrength,
  isValidEmail,
  loginWithEmail,
  registerWithEmail,
  type AuthErrorCode,
} from '../../services/auth';
import type { AuthUser, GradeLevel, Language, ThemeMode } from '../../types/app';
import { SafeImage } from '../common/SafeImage';
import { PWAInstallButton } from '../common/PWAWidgets';

interface AuthScreenProps {
  language: Language;
  theme: ThemeMode;
  onChangeLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onAuthSuccess: (user: AuthUser, mode: 'register' | 'login') => void;
}

type AuthMode = 'register' | 'login' | 'reset';

const GRADES: GradeLevel[] = ['grade_5_7', 'grade_8_9', 'grade_10_12', 'university'];
const LANG_SHORT: { code: Language; label: string }[] = [
  { code: 'hy', label: 'Հայ' },
  { code: 'ru', label: 'Рус' },
  { code: 'en', label: 'Eng' },
];

export function AuthScreen({
  language,
  theme,
  onChangeLanguage,
  onToggleTheme,
  onAuthSuccess,
}: AuthScreenProps) {
  const t = TRANSLATIONS[language];
  const [mode, setMode] = useState<AuthMode>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [grade, setGrade] = useState<GradeLevel>('grade_10_12');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorCode, setErrorCode] = useState<AuthErrorCode | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(password);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorCode(null);
    setResetSent(false);
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorCode(null);
    setSubmitting(true);
    try {
      const result = await registerWithEmail({
        name,
        email,
        password,
        confirmPassword,
        grade,
      });
      if (!result.ok) {
        setErrorCode(result.code);
        return;
      }
      onAuthSuccess(result.user, 'register');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorCode(null);
    setSubmitting(true);
    try {
      const result = await loginWithEmail({ email, password });
      if (!result.ok) {
        setErrorCode(result.code);
        return;
      }
      onAuthSuccess(result.user, 'login');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = (e: FormEvent) => {
    e.preventDefault();
    setErrorCode(null);
    if (!isValidEmail(email)) {
      setErrorCode('invalid_email');
      return;
    }
    setResetSent(true);
  };

  const strengthLabel =
    strength === 3
      ? t.auth.strengthStrong
      : strength === 2
        ? t.auth.strengthMedium
        : t.auth.strengthWeak;

  const strengthColor = (barIndex: number) => {
    if (password.length === 0 || strength < barIndex) {
      return 'bg-[#E5E7F0] dark:bg-slate-700';
    }
    if (strength === 3) return 'bg-[#18A058]';
    if (strength === 2) return 'bg-[#F5B82E]';
    return 'bg-[#EF4444]';
  };

  return (
    <div className="min-h-screen bg-mitq-canvas flex flex-col justify-center px-4 py-6 sm:px-6 sm:py-10">
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-white dark:bg-[#171B2E] rounded-[28px] mitq-card overflow-hidden grid grid-cols-1 lg:grid-cols-[1.02fr_1fr] border border-white/70 dark:border-slate-800/80">
          {/* Desktop Editorial Visual Panel */}
          <div className="hidden lg:flex relative flex-col justify-between p-9 min-h-[600px] overflow-hidden">
            <SafeImage
              src={APP_ASSETS.araratWelcome}
              alt="Mitq AI"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A4B]/90 via-[#382F8A]/58 to-[#252058]/50" />

            <div className="relative z-10 flex items-center gap-3">
              <SafeImage
                src={APP_ASSETS.brainLogo}
                alt="Mitq AI"
                className="w-11 h-11 rounded-2xl object-contain bg-white shadow-md shrink-0"
              />
              <div className="leading-tight">
                <span className="block text-xl font-bold text-white tracking-tight">
                  {t.appName}
                </span>
                {t.appSubtitle !== t.appName && (
                  <span className="block text-xs text-white/80 font-medium">{t.appSubtitle}</span>
                )}
              </div>
            </div>

            <div className="relative z-10 max-w-sm space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DDD6FE]">
                {t.auth.heroBadge}
              </p>
              <h2 className="text-3xl font-bold text-white leading-[1.18] tracking-tight">
                {t.auth.heroTitle}
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">{t.auth.heroSubtitle}</p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-5 sm:p-8 lg:p-9 flex flex-col justify-center">
            {/* Top Utility Row: Mobile Brand + Language/Theme Switchers */}
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5 lg:hidden min-w-0">
                <SafeImage
                  src={APP_ASSETS.brainLogo}
                  alt="Mitq AI"
                  className="w-9 h-9 rounded-xl object-contain bg-white shadow-sm shrink-0"
                />
                <div className="leading-tight truncate">
                  <span className="block text-base font-bold text-[#20243A] dark:text-white">
                    {t.appName}
                  </span>
                  {t.appSubtitle !== t.appName && (
                    <span className="block text-[11px] text-[#777D91] dark:text-slate-400">
                      {t.appSubtitle}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <div
                  className="inline-flex items-center p-0.5 rounded-xl bg-[#F3F4FA] dark:bg-[#222742]"
                  role="group"
                  aria-label={t.settings.language}
                >
                  {LANG_SHORT.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onChangeLanguage(opt.code)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer min-h-[32px] ${
                        language === opt.code
                          ? 'bg-white dark:bg-[#7566E8] text-[#5C4ED1] dark:text-white shadow-sm'
                          : 'text-[#6F758A] dark:text-slate-300 hover:text-[#20243A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
                  className="w-9 h-9 rounded-xl bg-[#F3F4FA] dark:bg-[#222742] flex items-center justify-center text-[#5A6075] dark:text-slate-200 hover:text-[#7566E8] transition cursor-pointer shrink-0"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Header */}
            <div className="mb-5">
              <h1 className="text-2xl sm:text-[26px] font-bold text-[#20243A] dark:text-white tracking-tight">
                {mode === 'register'
                  ? t.auth.registerTitle
                  : mode === 'login'
                    ? t.auth.loginTitle
                    : t.auth.resetTitle}
              </h1>
              <p className="mt-1 text-sm text-[#6F758A] dark:text-slate-400">
                {mode === 'register'
                  ? t.auth.registerSubtitle
                  : mode === 'login'
                    ? t.auth.loginSubtitle
                    : t.auth.resetSubtitle}
              </p>
            </div>

            {/* Mode Tabs */}
            {mode !== 'reset' && (
              <div
                className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#F3F4FA] dark:bg-[#222742] mb-5"
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => switchMode('register')}
                  className={`py-2.5 rounded-xl text-sm font-bold transition cursor-pointer min-h-[42px] ${
                    mode === 'register'
                      ? 'bg-white dark:bg-[#7566E8] text-[#20243A] dark:text-white shadow-sm'
                      : 'text-[#6F758A] dark:text-slate-300 hover:text-[#20243A] dark:hover:text-white'
                  }`}
                >
                  {t.auth.registerTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => switchMode('login')}
                  className={`py-2.5 rounded-xl text-sm font-bold transition cursor-pointer min-h-[42px] ${
                    mode === 'login'
                      ? 'bg-white dark:bg-[#7566E8] text-[#20243A] dark:text-white shadow-sm'
                      : 'text-[#6F758A] dark:text-slate-300 hover:text-[#20243A] dark:hover:text-white'
                  }`}
                >
                  {t.auth.loginTab}
                </button>
              </div>
            )}

            {/* Inline Error Alert */}
            {errorCode && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 px-3.5 py-3 rounded-2xl bg-[#FCE8EF] dark:bg-[#422031] text-[#B4234B] dark:text-[#FECDD3] text-xs font-semibold leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t.auth.errors[errorCode]}</span>
              </div>
            )}

            {/* Register Form */}
            {mode === 'register' && (
              <form onSubmit={handleRegister} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                    >
                      {t.auth.nameLabel}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorCode === 'missing_name') setErrorCode(null);
                        }}
                        placeholder={t.auth.namePlaceholder}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="auth-grade"
                      className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                    >
                      {t.auth.gradeLabel}
                    </label>
                    <select
                      id="auth-grade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value as GradeLevel)}
                      className="w-full h-11 px-3 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    >
                      {GRADES.map((g) => (
                        <option key={g} value={g}>
                          {GRADE_LABELS[g][language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorCode === 'invalid_email' || errorCode === 'email_exists') {
                          setErrorCode(null);
                        }
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                  >
                    {t.auth.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorCode === 'weak_password' || errorCode === 'password_mismatch') {
                          setErrorCode(null);
                        }
                      }}
                      placeholder={t.auth.passwordPlaceholder}
                      className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                      className="w-9 h-9 flex items-center justify-center rounded-lg text-[#777D91] hover:text-[#20243A] dark:hover:text-white absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 grid grid-cols-3 gap-1.5">
                        <span className={`h-1.5 rounded-full transition-colors ${strengthColor(1)}`} />
                        <span className={`h-1.5 rounded-full transition-colors ${strengthColor(2)}`} />
                        <span className={`h-1.5 rounded-full transition-colors ${strengthColor(3)}`} />
                      </div>
                      <span className="text-[11px] font-semibold text-[#6F758A] dark:text-slate-400 shrink-0">
                        {strengthLabel}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="auth-confirm-password"
                    className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                  >
                    {t.auth.confirmPasswordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errorCode === 'password_mismatch') setErrorCode(null);
                      }}
                      placeholder={t.auth.confirmPasswordPlaceholder}
                      className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? t.auth.hidePassword : t.auth.showPassword}
                      className="w-9 h-9 flex items-center justify-center rounded-lg text-[#777D91] hover:text-[#20243A] dark:hover:text-white absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 mt-1 rounded-2xl hero-ai-gradient text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#7566E8]/25 hover:opacity-95 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
                >
                  <span>{t.auth.registerSubmit}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-[#6F758A] dark:text-slate-400 pt-1">
                  {t.auth.haveAccount}{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-bold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline cursor-pointer"
                  >
                    {t.auth.loginTab}
                  </button>
                </p>
              </form>
            )}

            {/* Login Form */}
            {mode === 'login' && (
              <form onSubmit={handleLogin} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorCode) setErrorCode(null);
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300"
                    >
                      {t.auth.passwordLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-xs font-semibold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline cursor-pointer"
                    >
                      {t.auth.forgotPassword}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorCode) setErrorCode(null);
                      }}
                      placeholder={t.auth.passwordPlaceholder}
                      className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                      className="w-9 h-9 flex items-center justify-center rounded-lg text-[#777D91] hover:text-[#20243A] dark:hover:text-white absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 mt-1 rounded-2xl hero-ai-gradient text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#7566E8]/25 hover:opacity-95 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
                >
                  <span>{t.auth.loginSubmit}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-[#6F758A] dark:text-slate-400 pt-1">
                  {t.auth.noAccount}{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="font-bold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline cursor-pointer"
                  >
                    {t.auth.registerTab}
                  </button>
                </p>
              </form>
            )}

            {/* Reset Password Form */}
            {mode === 'reset' && (
              <form onSubmit={handleReset} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-xs font-semibold text-[#4E5468] dark:text-slate-300 mb-1.5"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8B91A7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reset-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorCode) setErrorCode(null);
                        setResetSent(false);
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#9AA0B5] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/40 focus:border-[#7566E8]"
                    />
                  </div>
                </div>

                {resetSent && (
                  <div className="flex items-start gap-2.5 px-3.5 py-3 rounded-2xl bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#15803D] dark:text-[#86EFAC] text-xs font-semibold leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{t.auth.resetSentMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-2xl hero-ai-gradient text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#7566E8]/25 hover:opacity-95 transition cursor-pointer"
                >
                  <span>{t.auth.sendReset}</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline py-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.auth.backToLogin}</span>
                </button>
              </form>
            )}

            <p className="mt-6 text-center text-[11px] text-[#878DA1] dark:text-slate-500 leading-relaxed">
              {t.auth.firebaseReadyNote}
            </p>
          </div>
        </div>

        <div className="mt-4 max-w-xs mx-auto">
          <PWAInstallButton t={t} />
        </div>
      </div>
    </div>
  );
}
