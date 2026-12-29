import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDailyProgress,
  calculateSubjectProgress,
  formatStudyTime,
  formatTimerSeconds,
  getBestExamScore,
  gradeQuiz,
} from './logic';
import type { Exam, Lesson, Subject } from '../types/app';

test('calculateSubjectProgress computes curriculum offset accurately', () => {
  const subject: Subject = {
    id: 'math',
    title: { hy: 'Մաթեմատիկա', ru: 'Математика', en: 'Math' },
    description: { hy: '', ru: '', en: '' },
    icon: 'calculator',
    bgLight: '#EDE8FE',
    bgDark: '#2A2545',
    accent: '#6A5AE0',
    category: 'stem',
    featuredOnHome: true,
    totalCurriculumLessons: 12,
    baseCompletedOffset: 8,
  };
  const lessons: Lesson[] = [
    {
      id: 'm1',
      subjectId: 'math',
      chapter: 'Ch1',
      order: 1,
      title: 'L1',
      durationMinutes: 15,
      explanation: [],
      keyConcepts: [],
      examples: [],
      summary: '',
    },
    {
      id: 'm2',
      subjectId: 'math',
      chapter: 'Ch1',
      order: 2,
      title: 'L2',
      durationMinutes: 15,
      explanation: [],
      keyConcepts: [],
      examples: [],
      summary: '',
    },
  ];
  const progress = calculateSubjectProgress(subject, lessons, ['m1']);
  assert.equal(progress.completed, 9);
  assert.equal(progress.total, 12);
  assert.equal(progress.percentage, 75);
});

test('calculateDailyProgress combines lessons and study minutes capped at 100%', () => {
  assert.equal(calculateDailyProgress(3, 5, 90, 90), 80);
  assert.equal(calculateDailyProgress(10, 5, 180, 90), 100);
  assert.equal(calculateDailyProgress(0, 5, 0, 90), 0);
});

test('gradeQuiz computes score, breakdown, and percentage correctly', () => {
  const exam: Exam = {
    id: 'e1',
    subjectId: 'math',
    title: 'Test',
    description: '',
    difficulty: 'easy',
    durationMinutes: 5,
    questions: [
      { id: 'q1', question: '2+2', options: ['3', '4'], correctIndex: 1, explanation: '4', subjectId: 'math' },
      { id: 'q2', question: '3+3', options: ['5', '6'], correctIndex: 1, explanation: '6', subjectId: 'math' },
    ],
  };
  const result = gradeQuiz(exam, { q1: 1, q2: 0 });
  assert.equal(result.correctCount, 1);
  assert.equal(result.incorrectCount, 1);
  assert.equal(result.percentage, 50);
  assert.equal(result.breakdown[0].isCorrect, true);
  assert.equal(result.breakdown[1].isCorrect, false);
});

test('formatStudyTime and formatTimerSeconds format values cleanly', () => {
  assert.equal(formatStudyTime(45, 'ժ', 'ր'), '45 ր');
  assert.equal(formatStudyTime(90, 'ժ', 'ր'), '1.5 ժ');
  assert.equal(formatStudyTime(120, 'ժ', 'ր'), '2 ժ');
  assert.equal(formatTimerSeconds(125), '02:05');
  assert.equal(formatTimerSeconds(-5), '00:00');
});

test('getBestExamScore handles edge cases', () => {
  assert.equal(getBestExamScore('e1', []), null);
  assert.equal(getBestExamScore('e1', [{ examId: 'e1', percentage: 60 }, { examId: 'e1', percentage: 92 }]), 92);
});

test('recordStudyActivity and normalizeDailyProfile track real streaks and reset daily minutes', async () => {
  const { normalizeDailyProfile, recordStudyActivity } = await import('./logic');
  const fresh = { streakDays: 0, studyMinutesToday: 0, totalStudyMinutes: 0 };

  const day1 = recordStudyActivity(fresh, 15, '2026-12-28');
  assert.deepEqual(day1, {
    streakDays: 1,
    studyMinutesToday: 15,
    totalStudyMinutes: 15,
    lastActiveDate: '2026-12-28',
  });

  const day1More = recordStudyActivity(day1, 10, '2026-12-28');
  assert.equal(day1More.streakDays, 1);
  assert.equal(day1More.studyMinutesToday, 25);
  assert.equal(day1More.totalStudyMinutes, 25);

  const day2 = recordStudyActivity(day1More, 20, '2026-12-29');
  assert.equal(day2.streakDays, 2);
  assert.equal(day2.studyMinutesToday, 20);
  assert.equal(day2.totalStudyMinutes, 45);

  const nextDayNorm = normalizeDailyProfile(day2, '2026-12-30');
  assert.equal(nextDayNorm.studyMinutesToday, 0);
  assert.equal(nextDayNorm.streakDays, 2);

  const skippedNorm = normalizeDailyProfile(day2, '2027-01-02');
  assert.equal(skippedNorm.studyMinutesToday, 0);
  assert.equal(skippedNorm.streakDays, 0);
});
