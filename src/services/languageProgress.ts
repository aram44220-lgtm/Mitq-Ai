import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import { getApiBaseUrl } from './apiConfig';
import { getAuthIdToken, getCurrentAuthUser } from './auth';

export interface LanguageProgress {
  version: 2;
  completedUnits: string[];
  cards: Record<string, Card>;
  xp: number;
  lastStudyDay?: string;
  streak: number;
  bestStreak: number;
  dailyXp: Record<string, number>;
  sessions: number;
  lessonsCompleted: number;
  correctAnswers: number;
  totalAnswers: number;
  lastUnitId?: string;
  lastStudiedAt?: string;
  updatedAt?: string;
}

export const emptyProgress = (): LanguageProgress => ({
  version: 2,
  completedUnits: [],
  cards: {},
  xp: 0,
  streak: 0,
  bestStreak: 0,
  dailyXp: {},
  sessions: 0,
  lessonsCompleted: 0,
  correctAnswers: 0,
  totalAnswers: 0,
});

// FSRS-5 scheduler from the open-source ts-fsrs package (github.com/open-spaced-repetition/ts-fsrs).
// A 0.90 desired retention balances review load and long-term memory for school-age learners.
const scheduler = fsrs({
  request_retention: 0.9,
  maximum_interval: 365,
  enable_fuzz: true,
  enable_short_term: true,
});

export type ReviewGrade = Grade;

export function gradeFromAttempt(correct: boolean, fast = false, combo = 0): ReviewGrade {
  if (!correct) return Rating.Again;
  if (fast && combo >= 2) return Rating.Easy;
  return Rating.Good;
}

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dayBefore(date: Date): string {
  const copy = new Date(date);
  copy.setDate(copy.getDate() - 1);
  return dateKey(copy);
}

/** Applies one FSRS review, tracks XP and keeps the day streak consistent. */
export function applyReview(
  progress: LanguageProgress,
  wordId: string,
  grade: ReviewGrade,
  xpEarned: number,
  now = new Date()
): LanguageProgress {
  const card = progress.cards[wordId] ?? createEmptyCard(now);
  const next = scheduler.next(card, now, grade);
  const today = dateKey(now);
  const isFirstToday = progress.lastStudyDay !== today;
  const streak = !isFirstToday
    ? progress.streak
    : progress.lastStudyDay === dayBefore(now)
      ? progress.streak + 1
      : 1;
  const correct = grade !== Rating.Again;
  const stamp = now.toISOString();
  return {
    ...progress,
    cards: { ...progress.cards, [wordId]: next.card },
    xp: progress.xp + Math.max(0, xpEarned),
    lastStudyDay: today,
    streak,
    bestStreak: Math.max(progress.bestStreak, streak),
    dailyXp: { ...progress.dailyXp, [today]: (progress.dailyXp[today] ?? 0) + Math.max(0, xpEarned) },
    totalAnswers: progress.totalAnswers + 1,
    correctAnswers: progress.correctAnswers + (correct ? 1 : 0),
    lastStudiedAt: stamp,
    updatedAt: stamp,
  };
}

/** Backwards-compatible helper used by lightweight callers. */
export function reviewWord(
  progress: LanguageProgress,
  wordId: string,
  correct: boolean,
  now = new Date()
): LanguageProgress {
  return applyReview(progress, wordId, correct ? Rating.Good : Rating.Again, correct ? 10 : 0, now);
}

export function completeSession(
  progress: LanguageProgress,
  unitId: string | null,
  now = new Date()
): LanguageProgress {
  const stamp = now.toISOString();
  return {
    ...progress,
    completedUnits: unitId
      ? [...new Set([...progress.completedUnits, unitId])]
      : progress.completedUnits,
    sessions: progress.sessions + 1,
    lessonsCompleted: progress.lessonsCompleted + (unitId ? 1 : 0),
    lastUnitId: unitId ?? progress.lastUnitId,
    lastStudiedAt: stamp,
    updatedAt: stamp,
  };
}

export function todayXp(progress: LanguageProgress, now = new Date()): number {
  return progress.dailyXp[dateKey(now)] ?? 0;
}

export function dueWordIds(progress: LanguageProgress, now = new Date()): string[] {
  return Object.entries(progress.cards)
    .filter(([, card]) => new Date(card.due).getTime() <= now.getTime())
    .sort(([, a], [, b]) => {
      const dueDelta = new Date(a.due).getTime() - new Date(b.due).getTime();
      if (dueDelta !== 0) return dueDelta;
      return (a.stability ?? 0) - (b.stability ?? 0);
    })
    .map(([id]) => id);
}

