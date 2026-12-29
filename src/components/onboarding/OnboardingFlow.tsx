import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import { GRADE_LABELS, LANGUAGE_OPTIONS, TRANSLATIONS } from '../../constants/i18n';
import { SUBJECTS } from '../../data/subjects';
import type { GradeLevel, Language, SubjectId } from '../../types/app';
import { getDefaultUserName } from '../../utils/localize';
import { SafeImage } from '../common/SafeImage';
import { SubjectIcon } from '../common/Icons';

interface OnboardingFlowProps {
  initialName: string;
  initialLanguage: Language;
  initialGrade: GradeLevel;
  initialInterests: SubjectId[];
  onComplete: (payload: {
    name: string;
    language: Language;
    grade: GradeLevel;
    interests: SubjectId[];
  }) => void;
}

const GRADES: GradeLevel[] = ['grade_5_7', 'grade_8_9', 'grade_10_12', 'university'];

export function OnboardingFlow({
  initialName,
  initialLanguage,
  initialGrade,
  initialInterests,
  onComplete,
}: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [name, setName] = useState(initialName);
  const [grade, setGrade] = useState<GradeLevel>(initialGrade);
  const [interests, setInterests] = useState<SubjectId[]>(initialInterests);

  const t = TRANSLATIONS[language];
  const totalSteps = 5;

  const toggleInterest = (id: SubjectId) => {
    setInterests((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleFinish = () => {
    onComplete({
      name: name.trim() || getDefaultUserName(language),
      language,
      grade,
      interests: interests.length > 0 ? interests : ['math', 'armenian_lang', 'physics'],
    });
  };

  return (
    <div className="min-h-screen bg-mitq-canvas flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white dark:bg-[#171B2E] rounded-[28px] mitq-card overflow-hidden flex flex-col min-h-[600px]">
        {/* Top bar with logo and skip */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex items-center gap-2.5">
            <SafeImage
              src={APP_ASSETS.brainLogo}
              alt="Mitq AI"
              className="w-9 h-9 rounded-xl object-contain bg-white"
            />
            <span className="font-bold text-[#20243A] dark:text-white tracking-tight">
              Mitq AI
            </span>
          </div>

          {step < totalSteps - 1 && (
            <button
              type="button"
              onClick={handleFinish}
              className="text-xs font-semibold text-[#777D91] dark:text-slate-400 hover:text-[#7566E8] px-3 py-2 rounded-lg transition cursor-pointer"
            >
              {t.common.skip}
            </button>
          )}
        </div>

        {/* Step progress bar */}
        <div className="px-6 pb-2">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-[#7566E8]' : 'bg-[#ECEEF4] dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 px-6 sm:px-8 py-6 flex flex-col justify-center animate-fade-up" key={step}>
          {step === 0 && (
            <div className="text-center">
              <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[16/9] bg-[#EEEAFE] dark:bg-[#241F46]">
                <SafeImage
                  src={APP_ASSETS.araratWelcome}
                  alt="Mount Ararat and Armenian monastery"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20243A]/25 to-transparent" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white text-balance leading-tight">
                {t.onboarding.s1Title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#666C82] dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                {t.onboarding.s1Subtitle}
              </p>
            </div>
          )}

          {step === 1 && (
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#EEEAFE] dark:bg-[#2A2452] flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-7 h-7 text-[#7566E8]" />
              </div>
              <h1 className="text-2xl font-bold text-center text-[#20243A] dark:text-white">
                {t.onboarding.s2Title}
              </h1>
              <p className="mt-2 text-sm text-center text-[#666C82] dark:text-slate-300 max-w-md mx-auto">
                {t.onboarding.s2Subtitle}
              </p>
              <div className="mt-7 space-y-3 max-w-md mx-auto">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const selected = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLanguage(opt.code)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border-2 transition cursor-pointer ${
                        selected
                          ? 'border-[#7566E8] bg-[#F4F1FF] dark:bg-[#2A2352]'
                          : 'border-[#ECEEF4] dark:border-slate-800 bg-white dark:bg-[#1E233A] hover:border-[#7566E8]/40'
                      }`}
                    >
                      <div className="text-left">
                        <div className="text-base font-bold text-[#20243A] dark:text-white">
                          {opt.native}
                        </div>
                        <div className="text-xs text-[#777D91] dark:text-slate-400">
                          {opt.label}
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          selected
                            ? 'bg-[#7566E8] text-white'
                            : 'border border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#E8F2FF] dark:bg-[#1C2E4A] flex items-center justify-center mx-auto mb-5">
                <GraduationCap className="w-7 h-7 text-[#5B9BEE]" />
              </div>
              <h1 className="text-2xl font-bold text-center text-[#20243A] dark:text-white">
                {t.onboarding.s3Title}
              </h1>
              <p className="mt-2 text-sm text-center text-[#666C82] dark:text-slate-300 max-w-md mx-auto">
                {t.onboarding.s3Subtitle}
              </p>

              <div className="mt-6 max-w-md mx-auto space-y-5">
                <div>
                  <label
                    htmlFor="onboarding-name"
                    className="block text-xs font-semibold text-[#5A6075] dark:text-slate-300 mb-2"
                  >
                    {t.onboarding.yourNameLabel}
                  </label>
                  <input
                    id="onboarding-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.onboarding.yourNamePlaceholder}
                    className="w-full px-4 py-3 rounded-2xl border border-[#DCE0EA] dark:border-slate-700 bg-[#F9FAFD] dark:bg-[#1F253D] text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GRADES.map((g) => {
                    const selected = grade === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGrade(g)}
                        className={`px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold transition text-left flex items-center justify-between cursor-pointer ${
                          selected
                            ? 'border-[#7566E8] bg-[#F4F1FF] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#D5CFFF]'
                            : 'border-[#ECEEF4] dark:border-slate-800 bg-white dark:bg-[#1E233A] text-[#20243A] dark:text-slate-200 hover:border-[#7566E8]/40'
                        }`}
                      >
                        <span>{GRADE_LABELS[g][language]}</span>
                        {selected && <Check className="w-4 h-4 text-[#7566E8]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#FFF3D6] dark:bg-[#3A2F18] flex items-center justify-center mx-auto mb-4">
                <Layers className="w-7 h-7 text-[#D99116]" />
              </div>
              <h1 className="text-2xl font-bold text-center text-[#20243A] dark:text-white">
                {t.onboarding.s4Title}
              </h1>
              <p className="mt-2 text-sm text-center text-[#666C82] dark:text-slate-300">
                {t.onboarding.s4Subtitle} ·{' '}
                <span className="font-semibold text-[#7566E8] tabular-nums">
                  {interests.length} {t.onboarding.selectedCount}
                </span>
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SUBJECTS.map((subj) => {
                  const active = interests.includes(subj.id);
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => toggleInterest(subj.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition flex items-center gap-2.5 cursor-pointer ${
                        active
                          ? 'border-[#7566E8] bg-[#F4F1FF] dark:bg-[#2A2352]'
                          : 'border-[#ECEEF4] dark:border-slate-800 bg-white dark:bg-[#1E233A] hover:border-[#7566E8]/40'
                      }`}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: subj.bgLight }}
                      >
                        <SubjectIcon icon={subj.icon} className="w-4.5 h-4.5" color={subj.accent} />
                      </div>
                      <span className="text-xs font-semibold text-[#20243A] dark:text-white leading-tight line-clamp-2">
                        {subj.title[language]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="relative rounded-3xl overflow-hidden mb-6 max-w-sm mx-auto aspect-[4/3] bg-[#F4F3FE]">
                <SafeImage
                  src={APP_ASSETS.studyScene}
                  alt="Study tools and books"
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white">
                {t.onboarding.s5Title}, {name.trim() || getDefaultUserName(language)}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#666C82] dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                {t.onboarding.s5Subtitle}
              </p>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="px-6 sm:px-8 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-[#F0F2F7] dark:border-slate-800/80">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold text-[#5A6075] dark:text-slate-300 hover:bg-[#F3F4F9] dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.common.back}</span>
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white bg-[#7566E8] hover:bg-[#5C4ED1] active:scale-[0.98] shadow-lg shadow-[#7566E8]/25 transition cursor-pointer"
            >
              <span>{t.common.next}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl text-sm font-semibold text-white bg-[#7566E8] hover:bg-[#5C4ED1] active:scale-[0.98] shadow-lg shadow-[#7566E8]/25 transition cursor-pointer"
            >
              <span>{t.onboarding.enterApp}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
