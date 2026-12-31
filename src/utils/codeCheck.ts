import type { LocalizedText } from '../types/app';

export interface CodeCheckResult {
  passed: boolean;
  matchedCount: number;
  totalCount: number;
  missingPatterns: string[];
}

export type CodeTokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'type' | 'plain';

export interface CodeToken {
  kind: CodeTokenKind;
  value: string;
}

const CODE_KEYWORDS = new Set([
  'if', 'else', 'elif', 'then', 'endif', 'end', 'for', 'while', 'do', 'return', 'def', 'defun',
  'fn', 'func', 'function', 'fun', 'let', 'var', 'const', 'val', 'mut', 'int', 'float', 'double',
  'char', 'void', 'bool', 'string', 'struct', 'class', 'object', 'module', 'import', 'include',
  'use', 'package', 'public', 'private', 'static', 'new', 'print', 'println', 'printf', 'puts',
  'echo', 'write', 'display', 'select', 'from', 'where', 'insert', 'into', 'values', 'program',
  'begin', 'procedure', 'division', 'section', 'identification', 'data', 'working-storage', 'stop',
  'run', 'mov', 'eax', 'ebx', 'int', 'syscall', 'global', 'fmt', 'pub', 'match', 'case', 'switch',
  'when', 'true', 'false', 'nil', 'null', 'none', 'and', 'or', 'not', 'in', 'is', 'spawn',
  'receive', 'after', 'lambda', 'setq', 'format', 'car', 'cdr', 'cons', 'local', 'dofile',
  'require', 'export', 'type', 'interface', 'extends', 'implements', 'async', 'await', 'try',
  'catch', 'finally', 'throw', 'main', 'std', 'cout', 'using', 'namespace', 'auto', 'defer',
  'go', 'chan', 'impl', 'trait', 'enum', 'io', 'puts', 'p', 'gets', 'each', 'map', 'filter',
  'where', 'order', 'by', 'group', 'having', 'join', 'on', 'as', 'create', 'table', 'primary',
  'key', 'integer', 'text', 'real', 'call', 'subroutine', 'implicit', 'integer', 'character',
  'mov', 'db', 'msg', 'len', 'equ', 'pic', 'value', 'move', 'to', 'perform', 'times', 'writeln',
  'readln', 'uses', 'output', 'console', 'writeline', 'def', 'object', 'extends', 'app', 'val',
  'comptime', 'try', 'const', 'pub', 'stdout', 'print', 'alert', 'document', 'php', 'my', 'say',
  'sub', 'use', 'strict', 'warnings', 'Transcript', 'show', 'cr', 'do', 'end', 'end-display',
]);

/**
 * Removes single-line and block comments while preserving string literals,
 * preprocessor directives like #include, and operators such as != or println!.
 */
export function stripCommentsForCheck(code: string): string {
  // Remove block comments first (/* ... */ and (* ... *))
  const withoutBlocks = code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\(\*[\s\S]*?\*\)/g, '');

  const lines = withoutBlocks.split('\n').map((line) => {
    const trimmed = line.trimStart();
    if (
      trimmed.startsWith('//') ||
      trimmed.startsWith(';') ||
      trimmed.startsWith('*>') ||
      trimmed.startsWith('--') ||
      trimmed.startsWith('!') ||
      trimmed.startsWith('% ') ||
      trimmed.startsWith('# ')
    ) {
      return '';
    }

    // Strip inline comments outside quoted strings
    let inQuote: string | null = null;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inQuote) {
        if (ch === '\\') {
          i += 1;
        } else if (ch === inQuote) {
          inQuote = null;
        }
        continue;
      }
      if (ch === '"' || ch === "'") {
        inQuote = ch;
        continue;
      }
      if (
        (ch === '/' && line[i + 1] === '/') ||
        (ch === '*' && line[i + 1] === '>') ||
        (ch === '-' && line[i + 1] === '-' && (i === 0 || /\s/.test(line[i - 1]))) ||
        (ch === ';' && i > 0 && /\s/.test(line[i - 1])) ||
        (ch === '#' && i > 0 && /\s/.test(line[i - 1]) && (line[i + 1] === ' ' || line[i + 1] === undefined)) ||
        (ch === '!' && i > 0 && /\s/.test(line[i - 1]) && line[i + 1] !== '=')
      ) {
        return line.slice(0, i);
      }
    }
    return line;
  });

  return lines.join('\n');
}

/**
 * Safely evaluates a user's practice code without executing untrusted scripts.
 * Strips comments and checks normalized required syntax tokens deterministically.
 */
