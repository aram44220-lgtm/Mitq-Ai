import type { Language } from '../types/app';
import type { Unit, Word } from '../data/languages/course';
import { dueWordIds, type LanguageProgress } from '../services/languageProgress';

export type TaskKind = 'meaning' | 'reverse' | 'listen' | 'write' | 'order';

export interface LessonTask {
  id: string;
  kind: TaskKind;
  word: Word;
  /** UI-side instruction prompt: target word, translation, or sentence meaning. */
  prompt: string;
  /** Expected answer (translation for meaning/listen, target text otherwise). */
  answer: string;
  options: string[];
  /** Token bank for sentence-ordering tasks. */
  parts?: string[];
  /** Localised hint shown under the prompt for order tasks. */
  hint?: string;
}

export type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function tokenizeSentence(sentence: string): string[] {
  return sentence.trim().split(/\s+/).filter(Boolean);
}

function uniqueOptions(correct: string, pool: string[], rng: Rng): string[] {
  const seen = new Set([correct.toLocaleLowerCase()]);
  const distractors: string[] = [];
  for (const candidate of shuffle(pool, rng)) {
    const key = candidate.toLocaleLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    distractors.push(candidate);
    if (distractors.length === 3) break;
  }
  return shuffle([correct, ...distractors], rng);
}

function makeWordTask(
  kind: Exclude<TaskKind, 'order'>,
  word: Word,
  unit: Unit,
  language: Language,
  rng: Rng
): LessonTask {
  const meaning = word.meaning[language];
  if (kind === 'meaning' || kind === 'listen') {
    return {
      id: `${word.id}-${kind}`,
      kind,
      word,
      prompt: word.text,
      answer: meaning,
      options: uniqueOptions(meaning, unit.words.map((item) => item.meaning[language]), rng),
    };
  }
  return {
    id: `${word.id}-${kind}`,
    kind,
    word,
    prompt: meaning,
    answer: word.text,
    options: uniqueOptions(word.text, unit.words.map((item) => item.text), rng),
  };
}

const PRACTICE_CYCLE: Exclude<TaskKind, 'order'>[] = ['meaning', 'reverse', 'listen', 'write'];

/**
 * Builds a varied session for one unit. Every word appears once, the exercise
 * type rotates between sessions, and a sentence-building challenge is inserted
 * after the fourth exercise when the unit has an example sentence.
 */
export function buildUnitTasks(unit: Unit, language: Language, seed = 0, rng: Rng = Math.random): LessonTask[] {
  const offset = Math.abs(Math.floor(seed)) % PRACTICE_CYCLE.length;
  const wordOrder = shuffle(unit.words, rng);
  const tasks = wordOrder.map((word, index) =>
    makeWordTask(PRACTICE_CYCLE[(index + offset) % PRACTICE_CYCLE.length], word, unit, language, rng)
  );
  if (unit.example && tokenizeSentence(unit.example).length > 2) {
    const orderTask: LessonTask = {
      id: `${unit.id}-order`,
      kind: 'order',
      word: wordOrder[0],
      prompt: unit.exampleMeaning?.[language] ?? unit.title[language],
      hint: unit.exampleMeaning?.[language] ?? unit.title[language],
      answer: unit.example,
      options: [],
      parts: shuffle(tokenizeSentence(unit.example), rng),
    };
    tasks.splice(Math.min(4, tasks.length), 0, orderTask);
  }
  return tasks;
}

/**
 * Adaptive review: picks FSRS-due cards first (earliest due date and lowest
 * stability), then chooses a retrieval format based on how mature each card is.
 */
