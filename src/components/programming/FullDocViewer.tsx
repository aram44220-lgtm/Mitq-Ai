import { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, ChevronDown, ChevronUp, ExternalLink, Loader2 } from 'lucide-react';
import type { Language } from '../../types/app';
import { CodeBlock } from './CodeBlock';

interface ManifestEntry {
  en: boolean;
  ru: boolean;
  hy: boolean;
  sources: Partial<Record<Language, string>>;
}

interface DocPayload {
  lang: Language;
  source: string;
  url: string;
  body: string;
}

type MdBlock =
  | { type: 'h'; level: 1 | 2 | 3; text: string }
  | { type: 'code'; code: string }
  | { type: 'list'; items: string[] }
  | { type: 'p'; text: string };

const LABELS: Record<
  Language,
  {
    title: string;
    subtitle: string;
    open: string;
    close: string;
    loading: string;
    unavailable: string;
    sourceLabel: string;
    error: string;
    switchHint: string;
  }
> = {
  hy: {
    title: 'Ընդլայնված ուղեցույց',
    subtitle: 'Ներբեռնված բաց տեղեկատու՝ բեռնվում է միայն բացելիս, որպեսզի հավելվածը մնա թեթև։',
    open: 'Բացել ամբողջ ուղեցույցը',
    close: 'Թաքցնել',
    loading: 'Բեռնվում է…',
    unavailable: 'Հայերեն բնագիրը դեռ հասանելի չէ այս լեզվի համար։ Կարող ես ընտրել ռուսերեն կամ անգլերեն տարբերակը։',
    sourceLabel: 'Աղբյուր',
    error: 'Չհաջողվեց բեռնել ֆայլը։',
    switchHint: 'Տարբերակ',
  },
  ru: {
    title: 'Расширенное руководство',
    subtitle: 'Загружается только при открытии, чтобы приложение оставалось лёгким и быстрым.',
    open: 'Открыть полное руководство',
    close: 'Скрыть',
    loading: 'Загрузка…',
    unavailable: 'Полная версия на выбранном языке недоступна. Переключите версию ниже.',
    sourceLabel: 'Источник',
    error: 'Не удалось загрузить справочник.',
    switchHint: 'Язык текста',
  },
  en: {
    title: 'Extended guide',
    subtitle: 'Loaded on demand only when opened so the app stays small and fast.',
    open: 'Open full guide',
    close: 'Hide',
    loading: 'Loading…',
    unavailable: 'Not available in this language yet. Switch to another edition below.',
    sourceLabel: 'Source',
    error: 'Could not load the reference file.',
    switchHint: 'Edition',
  },
};

let manifestCache: Record<string, ManifestEntry> | null = null;
const docCache = new Map<string, DocPayload>();

async function loadManifest(): Promise<Record<string, ManifestEntry>> {
  if (manifestCache) return manifestCache;
  const res = await fetch('/docs/manifest.json');
  if (!res.ok) throw new Error('manifest_load_failed');
  manifestCache = (await res.json()) as Record<string, ManifestEntry>;
  return manifestCache;
}

async function loadDoc(langId: string, docLang: Language): Promise<DocPayload> {
  const key = `${langId}.${docLang}`;
  const cached = docCache.get(key);
  if (cached) return cached;
  const res = await fetch(`/docs/${key}.json`);
  if (!res.ok) throw new Error('doc_load_failed');
  const payload = (await res.json()) as DocPayload;
  docCache.set(key, payload);
  return payload;
}

