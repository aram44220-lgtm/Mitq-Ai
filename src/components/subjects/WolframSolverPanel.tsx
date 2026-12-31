import { useState } from 'react';
import { AlertCircle, Check, Copy, Loader2, Sparkles } from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { askWolfram, WolframApiError, type WolframAnswer } from '../../services/wolframApi';

const EXAMPLES = [
  'solve x^2 - 5x + 6 = 0',
  'integrate x^2 from 0 to 1',
  '5 miles in km',
  'speed of light in m/s',
];

interface WolframSolverPanelProps {
  accent: string;
  t: Translations;
}

function solverErrorMessage(error: unknown, t: Translations): string {
  if (error instanceof WolframApiError) {
    switch (error.code) {
      case 'invalid':
        return t.subjects.solverErrorInvalid;
      case 'no_result':
        return t.subjects.solverErrorNoResult;
      case 'session_required':
        return t.subjects.solverErrorSession;
      case 'rate_limited':
        return t.subjects.solverErrorRateLimited;
      case 'not_configured':
      case 'auth_failed':
        return t.subjects.solverErrorNotConfigured;
      default:
        return t.subjects.solverErrorUnavailable;
    }
  }
  return t.subjects.solverErrorUnavailable;
}

export function WolframSolverPanel({ accent, t }: WolframSolverPanelProps) {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState<WolframAnswer | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function runSolver(raw: string) {
    if (loading) return;
    const trimmed = raw.trim();
    setError('');
    setCopied(false);
    if (!trimmed) {
      setError(t.subjects.solverErrorInvalid);
      return;
    }
    setLoading(true);
    try {
      const result = await askWolfram(trimmed);
      setAnswer(result);
    } catch (err) {
      setAnswer(null);
      setError(solverErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }

  async function copyAnswer() {
    if (!answer) return;
    try {
      await navigator.clipboard.writeText(answer.answer);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked; the answer stays selectable.
    }
  }

  return (
    <section className="bg-white dark:bg-[#171B2E] rounded-[22px] p-5 sm:p-6 mitq-card space-y-5">
      <div className="flex items-start gap-3.5">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${accent}1A`, color: accent }}
        >
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
            {t.subjects.solverTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[#5A6075] dark:text-slate-300 leading-relaxed">
            {t.subjects.solverSubtitle}
          </p>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void runSolver(query);
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <div className="flex-1 flex items-center gap-2.5 rounded-2xl border border-[#E7E9F2] dark:border-slate-700 bg-[#FAFAFD] dark:bg-[#1B2036] px-4 py-3 focus-within:border-[#7566E8] focus-within:ring-4 focus-within:ring-[#7566E8]/10 transition">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={500}
            dir="ltr"
            placeholder={t.subjects.solverPlaceholder}
            aria-label={t.subjects.solverTitle}
            className="bg-transparent outline-none text-sm w-full text-[#20243A] dark:text-white placeholder:text-[#9BA0B2] dark:placeholder:text-slate-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ backgroundColor: accent }}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>{loading ? t.subjects.solverBusy : t.subjects.solverButton}</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold text-[#8B91A5] dark:text-slate-500">
          {t.subjects.solverExamplesLabel}:
        </span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            disabled={loading}
            onClick={() => {
              setQuery(example);
              void runSolver(example);
            }}
            className="rounded-full bg-[#F3F4F9] dark:bg-[#242A44] hover:bg-[#E9E6FF] dark:hover:bg-[#303762] px-3 py-1 text-xs font-mono font-semibold text-[#4B5165] dark:text-slate-300 transition cursor-pointer disabled:opacity-50"
            dir="ltr"
          >
            {example}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FECDD3] dark:border-[#7F1D1D] bg-[#FFF1F2] dark:bg-[#34131F] p-3.5 flex items-start gap-2.5 text-sm text-[#BE123C] dark:text-[#FDA4AF]"
        >
          <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {answer && (
        <div className="rounded-[20px] border border-[#E6E3FB] dark:border-[#333A5C] bg-gradient-to-br from-[#F5F3FF] to-[#EEF5FF] dark:from-[#242240] dark:to-[#1A2338] p-4 sm:p-5 animate-fade-up">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6556D9] dark:text-[#C9C2FF]">
                {t.subjects.solverAnswerLabel}
              </div>
              <div className="mt-0.5 text-xs font-mono text-[#6F758A] dark:text-slate-400 break-words" dir="ltr">
                {answer.query}
              </div>
            </div>
            <button
              type="button"
              onClick={() => void copyAnswer()}
              aria-label={t.subjects.solverCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 dark:bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-[#4E40C4] dark:text-[#D7D0FF] hover:bg-white dark:hover:bg-white/20 transition cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.subjects.solverCopied : t.subjects.solverCopy}</span>
            </button>
          </div>
          <p
            className="mt-3 text-lg sm:text-xl font-bold text-[#20243A] dark:text-white leading-relaxed whitespace-pre-wrap break-words select-text"
            dir="auto"
          >
            {answer.answer}
          </p>
        </div>
      )}

      <p className="text-[11px] font-medium text-[#8B91A5] dark:text-slate-500">
        {t.subjects.solverPoweredBy}
      </p>
    </section>
  );
}
