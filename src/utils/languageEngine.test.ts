import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answersMatch,
  buildReviewTasks,
  buildUnitTasks,
  calculateXp,
  checkTaskAnswer,
  isAlmostCorrect,
  levelInfo,
  levenshtein,
  normalizeAnswer,
  tokenizeSentence,
  unitProgress,
} from './languageEngine';
import { getLanguageEntry } from '../data/languages/catalog';
import { getUnits } from '../data/languages/course';
import {
  applyReview,
  completeSession,
  dueWordIds,
  emptyProgress,
  gradeFromAttempt,
  normalizeProgress,
  pickNewerProgress,
  todayXp,
} from '../services/languageProgress';
import { Rating } from 'ts-fsrs';

test('normalizeAnswer ignores case, punctuation and extra spaces', () => {
  assert.equal(normalizeAnswer('  Hello,   WORLD! '), 'hello world');
  assert.equal(normalizeAnswer("C'est   l'été"), "c'est l'été");
});

test('answersMatch tolerates diacritics but rejects different words', () => {
  assert.equal(answersMatch('cafe', 'café'), true);
  assert.equal(answersMatch('bonjour', 'bonjour'), true);
  assert.equal(answersMatch('bonjour', 'bonsoir'), false);
  assert.equal(answersMatch('', 'bonjour'), false);
});

test('levenshtein computes edit distance and almost-correct feedback', () => {
  assert.equal(levenshtein('kitten', 'sitting'), 3);
  assert.equal(levenshtein('word', 'word'), 0);
  assert.equal(levenshtein('', 'abc'), 3);
  const task = {
    id: 't',
    kind: 'write' as const,
    word: { id: 'w', text: 'bonjour', meaning: { hy: 'բարև', ru: 'привет', en: 'hello' } },
    prompt: 'привет',
    answer: 'bonjour',
    options: [],
  };
  assert.equal(isAlmostCorrect(task, 'bonjor'), true);
  assert.equal(isAlmostCorrect(task, 'bonjour'), false);
  assert.equal(isAlmostCorrect(task, 'merci'), false);
});

test('calculateXp rewards combos, speed and review mode', () => {
  assert.equal(calculateXp({ correct: false, combo: 4, elapsedMs: 1000 }), 0);
  assert.equal(calculateXp({ correct: true, combo: 1, elapsedMs: 5000 }), 10);
  assert.equal(calculateXp({ correct: true, combo: 3, elapsedMs: 2000 }), 17);
  assert.equal(calculateXp({ correct: true, combo: 3, elapsedMs: 2000, isReview: true }), 21);
  assert.equal(calculateXp({ correct: true, combo: 50, elapsedMs: 2000 }), 23);
});

test('levelInfo uses an increasing XP curve', () => {
  assert.deepEqual(
    { level: levelInfo(0).level, needed: levelInfo(0).needed },
    { level: 1, needed: 100 }
  );
  assert.equal(levelInfo(99).level, 1);
  assert.equal(levelInfo(100).level, 2);
  assert.equal(levelInfo(100).needed, 150);
  assert.equal(levelInfo(250).level, 3);
  assert.equal(levelInfo(10000).title, 'ambassador');
});

test('buildUnitTasks rotates exercise types and inserts a sentence task', () => {
  const entry = getLanguageEntry('fr');
  assert.ok(entry);
  const [unit] = getUnits(entry);
  assert.ok(unit.example);
  const tasks = buildUnitTasks(unit, 'ru', 0, () => 0.42);
  const wordTasks = tasks.filter((task) => task.kind !== 'order');
  assert.equal(wordTasks.length, unit.words.length);
  assert.equal(new Set(wordTasks.map((task) => task.kind)).size, 4);
  const order = tasks.find((task) => task.kind === 'order');
  assert.ok(order);
  assert.equal(order.answer, unit.example);
  assert.equal(tokenizeSentence(order.answer).length, order.parts?.length);
  for (const task of tasks) {
    assert.ok(task.options.length >= 2 || task.kind === 'order');
    if (task.kind !== 'order') {
      assert.equal(checkTaskAnswer(task, ` ${task.answer.toUpperCase()} `), true);
    }
  }
});

