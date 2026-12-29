import type { LocalizedText } from '../../types/app';

export type ProgrammingEra = 'pioneers' | 'foundations' | 'web' | 'modern';

export type ProgrammingParadigm =
  | 'imperative'
  | 'functional'
  | 'oop'
  | 'systems'
  | 'logic'
  | 'scripting'
  | 'query'
  | 'concurrent';

export interface CodeExample {
  title: LocalizedText;
  description: LocalizedText;
  code: string;
  output: string;
}

export interface CodeChallenge {
  id: string;
  title: LocalizedText;
  prompt: LocalizedText;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  hint: LocalizedText;
  /** Safe static tokens/regex strings that must be present in user's code */
  requiredPatterns: string[];
  caseInsensitive?: boolean;
}

export interface CodeQuizItem {
  id: string;
  question: LocalizedText;
  options: { hy: string[]; ru: string[]; en: string[] };
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ReferenceSection {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  code: string;
  note?: LocalizedText;
}

export interface CheatsheetRow {
  token: string;
  description: LocalizedText;
}

export interface LanguageReference {
  intro: LocalizedText;
  sections: ReferenceSection[];
  cheatsheet: CheatsheetRow[];
}

export interface ProgrammingLanguage {
  id: string;
  name: string;
  monogram: string;
  accent: string;
  year: number;
  era: ProgrammingEra;
  creator: string;
  fileExt: string;
  paradigms: ProgrammingParadigm[];
  typing: LocalizedText;
  tagline: LocalizedText;
  overview: LocalizedText;
  history: LocalizedText;
  philosophy: LocalizedText;
  modernUse: LocalizedText;
  strengths: { hy: string[]; ru: string[]; en: string[] };
  tradeoffs: { hy: string[]; ru: string[]; en: string[] };
  helloWorld: CodeExample;
  coreExample: CodeExample;
  challenge: CodeChallenge;
  quiz: CodeQuizItem[];
}