export function evaluateCodeChallenge(
  userCode: string,
  requiredPatterns: string[],
  caseInsensitive = true
): CodeCheckResult {
  const cleaned = stripCommentsForCheck(userCode).trim();
  if (!cleaned) {
    return {
      passed: false,
      matchedCount: 0,
      totalCount: requiredPatterns.length,
      missingPatterns: [...requiredPatterns],
    };
  }

  const haystack = caseInsensitive ? cleaned.toLowerCase() : cleaned;
  const missingPatterns: string[] = [];

  for (const pattern of requiredPatterns) {
    const needle = caseInsensitive ? pattern.toLowerCase() : pattern;
    if (!haystack.includes(needle)) {
      missingPatterns.push(pattern);
    }
  }

  const matchedCount = requiredPatterns.length - missingPatterns.length;
  return {
    passed: missingPatterns.length === 0 && requiredPatterns.length > 0,
    matchedCount,
    totalCount: requiredPatterns.length,
    missingPatterns,
  };
}

/** Normalizes captured stdout for comparison with a challenge's expected output. */
export function normalizeProgramOutput(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}

export interface ProgramRunOutcome {
  stdout?: string;
  exitCode?: string;
  result?: string;
  buildResult?: string;
}

/**
 * A live run passes only when compilation and execution succeeded and captured
 * stdout matches the challenge's expected output after whitespace cleanup.
 */
export function didCodeRunPass(run: ProgramRunOutcome, expectedOutput: string): boolean {
  const buildOk = !run.buildResult || run.buildResult === 'success';
  const exitOk = !run.exitCode || run.exitCode.trim() === '0';
  const runOk = run.result === 'success' && exitOk;
  if (!buildOk || !runOk) return false;
  return normalizeProgramOutput(run.stdout ?? '') === normalizeProgramOutput(expectedOutput);
}

/**
 * Pure React-safe syntax tokenizer for displaying multi-language code snippets
 * without dangerouslySetInnerHTML.
 */
export function tokenizeCodeLine(line: string): CodeToken[] {
  const trimmed = line.trimStart();
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('--') ||
    trimmed.startsWith(';') ||
    trimmed.startsWith('*>') ||
    trimmed.startsWith('!') ||
    trimmed.startsWith('% ') ||
    (trimmed.startsWith('(*') && trimmed.endsWith('*)')) ||
    (trimmed.startsWith('/*') && trimmed.endsWith('*/'))
  ) {
    return [{ kind: 'comment', value: line }];
  }

  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Inline strings (single or double quotes)
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\' && j + 1 < line.length) j += 2;
        else j += 1;
      }
      if (j < line.length) j += 1;
      tokens.push({ kind: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Inline double-slash comment
    if (ch === '/' && line[i + 1] === '/') {
      tokens.push({ kind: 'comment', value: line.slice(i) });
      break;
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._xXa-fA-F]/.test(line[j])) j += 1;
      tokens.push({ kind: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Words (identifiers / keywords / types)
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_-]/.test(line[j])) {
        if (line[j] === '-' && (j + 1 >= line.length || !/[A-Za-z]/.test(line[j + 1]))) break;
        j += 1;
      }
      const word = line.slice(i, j);
      const lower = word.toLowerCase();
      if (CODE_KEYWORDS.has(word) || CODE_KEYWORDS.has(lower)) {
        tokens.push({ kind: 'keyword', value: word });
      } else if (/^[A-Z][A-Za-z0-9_]+$/.test(word) && word !== word.toUpperCase()) {
        tokens.push({ kind: 'type', value: word });
      } else {
        tokens.push({ kind: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Punctuation / whitespace
    let j = i;
    while (j < line.length && !/[A-Za-z0-9_"']/.test(line[j])) {
      if (line[j] === '/' && line[j + 1] === '/') break;
      j += 1;
    }
    tokens.push({ kind: 'plain', value: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

export function filterProgrammingLanguages<
  T extends {
    id: string;
    name: string;
    year: number;
    era: string;
    creator: string;
    paradigms: string[];
    tagline: LocalizedText;
  },
>(
  languages: T[],
  options: {
    query: string;
    era: string;
    paradigm: string;
    locale: keyof LocalizedText;
  }
): T[] {
  const q = options.query.trim().toLowerCase();
  return languages.filter((lang) => {
    if (options.era !== 'all' && lang.era !== options.era) return false;
    if (options.paradigm !== 'all' && !lang.paradigms.includes(options.paradigm)) return false;
    if (!q) return true;
    return (
      lang.name.toLowerCase().includes(q) ||
      String(lang.year).includes(q) ||
      lang.creator.toLowerCase().includes(q) ||
      lang.tagline[options.locale].toLowerCase().includes(q) ||
      lang.paradigms.some((p) => p.toLowerCase().includes(q))
    );
  });
}

export function calculateLanguageProgress(
  langId: string,
  completedLangIds: string[],
  completedChallengeIds: string[],
  challengeId: string
): { percent: number; theoryDone: boolean; practiceDone: boolean } {
  const theoryDone = completedLangIds.includes(langId);
  const practiceDone = completedChallengeIds.includes(challengeId);
  const percent = (theoryDone ? 50 : 0) + (practiceDone ? 50 : 0);
  return { percent, theoryDone, practiceDone };
}
