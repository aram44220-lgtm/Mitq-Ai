import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { tokenizeCodeLine, type CodeTokenKind } from '../../utils/codeCheck';

interface CodeBlockProps {
  code: string;
  filename: string;
  output?: string;
  copyLabel: string;
  copiedLabel: string;
  outputLabel?: string;
}

const TOKEN_CLASSES: Record<CodeTokenKind, string> = {
  comment: 'text-[#6E7891] italic',
  string: 'text-[#7EE7B8]',
  number: 'text-[#F7C679]',
  keyword: 'text-[#C2B5FF] font-medium',
  type: 'text-[#7CC4FF]',
  plain: 'text-[#E8ECF5]',
};

export function CodeBlock({
  code,
  filename,
  output,
  copyLabel,
  copiedLabel,
  outputLabel = 'Output',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be restricted in headless contexts
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-[#121626] border border-[#242B45] shadow-sm">
      {/* Minimal Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#181D31] border-b border-[#242B45]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5 mr-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A4366]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A4366]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A4366]" />
          </span>
          <span className="font-mono text-xs text-[#A3ACC8] truncate">{filename}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? copiedLabel : copyLabel}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#C2CAE0] hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#7EE7B8]" />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      {/* Code Lines */}
      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.68]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => {
              const tokens = tokenizeCodeLine(line);
              return (
                <tr key={idx}>
                  <td className="select-none pr-4 text-right text-[#4D5675] tabular-nums align-top w-8">
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre text-[#E8ECF5]">
                    {tokens.length === 0
                      ? ' '
                      : tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={TOKEN_CLASSES[tok.kind]}>
                            {tok.value}
                          </span>
                        ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Optional Output Console */}
      {output && (
        <div className="border-t border-[#242B45] bg-[#0C0F1C] px-4 py-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D87A6] mb-1.5">
            <Terminal className="w-3 h-3" />
            <span>{outputLabel}</span>
          </div>
          <pre className="font-mono text-xs text-[#9CEBC7] whitespace-pre-wrap leading-relaxed m-0">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