test('FSRS review updates scheduling, streak, accuracy and daily XP', () => {
  const day1 = new Date(2026, 0, 5, 10, 0, 0);
  const day2 = new Date(2026, 0, 6, 10, 0, 0);
  let progress = emptyProgress();
  progress = applyReview(progress, 'fr-a1-1-1', Rating.Good, 19, day1);
  assert.equal(progress.cards['fr-a1-1-1'].reps, 1);
  assert.equal(progress.xp, 19);
  assert.equal(progress.streak, 1);
  assert.equal(todayXp(progress, day1), 19);
  assert.equal(progress.totalAnswers, 1);
  assert.equal(progress.correctAnswers, 1);
  assert.ok(new Date(progress.cards['fr-a1-1-1'].due).getTime() > day1.getTime());

  progress = applyReview(progress, 'fr-a1-1-1', Rating.Again, 0, day2);
  assert.equal(progress.streak, 2);
  assert.equal(progress.bestStreak, 2);
  assert.equal(progress.totalAnswers, 2);
  assert.equal(progress.correctAnswers, 1);
  assert.equal(dueWordIds(progress, new Date(day2.getTime() + 86_400_000)).includes('fr-a1-1-1'), true);

  const before = progress.xp;
  progress = completeSession(progress, 'a1-1', day2);
  assert.deepEqual(progress.completedUnits, ['a1-1']);
  assert.equal(progress.sessions, 1);
  assert.equal(progress.lessonsCompleted, 1);
  assert.equal(progress.xp, before);
  assert.equal(gradeFromAttempt(false), Rating.Again);
  assert.equal(gradeFromAttempt(true, false, 0), Rating.Good);
  assert.equal(gradeFromAttempt(true, true, 3), Rating.Easy);
});

test('buildReviewTasks selects due cards and respects the limit', () => {
  const entry = getLanguageEntry('fr');
  assert.ok(entry);
  const units = getUnits(entry);
  const words = units.flatMap((unit) => unit.words);
  const past = new Date(Date.now() - 3 * 86_400_000);
  let progress = emptyProgress();
  for (const word of words.slice(0, 5)) {
    progress = applyReview(progress, word.id, Rating.Again, 0, past);
  }
  progress = {
    ...progress,
    cards: Object.fromEntries(
      Object.entries(progress.cards).map(([id, card]) => [
        id,
        { ...card, due: new Date(past.getTime() - 1000) },
      ])
    ),
  };
  const tasks = buildReviewTasks(words, progress, 'en', 0, new Date(), 3);
  assert.equal(tasks.length, 3);
  assert.ok(tasks.every((task) => task.word.id.startsWith('fr-')));
});

test('progress normalisation migrates v1 and merge picks newer copy', () => {
  const migrated = normalizeProgress({
    completedUnits: ['a1-1'],
    cards: {
      w1: {
        due: '2026-01-05T00:00:00.000Z',
        stability: 1,
        difficulty: 5,
        elapsed_days: 0,
        scheduled_days: 1,
        learning_steps: 0,
        reps: 1,
        lapses: 0,
        state: 1,
      },
    },
    xp: 42,
    streak: 3,
  });
  assert.equal(migrated.version, 2);
  assert.equal(migrated.xp, 42);
  assert.equal(migrated.streak, 3);
  assert.ok(migrated.cards.w1.due instanceof Date);
  const older = { ...migrated, xp: 10, updatedAt: '2026-01-01T00:00:00.000Z' };
  const newer = { ...migrated, xp: 99, updatedAt: '2026-01-02T00:00:00.000Z' };
  assert.equal(pickNewerProgress(older, newer).xp, 99);
  assert.equal(pickNewerProgress(newer, older).xp, 99);
  assert.equal(pickNewerProgress(older, null).xp, 10);
});

test('unitProgress tracks reviewed words and completion', () => {
  const entry = getLanguageEntry('en');
  assert.ok(entry);
  const units = getUnits(entry);
  const [unit] = units;
  let progress = emptyProgress();
  assert.equal(unitProgress(unit, progress), 0);
  progress = applyReview(progress, unit.words[0].id, Rating.Good, 10);
  assert.ok(unitProgress(unit, progress) > 0);
  progress = completeSession(progress, unit.id);
  assert.equal(unitProgress(unit, progress), 100);
});