function parseSimpleMarkdown(input: string): MdBlock[] {
  const lines = input.split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      const joined = codeLines.join('\n').replace(/\n+$/, '');
      if (joined.trim().length > 0) {
        blocks.push({ type: 'code', code: joined });
      }
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = Math.min(3, headingMatch[1].length) as 1 | 2 | 3;
      const text = headingMatch[2].replace(/\*\*/g, '').replace(/`/g, '').trim();
      if (text) blocks.push({ type: 'h', level, text });
      i += 1;
      continue;
    }

    // Bullet list
    if (/^[-*]\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'));
        i += 1;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^[-*]\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    const text = paraLines
      .join(' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^=+\s*$/, '')
      .replace(/^-+\s*$/, '')
      .trim();
    if (text) {
      blocks.push({ type: 'p', text });
    }
  }

  return blocks;
}

interface FullDocViewerProps {
  langId: string;
  langName: string;
  fileExt: string;
  uiLang: Language;
  accent: string;
  copyLabel: string;
  copiedLabel: string;
  outputLabel: string;
}

export function FullDocViewer({
  langId,
  langName,
  fileExt,
  uiLang,
  accent,
  copyLabel,
  copiedLabel,
  outputLabel,
}: FullDocViewerProps) {
  const L = LABELS[uiLang];
  const [expanded, setExpanded] = useState(false);
  const [manifest, setManifest] = useState<ManifestEntry | null>(null);
  const [docLang, setDocLang] = useState<Language>(uiLang);
  const [payload, setPayload] = useState<DocPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Reset when switching language card or UI language
  useEffect(() => {
    setDocLang(uiLang);
    setPayload(null);
    setError(false);
  }, [langId, uiLang]);

  useEffect(() => {
    if (!expanded) return;
    let cancelled = false;
    setLoading(true);
    setError(false);

    (async () => {
      try {
        const all = await loadManifest();
        if (cancelled) return;
        const entry = all[langId];
        setManifest(entry ?? null);
        if (!entry || !entry[docLang]) {
          setPayload(null);
          setLoading(false);
          return;
        }
        const doc = await loadDoc(langId, docLang);
        if (!cancelled) {
          setPayload(doc);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [expanded, langId, docLang]);

  const blocks = useMemo(
    () => (payload ? parseSimpleMarkdown(payload.body) : []),
    [payload]
  );

  const kbLabel = useMemo(() => {
    if (!payload) return '';
    const kb = new Blob([payload.body]).size / 1024;
    return `${kb < 1 ? kb.toFixed(1) : Math.round(kb)} KB`;
  }, [payload]);

  const availableEditions: { code: Language; label: string }[] = manifest
    ? [
        ...(manifest.hy ? [{ code: 'hy' as const, label: 'Հայ' }] : []),
        ...(manifest.ru ? [{ code: 'ru' as const, label: 'Рус' }] : []),
        ...(manifest.en ? [{ code: 'en' as const, label: 'Eng' }] : []),
      ]
    : [];

  return (
    <section className="bg-white dark:bg-[#171B2E] rounded-2xl p-5 sm:p-6 border border-[#E5E8F2] dark:border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accent}18`, color: accent }}
          >
            <BookOpenCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#1B1F33] dark:text-white">
              {L.title} · {langName}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F758A] dark:text-slate-400 leading-relaxed mt-0.5">
              {L.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCE0EE] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#1B1F33] dark:text-white hover:bg-[#F5F6FC] dark:hover:bg-slate-800 transition cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>{expanded ? L.close : L.open}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div className="pt-3 border-t border-[#ECEEF5] dark:border-slate-800 space-y-4">
          {availableEditions.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777D91] dark:text-slate-400">
                  {L.switchHint}:
                </span>
                <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F2F4FA] dark:bg-slate-800">
                  {availableEditions.map((ed) => {
                    const active = docLang === ed.code;
                    return (
                      <button
                        key={ed.code}
                        type="button"
                        onClick={() => setDocLang(ed.code)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#171B2E] text-[#1B1F33] dark:text-white shadow-sm'
                            : 'text-[#6F758A] dark:text-slate-400 hover:text-[#1B1F33] dark:hover:text-white'
                        }`}
                      >
                        {ed.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {payload && (
                <div className="flex items-center gap-3 text-xs text-[#6F758A] dark:text-slate-400">
                  <span className="font-mono tabular-nums">{kbLabel}</span>
                  <a
                    href={payload.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#5C4ED1] dark:text-[#B8ACFF] hover:underline"
                  >
                    <span>
                      {L.sourceLabel}: {payload.source}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          )}

          {loading && (
            <div className="flex items-center gap-2 py-6 justify-center text-sm text-[#6F758A] dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{L.loading}</span>
            </div>
          )}

          {!loading && error && (
            <p className="text-sm text-[#C81E52] dark:text-[#FDA4AF] py-3">{L.error}</p>
          )}

          {!loading && !error && manifest && !manifest[docLang] && (
            <p className="text-sm text-[#5E647A] dark:text-slate-300 leading-relaxed py-2">
              {L.unavailable}
            </p>
          )}

          {!loading && !error && payload && (
            <div className="space-y-4">
              {blocks.map((block, idx) => {
                if (block.type === 'h') {
                  if (block.level === 1) {
                    return (
                      <h3
                        key={idx}
                        className="text-lg font-bold text-[#1B1F33] dark:text-white pt-2"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.level === 2) {
                    return (
                      <h4
                        key={idx}
                        className="text-base font-bold text-[#1B1F33] dark:text-white pt-2"
                      >
                        {block.text}
                      </h4>
                    );
                  }
                  return (
                    <h5
                      key={idx}
                      className="text-sm font-bold text-[#383E54] dark:text-slate-200 pt-1"
                    >
                      {block.text}
                    </h5>
                  );
                }

                if (block.type === 'code') {
                  return (
                    <CodeBlock
                      key={idx}
                      code={block.code}
                      filename={`guide${fileExt}`}
                      copyLabel={copyLabel}
                      copiedLabel={copiedLabel}
                      outputLabel={outputLabel}
                    />
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul
                      key={idx}
                      className="space-y-1.5 pl-4 text-sm text-[#383E54] dark:text-slate-300 list-disc leading-relaxed"
                    >
                      {block.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <p
                    key={idx}
                    className="text-sm text-[#383E54] dark:text-slate-300 leading-relaxed"
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