export function buildReviewTasks(
  words: Word[],
  progress: LanguageProgress,
  language: Language,
  seed = 0,
  now = new Date(),
  limit = 12
): LessonTask[] {
  const byId = new Map(words.map((word) => [word.id, word]));
  const due = dueWordIds(progress, now)
    .map((id) => byId.get(id))
    .filter((word): word is Word => Boolean(word))
    .slice(0, limit);
  const pool: Unit = {
    id: 'review',
    title: { hy: '', ru: '', en: '' },
    words: words.filter((word) => progress.cards[word.id]),
  };
  if (pool.words.length < 2) pool.words = words;
  return due.map((word, index) => {
    const card = progress.cards[word.id];
    const mature = Boolean(card && card.reps >= 2 && card.stability >= 4);
    const cycle: Exclude<TaskKind, 'order'>[] = mature
      ? ['reverse', 'listen', 'write', 'meaning']
      : ['meaning', 'listen', 'reverse', 'write'];
    const kind = cycle[(index + seed) % cycle.length];
    return makeWordTask(kind, word, pool, language, () => Math.random());
  });
}

export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[^\p{L}\p{N}' ]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripDiacritics(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '');
}

/** Exact match ignoring case/punctuation, then a tolerant diacritic-insensitive match. */
export function answersMatch(input: string, expected: string): boolean {
  const a = normalizeAnswer(input);
  const b = normalizeAnswer(expected);
  if (!a) return false;
  if (a === b) return true;
  const plainA = stripDiacritics(a);
  const plainB = stripDiacritics(b);
  return plainA.length >= 3 && plainA === plainB;
}

/** Standard Levenshtein distance, used for "almost correct" feedback. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    previous = current;
  }
  return previous[b.length];
}

export function checkTaskAnswer(task: LessonTask, response: string): boolean {
  if (task.kind === 'order') {
    return answersMatch(response, task.answer) || normalizeAnswer(response) === normalizeAnswer(task.answer);
  }
  return answersMatch(response, task.answer);
}

export function isAlmostCorrect(task: LessonTask, response: string): boolean {
  if (checkTaskAnswer(task, response)) return false;
  const distance = levenshtein(normalizeAnswer(response), normalizeAnswer(task.answer));
  return distance > 0 && distance <= (normalizeAnswer(task.answer).length >= 7 ? 2 : 1);
}

export interface XpInput {
  correct: boolean;
  combo: number;
  elapsedMs: number;
  isReview?: boolean;
}

/** XP formula: base 10, combo bonus up to +10, speed bonus +3, review multiplier. */
export function calculateXp({ correct, combo, elapsedMs, isReview = false }: XpInput): number {
  if (!correct) return 0;
  const comboBonus = Math.min(Math.max(combo - 1, 0), 5) * 2;
  const speedBonus = elapsedMs > 0 && elapsedMs < 4500 ? 3 : 0;
  const base = 10 + comboBonus + speedBonus;
  return Math.round(base * (isReview ? 1.25 : 1));
}

export interface LevelInfo {
  level: number;
  title: 'explorer' | 'communicator' | 'traveller' | 'ambassador';
  current: number;
  needed: number;
  percent: number;
}

/** Level curve: level N requires 100 + 50*(N-1) additional XP. */
export function levelInfo(totalXp: number): LevelInfo {
  let level = 1;
  let remaining = Math.max(0, Math.floor(totalXp));
  let needed = 100;
  while (remaining >= needed && level < 99) {
    remaining -= needed;
    level += 1;
    needed = 100 + (level - 1) * 50;
  }
  const title: LevelInfo['title'] =
    level >= 12 ? 'ambassador' : level >= 8 ? 'traveller' : level >= 4 ? 'communicator' : 'explorer';
  return {
    level,
    title,
    current: remaining,
    needed,
    percent: Math.min(100, Math.round((remaining / needed) * 100)),
  };
}

export function nextUnit(units: Unit[], completedUnits: string[]): Unit {
  return units.find((unit) => !completedUnits.includes(unit.id)) ?? units[units.length - 1];
}

export function unitProgress(unit: Unit, progress: LanguageProgress): number {
  const total = unit.words.length + (unit.example ? 1 : 0);
  if (total === 0) return 0;
  const reviewed = unit.words.filter((word) => progress.cards[word.id]).length;
  const completed = progress.completedUnits.includes(unit.id) ? total : reviewed;
  return Math.min(100, Math.round((completed / total) * 100));
}
