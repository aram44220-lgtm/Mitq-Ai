import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Search } from 'lucide-react';
import {
  PROGRAMMING_LANGUAGES,
  type ProgrammingEra,
  type ProgrammingParadigm,
} from '../../data/programming';
import type { Translations } from '../../constants/i18n';
import type { AppScreen, PersistedState } from '../../types/app';
import { calculateLanguageProgress, filterProgrammingLanguages } from '../../utils/codeCheck';

interface ProgrammingHubViewProps {
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
}

const TIMELINE_MILESTONES = [
  'plankalkul',
  'fortran',
  'lisp',
  'cobol',
  'c',
  'sql',
  'python',
  'javascript',
  'go',
  'rust',
  'zig',
];

const PARADIGM_OPTIONS: ('all' | ProgrammingParadigm)[] = [
  'all',
  'imperative',
  'oop',
  'functional',
  'systems',
  'scripting',
  'query',
  'logic',
  'concurrent',
];

export function ProgrammingHubView({ state, t, onNavigate }: ProgrammingHubViewProps) {
  const { language } = state.settings;
  const [query, setQuery] = useState('');
  const [era, setEra] = useState<'all' | ProgrammingEra>('all');
  const [paradigm, setParadigm] = useState<'all' | ProgrammingParadigm>('all');

  const completedLangIds = state.completedCodeLangIds ?? [];
  const completedChallengeIds = state.completedCodeChallengeIds ?? [];

  const filtered = useMemo(
    () =>
      filterProgrammingLanguages(PROGRAMMING_LANGUAGES, {
        query,
        era,
        paradigm,
        locale: language,
      }),
    [query, era, paradigm, language]
  );

  const eraTabs: { id: 'all' | ProgrammingEra; label: string; range?: string }[] = [
    { id: 'all', label: t.programming.eraAll },
    { id: 'pioneers', label: t.programming.eraPioneers, range: '1945–1964' },
    { id: 'foundations', label: t.programming.eraFoundations, range: '1970–1987' },
    { id: 'web', label: t.programming.eraWeb, range: '1990–1995' },
    { id: 'modern', label: t.programming.eraModern, range: '2000–2016' },
  ];

  const milestones = useMemo(
    () =>
      TIMELINE_MILESTONES.map((id) => PROGRAMMING_LANGUAGES.find((l) => l.id === id)).filter(
        (item): item is NonNullable<typeof item> => Boolean(item)
      ),
    []
  );

  const solvedCount = completedChallengeIds.length;
  const readCount = completedLangIds.length;

  return (
    <div className="space-y-7 animate-fade-up">
      {/* Editorial Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#E3E6F0] dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B5CE7] dark:text-[#AFA4FF] mb-2">
            {t.programming.kicker}
          </p>
          <h1 className="text-3xl sm:text-[38px] font-bold text-[#1B1F33] dark:text-white tracking-[-0.025em] leading-[1.12]">
            {t.programming.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#5C6278] dark:text-slate-400 leading-relaxed">
            {t.programming.subtitle}
          </p>
        </div>

        {/* Calm Monospaced Index Stats (No Card Box Soup) */}
        <dl className="flex items-center gap-6 sm:gap-8 shrink-0">
          <div>
            <dt className="text-[11px] font-medium text-[#777D91] dark:text-slate-400">
              {t.programming.statLanguages}
            </dt>
            <dd className="font-mono text-2xl font-bold text-[#1B1F33] dark:text-white tabular-nums mt-0.5">
              {PROGRAMMING_LANGUAGES.length}
            </dd>
          </div>
          <div className="w-px h-9 bg-[#E3E6F0] dark:bg-slate-800" aria-hidden="true" />
          <div>
            <dt className="text-[11px] font-medium text-[#777D91] dark:text-slate-400">
              {t.programming.statSpan}
            </dt>
            <dd className="font-mono text-2xl font-bold text-[#1B1F33] dark:text-white tabular-nums mt-0.5">
              71
              <span className="text-sm font-semibold text-[#777D91] ml-0.5">
                {language === 'hy' ? 'տ' : language === 'ru' ? 'г' : 'y'}
              </span>
            </dd>
          </div>
          <div className="w-px h-9 bg-[#E3E6F0] dark:bg-slate-800" aria-hidden="true" />
          <div>
            <dt className="text-[11px] font-medium text-[#777D91] dark:text-slate-400">
              {t.programming.statCompleted}
            </dt>
            <dd className="font-mono text-2xl font-bold text-[#6B5CE7] dark:text-[#AFA4FF] tabular-nums mt-0.5">
              {readCount + solvedCount}
            </dd>
          </div>
        </dl>
      </header>

      {/* Interactive Chronological Timeline Strip */}
      <section aria-label={t.programming.timelineLabel} className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6F758A] dark:text-slate-400">
            {t.programming.timelineLabel}
          </h2>
          <span className="font-mono text-xs text-[#777D91] dark:text-slate-500 tabular-nums">
            1945 — 2016
          </span>
        </div>

        <div className="overflow-x-auto pb-2 -mx-1 px-1">
          <div className="relative min-w-[920px] pt-2 pb-1">
            <div
              className="absolute left-2 right-2 top-[22px] h-px bg-[#DDE1EE] dark:bg-slate-700"
              aria-hidden="true"
            />
            <div className="grid grid-cols-11 gap-2 relative">
              {milestones.map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'programming-lang', langId: lang.id })}
                  className="group flex flex-col items-start text-left cursor-pointer"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#777D91] dark:text-slate-400 tabular-nums mb-1.5 group-hover:text-[#1B1F33] dark:group-hover:text-white transition">
                    {lang.year}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full ring-4 ring-[#F7F8FC] dark:ring-[#0F1221] transition-transform group-hover:scale-125"
                    style={{ backgroundColor: lang.accent }}
                  />
                  <span className="mt-2 text-xs font-bold text-[#20243A] dark:text-slate-200 group-hover:text-[#6B5CE7] dark:group-hover:text-[#AFA4FF] transition truncate max-w-full">
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Era Tabs + Search + Paradigm Filter */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#E3E6F0] dark:border-slate-800">
          <div
            className="flex items-center gap-5 overflow-x-auto pb-0 -mb-px"
            role="tablist"
            aria-label={t.programming.filterEraLabel}
          >
            {eraTabs.map((tab) => {
              const active = era === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEra(tab.id)}
                  className={`relative pb-3 text-sm font-semibold whitespace-nowrap transition cursor-pointer shrink-0 flex items-baseline gap-1.5 ${
                    active
                      ? 'text-[#1B1F33] dark:text-white'
                      : 'text-[#6F758A] dark:text-slate-400 hover:text-[#20243A] dark:hover:text-slate-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.range && (
                    <span className="font-mono text-[10px] opacity-65 tabular-nums">
                      {tab.range}
                    </span>
                  )}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#6B5CE7] dark:bg-[#AFA4FF]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#878DA1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.programming.searchPlaceholder}
              aria-label={t.programming.searchPlaceholder}
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white dark:bg-[#171B2E] border border-[#E2E5F0] dark:border-slate-700 text-sm text-[#20243A] dark:text-white placeholder:text-[#8E94A8] focus:outline-none focus:ring-2 focus:ring-[#7566E8]/30 focus:border-[#7566E8]"
            />
          </div>

          <div className="relative sm:min-w-[210px]">
            <select
              value={paradigm}
              onChange={(e) => setParadigm(e.target.value as 'all' | ProgrammingParadigm)}
              aria-label={t.programming.paradigmLabel}
              className="w-full h-11 pl-3.5 pr-9 rounded-xl appearance-none bg-white dark:bg-[#171B2E] border border-[#E2E5F0] dark:border-slate-700 text-sm font-medium text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]/30 cursor-pointer"
            >
              {PARADIGM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'all' ? t.programming.paradigmAll : t.programming.paradigms[opt]}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#777D91] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#171B2E] border border-[#E5E8F2] dark:border-slate-800">
          <p className="text-base font-bold text-[#20243A] dark:text-white">
            {t.programming.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setEra('all');
              setParadigm('all');
            }}
            className="mt-3 text-sm font-semibold text-[#6B5CE7] dark:text-[#AFA4FF] hover:underline cursor-pointer"
          >
            {t.common.reset}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((lang) => {
            const prog = calculateLanguageProgress(
              lang.id,
              completedLangIds,
              completedChallengeIds,
              lang.challenge.id
            );
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => onNavigate({ name: 'programming-lang', langId: lang.id })}
                className="group relative text-left bg-white dark:bg-[#171B2E] rounded-2xl border border-[#E5E8F2] dark:border-slate-800 overflow-hidden hover:border-[#C7CBE0] dark:hover:border-slate-600 transition-all hover:-translate-y-0.5 flex flex-col cursor-pointer mitq-card"
              >
                {/* Hairline Accent Top Rule */}
                <div className="h-[3px] w-full" style={{ backgroundColor: lang.accent }} />

                <div className="p-5 flex-1 flex flex-col">
                  {/* Top Row: Monogram + Year */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center font-mono text-sm font-bold tracking-tight shrink-0"
                      style={{
                        backgroundColor: `${lang.accent}15`,
                        color: lang.accent,
                      }}
                    >
                      {lang.monogram}
                    </div>
                    <div className="flex items-center gap-2">
                      {prog.percent === 100 && (
                        <span
                          className="w-5 h-5 rounded-full bg-[#E4F5E9] dark:bg-[#1B3A26] text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center"
                          title={t.common.completed}
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      )}
                      <span className="font-mono text-xs font-semibold text-[#777D91] dark:text-slate-400 tabular-nums">
                        {lang.year}
                      </span>
                    </div>
                  </div>

                  {/* Title & Creator */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#1B1F33] dark:text-white tracking-tight group-hover:text-[#6B5CE7] dark:group-hover:text-[#AFA4FF] transition">
                      {lang.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#9AA0B5] group-hover:text-[#6B5CE7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
                  </div>
                  <p className="text-xs text-[#777D91] dark:text-slate-400 mt-0.5 truncate">
                    {lang.creator}
                  </p>

                  {/* Concise Description */}
                  <p className="mt-3 text-[13px] text-[#4A5068] dark:text-slate-300 leading-relaxed line-clamp-2 flex-1">
                    {lang.tagline[language]}
                  </p>

                  {/* Footer Metadata */}
                  <div className="mt-4 pt-3 border-t border-[#F0F2F7] dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-[#5C6278] dark:text-slate-400 truncate">
                      {lang.paradigms.map((p) => t.programming.paradigms[p]).join(' · ')}
                    </span>
                    <span className="font-mono text-[#777D91] dark:text-slate-500 shrink-0">
                      {lang.fileExt}
                    </span>
                  </div>

                  {/* Subtle progress line only when started */}
                  {prog.percent > 0 && (
                    <div className="mt-2.5 h-1 rounded-full bg-[#ECEEF5] dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${prog.percent}%`, backgroundColor: lang.accent }}
                      />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
