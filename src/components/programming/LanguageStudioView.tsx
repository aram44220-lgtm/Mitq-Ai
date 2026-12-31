import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  HelpCircle,
  Lightbulb,
  Loader2,
  MessageCircle,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { getLanguageReference, getProgrammingLanguageById } from '../../data/programming';
import type { Translations } from '../../constants/i18n';
import type { AppScreen, PersistedState } from '../../types/app';
import {
  calculateLanguageProgress,
  didCodeRunPass,
  evaluateCodeChallenge,
} from '../../utils/codeCheck';
import { runCodeOnServer } from '../../services/codeRunnerApi';
import { CodeBlock } from './CodeBlock';
import { FullDocViewer } from './FullDocViewer';

interface LanguageStudioViewProps {
  langId: string;
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onToggleTheoryComplete: (langId: string) => void;
  onMarkChallengeComplete: (challengeId: string) => void;
}

type StudioTab = 'theory' | 'reference' | 'practice' | 'quiz';
type ExampleTab = 'hello' | 'core';

interface CheckFeedback {
  passed: boolean;
  missing: string[];
  matched: number;
  total: number;
  mode: 'live' | 'static';
  fallback?: boolean;
  stdout?: string;
  stderr?: string;
  buildStderr?: string;
  exitCode?: string;
  result?: string;
  time?: string;
  memory?: string;
}