/** Normalises v1 documents (only completedUnits, cards, xp, streak) and JSON dates. */
export function normalizeProgress(value: unknown): LanguageProgress {
  const base = emptyProgress();
  if (!value || typeof value !== 'object') return base;
  const raw = value as Partial<LanguageProgress> & { version?: number };
  const cards: Record<string, Card> = {};
  for (const [id, card] of Object.entries(raw.cards ?? {})) {
    if (!card) continue;
    cards[id] = {
      ...card,
      due: new Date(card.due),
      last_review: card.last_review ? new Date(card.last_review) : undefined,
    };
  }
  const dailyXp: Record<string, number> = {};
  for (const [day, value] of Object.entries(raw.dailyXp ?? {})) {
    if (Number.isFinite(value)) dailyXp[day] = Number(value);
  }
  const streak = Number.isFinite(raw.streak) ? Number(raw.streak) : 0;
  const xp = Number.isFinite(raw.xp) ? Number(raw.xp) : 0;
  return {
    version: 2,
    completedUnits: Array.isArray(raw.completedUnits) ? raw.completedUnits.filter((id) => typeof id === 'string') : [],
    cards,
    xp,
    lastStudyDay: typeof raw.lastStudyDay === 'string' ? raw.lastStudyDay : undefined,
    streak,
    bestStreak: Math.max(streak, Number.isFinite(raw.bestStreak) ? Number(raw.bestStreak) : 0),
    dailyXp,
    sessions: Number.isFinite(raw.sessions) ? Number(raw.sessions) : 0,
    lessonsCompleted: Number.isFinite(raw.lessonsCompleted) ? Number(raw.lessonsCompleted) : 0,
    correctAnswers: Number.isFinite(raw.correctAnswers) ? Number(raw.correctAnswers) : 0,
    totalAnswers: Number.isFinite(raw.totalAnswers) ? Number(raw.totalAnswers) : 0,
    lastUnitId: typeof raw.lastUnitId === 'string' ? raw.lastUnitId : undefined,
    lastStudiedAt: typeof raw.lastStudiedAt === 'string' ? raw.lastStudiedAt : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

function stamp(value: LanguageProgress): number {
  const parsed = value.updatedAt ? new Date(value.updatedAt).getTime() : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

/** Last-write-wins merge used when local and Firestore copies meet. */
export function pickNewerProgress(local: LanguageProgress, remote: LanguageProgress | null): LanguageProgress {
  if (!remote) return local;
  return stamp(remote) > stamp(local) ? remote : local;
}

function localKey(language: string): string {
  return `mitq_language_v1_${getCurrentAuthUser()?.uid ?? 'guest'}_${language}`;
}

export function readLanguageCache(language: string): LanguageProgress {
  try {
    const raw = localStorage.getItem(localKey(language));
    return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function writeLanguageCache(language: string, progress: LanguageProgress): void {
  try {
    localStorage.setItem(localKey(language), JSON.stringify(progress));
  } catch {
    // Storage can be unavailable in private mode; cloud sync remains the source of truth.
  }
}

export async function loadLanguageProgress(language: string): Promise<LanguageProgress | null> {
  const token = getAuthIdToken();
  if (!token) throw new Error('session_required');
  const response = await fetch(`${getApiBaseUrl()}/api/languages/progress/${language}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`progress_load_${response.status}`);
  const body = (await response.json()) as { progress: unknown };
  return body.progress ? normalizeProgress(body.progress) : null;
}

export async function loadAllLanguageProgress(): Promise<Record<string, LanguageProgress>> {
  const token = getAuthIdToken();
  if (!token) throw new Error('session_required');
  const response = await fetch(`${getApiBaseUrl()}/api/languages/progress`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`progress_list_${response.status}`);
  const body = (await response.json()) as { courses?: Record<string, unknown> };
  const result: Record<string, LanguageProgress> = {};
  for (const [language, value] of Object.entries(body.courses ?? {})) {
    result[language] = normalizeProgress(value);
  }
  return result;
}

export async function saveLanguageProgress(language: string, progress: LanguageProgress): Promise<void> {
  const token = getAuthIdToken();
  if (!token) throw new Error('session_required');
  const response = await fetch(`${getApiBaseUrl()}/api/languages/progress/${language}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(progress),
  });
  if (!response.ok) throw new Error(`progress_save_${response.status}`);
}