export function LanguageStudioView({
  langId,
  state,
  t,
  onNavigate,
  onToggleTheoryComplete,
  onMarkChallengeComplete,
}: LanguageStudioViewProps) {
  const lang = getProgrammingLanguageById(langId);
  const { language } = state.settings;

  const [tab, setTab] = useState<StudioTab>('theory');
  const [exampleTab, setExampleTab] = useState<ExampleTab>('hello');
  const [codeDraft, setCodeDraft] = useState<string>(lang?.challenge.starterCode ?? '');
  const [showHint, setShowHint] = useState(false);
  const [checkFeedback, setCheckFeedback] = useState<CheckFeedback | null>(null);
  const [checking, setChecking] = useState(false);
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});

  if (!lang) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="text-lg font-bold text-[#20243A] dark:text-white">
          {t.programming.noResults}
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'programming' })}
          className="px-4 py-2 rounded-xl bg-[#7566E8] text-white text-sm font-semibold cursor-pointer"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  const completedLangIds = state.completedCodeLangIds ?? [];
  const completedChallengeIds = state.completedCodeChallengeIds ?? [];
  const prog = calculateLanguageProgress(
    lang.id,
    completedLangIds,
    completedChallengeIds,
    lang.challenge.id
  );

  const activeExample = exampleTab === 'hello' ? lang.helloWorld : lang.coreExample;
  const reference = getLanguageReference(lang.id);

  const applyStaticCheck = (fallback: boolean) => {
    const result = evaluateCodeChallenge(
      codeDraft,
      lang.challenge.requiredPatterns,
      lang.challenge.caseInsensitive ?? true
    );
    setCheckFeedback({
      passed: result.passed,
      missing: result.missingPatterns,
      matched: result.matchedCount,
      total: result.totalCount,
      mode: 'static',
      fallback,
    });
    if (result.passed) {
      onMarkChallengeComplete(lang.challenge.id);
    }
  };

  const handleRunCheck = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const run = await runCodeOnServer(lang.id, codeDraft);
      if (!run.supported) {
        applyStaticCheck(true);
        return;
      }
      const passed = didCodeRunPass(run, lang.challenge.expectedOutput);
      setCheckFeedback({
        passed,
        missing: [],
        matched: passed ? 1 : 0,
        total: 1,
        mode: 'live',
        stdout: run.stdout ?? '',
        stderr: run.stderr ?? '',
        buildStderr: run.buildStderr ?? '',
        exitCode: run.exitCode ?? '',
        result: run.result ?? run.buildResult ?? '',
        time: run.time,
        memory: run.memory,
      });
      if (passed) {
        onMarkChallengeComplete(lang.challenge.id);
      }
    } catch {
      applyStaticCheck(true);
    } finally {
      setChecking(false);
    }
  };

  const handleResetCode = () => {
    setCodeDraft(lang.challenge.starterCode);
    setCheckFeedback(null);
  };

  const handleRevealSolution = () => {
    setCodeDraft(lang.challenge.solutionCode);
    setCheckFeedback(null);
  };

  const lineCount = Math.max(codeDraft.split('\n').length, 6);

  const eraLabel =
    lang.era === 'pioneers'
      ? t.programming.eraPioneers
      : lang.era === 'foundations'
        ? t.programming.eraFoundations
        : lang.era === 'web'
          ? t.programming.eraWeb
          : t.programming.eraModern;

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-up">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() => onNavigate({ name: 'programming' })}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C6278] dark:text-slate-300 hover:text-[#6B5CE7] transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.programming.title}</span>
      </button>

      {/* Editorial Monograph Header */}
      <header className="bg-white dark:bg-[#171B2E] rounded-[24px] border border-[#E5E8F2] dark:border-slate-800 overflow-hidden mitq-card">
        <div className="h-1 w-full" style={{ backgroundColor: lang.accent }} />
        <div className="p-6 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-mono text-lg font-bold shrink-0"
                style={{ backgroundColor: `${lang.accent}18`, color: lang.accent }}
              >
                {lang.monogram}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#1B1F33] dark:text-white tracking-tight">
                    {lang.name}
                  </h1>
                  <span className="font-mono text-sm font-semibold text-[#777D91] dark:text-slate-400 tabular-nums">
                    {lang.year}
                  </span>
                </div>
                <p className="text-sm text-[#5C6278] dark:text-slate-400 mt-1">
                  {lang.creator}
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#2F354D] dark:text-slate-200 max-w-2xl leading-relaxed">
                  {lang.tagline[language]}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleTheoryComplete(lang.id)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                prog.theoryDone
                  ? 'bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#15803D] dark:text-[#4ADE80]'
                  : 'bg-[#F3F4FA] dark:bg-[#222742] text-[#20243A] dark:text-white hover:bg-[#E8EBF5] dark:hover:bg-slate-700'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {prog.theoryDone ? t.programming.theoryCompleted : t.programming.markRead}
              </span>
            </button>
          </div>

          {/* Clean Spec Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#ECEEF5] dark:border-slate-800 text-xs">
            <div>
              <dt className="text-[#777D91] dark:text-slate-400 mb-1">
                {t.programming.specEra}
              </dt>
              <dd className="font-semibold text-[#1B1F33] dark:text-white">{eraLabel}</dd>
            </div>
            <div>
              <dt className="text-[#777D91] dark:text-slate-400 mb-1">
                {t.programming.specParadigm}
              </dt>
              <dd className="font-semibold text-[#1B1F33] dark:text-white">
                {lang.paradigms.map((p) => t.programming.paradigms[p]).join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-[#777D91] dark:text-slate-400 mb-1">
                {t.programming.specTyping}
              </dt>
              <dd className="font-semibold text-[#1B1F33] dark:text-white">
                {lang.typing[language]}
              </dd>
            </div>
            <div>
              <dt className="text-[#777D91] dark:text-slate-400 mb-1">
                {t.programming.specExtension}
              </dt>
              <dd className="font-mono font-semibold text-[#1B1F33] dark:text-white">
                {lang.fileExt}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Studio Underline Tabs */}
      <div
        className="flex items-center justify-between sm:justify-start gap-2 sm:gap-7 border-b border-[#E3E6F0] dark:border-slate-800 overflow-x-auto no-scrollbar"
        role="tablist"
      >
        {(
          [
            { id: 'theory', label: t.programming.tabTheory, icon: BookOpen, done: prog.theoryDone },
            { id: 'reference', label: t.programming.tabReference, icon: BookMarked, done: false },
            { id: 'practice', label: t.programming.tabPractice, icon: Code2, done: prog.practiceDone },
            { id: 'quiz', label: t.programming.tabQuiz, icon: HelpCircle, done: false },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`relative pb-3.5 inline-flex items-center gap-1 sm:gap-2 text-[12.5px] sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
                active
                  ? 'text-[#1B1F33] dark:text-white'
                  : 'text-[#6F758A] dark:text-slate-400 hover:text-[#20243A] dark:hover:text-slate-200'
              }`}
            >
              <Icon className="hidden sm:block w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.done && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#18A058]" />
              )}
              {active && (
                <span
                  className="absolute bottom-0 inset-x-0 h-0.5"
                  style={{ backgroundColor: lang.accent }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* THEORY TAB */}
      {tab === 'theory' && (
        <div className="space-y-7">
          {/* Code Specimen Block */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EEF0F7] dark:bg-[#1B2036]">
                <button
                  type="button"
                  onClick={() => setExampleTab('hello')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    exampleTab === 'hello'
                      ? 'bg-white dark:bg-[#2A3152] text-[#1B1F33] dark:text-white shadow-sm'
                      : 'text-[#6F758A] dark:text-slate-400'
                  }`}
                >
                  {lang.helloWorld.title[language]}
                </button>
                <button
                  type="button"
                  onClick={() => setExampleTab('core')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    exampleTab === 'core'
                      ? 'bg-white dark:bg-[#2A3152] text-[#1B1F33] dark:text-white shadow-sm'
                      : 'text-[#6F758A] dark:text-slate-400'
                  }`}
                >
                  {lang.coreExample.title[language]}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setTab('practice')}
                className="text-xs font-bold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline cursor-pointer"
              >
                {t.programming.goToPractice} →
              </button>
            </div>

            <p className="text-sm text-[#5C6278] dark:text-slate-400">
              {activeExample.description[language]}
            </p>

            <CodeBlock
              code={activeExample.code}
              filename={`${exampleTab === 'hello' ? 'hello' : 'example'}${lang.fileExt}`}
              output={activeExample.output}
              copyLabel={t.programming.copyCode}
              copiedLabel={t.programming.copied}
              outputLabel={t.programming.outputLabel}
            />
          </section>

          {/* Editorial Prose Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white dark:bg-[#171B2E] rounded-2xl p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777D91] dark:text-slate-400">
                {t.programming.sectionOverview}
              </h2>
              <p className="text-[14.5px] text-[#2A3046] dark:text-slate-200 leading-relaxed">
                {lang.overview[language]}
              </p>
            </article>

            <article className="bg-white dark:bg-[#171B2E] rounded-2xl p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777D91] dark:text-slate-400">
                {t.programming.sectionHistory}
              </h2>
              <p className="text-[14.5px] text-[#2A3046] dark:text-slate-200 leading-relaxed">
                {lang.history[language]}
              </p>
            </article>

            <article className="bg-white dark:bg-[#171B2E] rounded-2xl p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777D91] dark:text-slate-400">
                {t.programming.sectionPhilosophy}
              </h2>
              <p className="text-[14.5px] text-[#2A3046] dark:text-slate-200 leading-relaxed">
                {lang.philosophy[language]}
              </p>
            </article>

            <article className="bg-white dark:bg-[#171B2E] rounded-2xl p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777D91] dark:text-slate-400">
                {t.programming.sectionModernUse}
              </h2>
              <p className="text-[14.5px] text-[#2A3046] dark:text-slate-200 leading-relaxed">
                {lang.modernUse[language]}
              </p>
            </article>
          </section>

          {/* Strengths vs Tradeoffs */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#1B1F33] dark:text-white pb-2 border-b border-[#DCEEE2] dark:border-emerald-900/60">
                {t.programming.sectionStrengths}
              </h3>
              <ul className="space-y-2">
                {lang.strengths[language].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#2F354D] dark:text-slate-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#18A058] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#1B1F33] dark:text-white pb-2 border-b border-[#F2DCE4] dark:border-rose-900/60">
                {t.programming.sectionTradeoffs}
              </h3>
              <ul className="space-y-2">
                {lang.tradeoffs[language].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#2F354D] dark:text-slate-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DF4F84] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Subtle AI Helper Bridge */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E3E6F0] dark:border-slate-800">
            <p className="text-xs text-[#6F758A] dark:text-slate-400">
              {t.programming.askAiNote}
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  name: 'ai',
                  initialPrompt:
                    language === 'ru'
                      ? `Объясни основы языка ${lang.name} простыми словами с примером.`
                      : language === 'en'
                        ? `Explain the fundamentals of ${lang.name} simply with an example.`
                        : `Բացատրի՛ր ${lang.name} ծրագրավորման լեզվի հիմունքները պարզ օրինակով։`,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF] text-xs font-bold hover:opacity-90 transition cursor-pointer shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.programming.askAiButton}</span>
            </button>
          </div>
        </div>
      )}

      {/* REFERENCE HANDBOOK TAB */}
      {tab === 'reference' && reference && (
        <div className="space-y-6">
          {/* Editorial Intro */}
          <div className="border-l-2 pl-4 py-0.5" style={{ borderColor: lang.accent }}>
            <p className="text-sm sm:text-[15px] text-[#2A3046] dark:text-slate-200 leading-relaxed">
              {reference.intro[language]}
            </p>
          </div>

          {/* Quick Jump Index */}
          <nav
            aria-label={t.programming.refContents}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 border-b border-[#E5E8F2] dark:border-slate-800 text-xs"
          >
            <span className="font-semibold uppercase tracking-wider text-[#777D91] dark:text-slate-400">
              {t.programming.refContents}:
            </span>
            {reference.sections.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#ref-${lang.id}-${sec.id}`}
                className="font-semibold text-[#5C4ED1] dark:text-[#AFA4FF] hover:underline whitespace-nowrap"
              >
                {idx + 1}. {sec.title[language]}
              </a>
            ))}
            <a
              href={`#ref-${lang.id}-cheatsheet`}
              className="font-semibold text-[#5C4ED1] dark:text-[#AFA4FF] hover:underline whitespace-nowrap"
            >
              {t.programming.refCheatsheet}
            </a>
          </nav>

          {/* 6 Handbook Sections */}
          <div className="space-y-6">
            {reference.sections.map((sec, idx) => (
              <article
                key={sec.id}
                id={`ref-${lang.id}-${sec.id}`}
                className="bg-white dark:bg-[#171B2E] rounded-2xl p-5 sm:p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-3.5 scroll-mt-6"
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className="font-mono text-xs font-bold tabular-nums"
                    style={{ color: lang.accent }}
                  >
                    0{idx + 1}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-[#1B1F33] dark:text-white">
                    {sec.title[language]}
                  </h2>
                </div>
                <p className="text-sm text-[#4A5068] dark:text-slate-300 leading-relaxed">
                  {sec.summary[language]}
                </p>
                <CodeBlock
                  code={sec.code}
                  filename={`${sec.id}${lang.fileExt}`}
                  copyLabel={t.programming.copyCode}
                  copiedLabel={t.programming.copied}
                  outputLabel={t.programming.outputLabel}
                />
                {sec.note && (
                  <p className="text-xs text-[#6F758A] dark:text-slate-400 leading-relaxed">
                    {sec.note[language]}
                  </p>
                )}
              </article>
            ))}
          </div>

          {/* Quick Syntax Cheatsheet Table */}
          <section
            id={`ref-${lang.id}-cheatsheet`}
            className="bg-white dark:bg-[#171B2E] rounded-2xl p-5 sm:p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-3 scroll-mt-6"
          >
            <h2 className="text-base sm:text-lg font-bold text-[#1B1F33] dark:text-white">
              {t.programming.refCheatsheet} · {lang.name}
            </h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full text-left border-collapse min-w-[340px]">
                <thead>
                  <tr className="border-b border-[#E5E8F2] dark:border-slate-800 text-[11px] uppercase tracking-wider text-[#777D91] dark:text-slate-400">
                    <th className="py-2 pr-4 font-semibold">{t.programming.refKeyword}</th>
                    <th className="py-2 font-semibold">{t.programming.refDescription}</th>
                  </tr>
                </thead>
                <tbody>
                  {reference.cheatsheet.map((row, i) => (
                    <tr
                      key={i}
                      className="border-t border-[#ECEEF5] dark:border-slate-800/80 first:border-t-0"
                    >
                      <td className="py-2.5 pr-4 font-mono text-xs sm:text-[13px] font-semibold text-[#5C4ED1] dark:text-[#C2B5FF] whitespace-nowrap">
                        {row.token}
                      </td>
                      <td className="py-2.5 text-sm text-[#383E54] dark:text-slate-200">
                        {row.description[language]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* On-demand downloaded full guide (0 bytes in main bundle) */}
          <FullDocViewer
            langId={lang.id}
            langName={lang.name}
            fileExt={lang.fileExt}
            uiLang={language}
            accent={lang.accent}
            copyLabel={t.programming.copyCode}
            copiedLabel={t.programming.copied}
            outputLabel={t.programming.outputLabel}
          />
        </div>
      )}

      {/* PRACTICE LAB TAB */}
      {tab === 'practice' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-[#171B2E] rounded-2xl p-5 sm:p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#1B1F33] dark:text-white">
                {lang.challenge.title[language]}
              </h2>
              {prog.practiceDone && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.programming.challengeSolved}</span>
                </span>
              )}
            </div>
            <p className="text-sm text-[#4A5068] dark:text-slate-300 leading-relaxed">
              {lang.challenge.prompt[language]}
            </p>
            <p className="text-xs text-[#777D91] dark:text-slate-400">
              {t.programming.safeCheckNote}
            </p>
          </div>

          {/* Interactive Code Editor Surface */}
          <div className="rounded-2xl overflow-hidden bg-[#121626] border border-[#242B45] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#181D31] border-b border-[#242B45]">
              <span className="font-mono text-xs text-[#A3ACC8]">
                practice{lang.fileExt}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#F7C679] hover:bg-white/10 transition cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{t.programming.hintButton}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRevealSolution}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#B9C2DE] hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  {t.programming.showSolution}
                </button>
                <button
                  type="button"
                  onClick={handleResetCode}
                  aria-label={t.common.reset}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#B9C2DE] hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.common.reset}</span>
                </button>
              </div>
            </div>

            {showHint && (
              <div className="px-4 py-2.5 bg-[#1E233A] border-b border-[#2B3352] text-xs text-[#F9DFAD] leading-relaxed">
                {lang.challenge.hint[language]}
              </div>
            )}

            <div className="flex font-mono text-[13px] leading-[1.68]">
              <div
                aria-hidden="true"
                className="select-none py-4 px-3 text-right text-[#4D5675] bg-[#0F1322] border-r border-[#1F253D] tabular-nums min-w-[44px]"
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={codeDraft}
                onChange={(e) => {
                  setCodeDraft(e.target.value);
                  if (checkFeedback) setCheckFeedback(null);
                }}
                aria-label={lang.challenge.title[language]}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                readOnly={checking}
                rows={lineCount}
                className="flex-1 w-full py-4 px-4 bg-[#121626] text-[#EEF2FA] focus:outline-none resize-y leading-[1.68] min-h-[160px]"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0C0F1C] border-t border-[#242B45]">
              <span className="font-mono text-[11px] text-[#7D87A6] truncate">
                {t.programming.expectedLabel}: {lang.challenge.expectedOutput.replace(/\n/g, ' · ')}
              </span>
              <button
                type="button"
                onClick={() => void handleRunCheck()}
                disabled={checking}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6B5CE7] hover:bg-[#5B4BD6] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold transition cursor-pointer shrink-0"
              >
                {checking ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-white" />
                )}
                <span>{checking ? t.programming.runBusy : t.programming.checkSolution}</span>
              </button>
            </div>
          </div>

          {/* Check Result Console */}
          {checkFeedback && (
            <div
              role="status"
              className={`rounded-2xl p-4 sm:p-5 border text-sm ${
                checkFeedback.passed
                  ? 'bg-[#E4F5E9] dark:bg-[#173022] border-[#BBE5C8] dark:border-emerald-800 text-[#14532D] dark:text-[#BBF7D0]'
                  : 'bg-[#FFF7E6] dark:bg-[#352915] border-[#F6DFB0] dark:border-amber-800 text-[#7C4A03] dark:text-[#FDE68A]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {checkFeedback.passed ? (
                  <Terminal className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                )}
                <div className="space-y-2.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="font-bold">
                      {checkFeedback.passed
                        ? t.programming.checkPassed
                        : checkFeedback.mode === 'live'
                          ? t.programming.runOutputMismatch
                          : `${t.programming.checkIncomplete} (${checkFeedback.matched}/${checkFeedback.total})`}
                    </div>
                    {checkFeedback.mode === 'live' && (
                      <span className="rounded-full bg-black/5 dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        {t.programming.runLiveBadge}
                      </span>
                    )}
                  </div>

                  {checkFeedback.mode === 'live' ? (
                    <div className="space-y-2.5">
                      {((checkFeedback.exitCode ?? '') !== '' || checkFeedback.time) && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono opacity-80">
                          {(checkFeedback.exitCode ?? '') !== '' && (
                            <span>
                              {t.programming.runExitLabel}: {checkFeedback.exitCode}
                            </span>
                          )}
                          {checkFeedback.time && (
                            <span>
                              {t.programming.runTimeLabel}: {checkFeedback.time}s
                            </span>
                          )}
                        </div>
                      )}

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                          {t.programming.outputLabel}
                        </div>
                        <pre className="font-mono text-xs bg-[#0E1A14] text-[#86EFAC] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap mt-1 max-h-52 overflow-auto">
                          {(checkFeedback.stdout ?? '').trim()
                            ? checkFeedback.stdout
                            : checkFeedback.passed
                              ? lang.challenge.expectedOutput
                              : t.programming.runNoOutput}
                        </pre>
                      </div>

                      {(checkFeedback.buildStderr ?? '').trim() && (
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                            {t.programming.runCompileLabel}
                          </div>
                          <pre className="font-mono text-xs bg-[#2A1A1A] text-[#FCA5A5] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap mt-1 max-h-52 overflow-auto">
                            {checkFeedback.buildStderr}
                          </pre>
                        </div>
                      )}

                      {(checkFeedback.stderr ?? '').trim() && (
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                            {t.programming.runErrorLabel}
                          </div>
                          <pre className="font-mono text-xs bg-[#2A1A1A] text-[#FCA5A5] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap mt-1 max-h-52 overflow-auto">
                            {checkFeedback.stderr}
                          </pre>
                        </div>
                      )}

                      {!checkFeedback.passed && (
                        <p className="text-xs leading-relaxed">
                          {t.programming.expectedLabel}:{' '}
                          <span className="font-mono font-bold whitespace-pre-wrap">
                            {lang.challenge.expectedOutput}
                          </span>
                        </p>
                      )}
                    </div>
                  ) : checkFeedback.passed ? (
                    <pre className="font-mono text-xs bg-[#0E1A14] text-[#86EFAC] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap mt-2">
                      {lang.challenge.expectedOutput}
                    </pre>
                  ) : (
                    <p className="text-xs leading-relaxed">
                      {t.programming.missingTokens}:{' '}
                      <span className="font-mono font-bold">
                        {checkFeedback.missing.join(', ')}
                      </span>
                    </p>
                  )}

                  {checkFeedback.mode === 'static' && checkFeedback.fallback && (
                    <p className="text-[11px] leading-relaxed opacity-80">
                      {t.programming.runFallbackStatic}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ TAB */}
      {tab === 'quiz' && (
        <div className="space-y-4">
          {lang.quiz.map((q, qIdx) => {
            const selected = quizSelections[q.id];
            const answered = selected !== undefined;
            const correct = selected === q.correctIndex;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-[#171B2E] rounded-2xl p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-4"
              >
                <div className="font-mono text-xs text-[#777D91] dark:text-slate-400">
                  0{qIdx + 1} / 0{lang.quiz.length}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1B1F33] dark:text-white leading-snug">
                  {q.question[language]}
                </h3>
                <div className="space-y-2">
                  {q.options[language].map((opt, optIdx) => {
                    const isThisSelected = selected === optIdx;
                    const isThisCorrect = optIdx === q.correctIndex;
                    let cls =
                      'border-[#E2E5F0] dark:border-slate-700 bg-[#FAFBFD] dark:bg-[#1E233B] text-[#20243A] dark:text-slate-200 hover:border-[#7566E8]';
                    if (answered) {
                      if (isThisCorrect) {
                        cls =
                          'border-[#18A058] bg-[#E4F5E9] dark:bg-[#173022] text-[#14532D] dark:text-[#BBF7D0]';
                      } else if (isThisSelected) {
                        cls =
                          'border-[#E11D48] bg-[#FCE8EF] dark:bg-[#3A1B27] text-[#9F1239] dark:text-[#FECDD3]';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setQuizSelections((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p
                    className={`text-xs font-medium leading-relaxed pt-2 border-t border-[#ECEEF5] dark:border-slate-800 ${
                      correct
                        ? 'text-[#15803D] dark:text-[#4ADE80]'
                        : 'text-[#B4234B] dark:text-[#FDA4AF]'
                    }`}
                  >
                    {q.explanation[language]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
