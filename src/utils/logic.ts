import type { Exam, Lesson, QuizQuestion, Subject } from '../types/app';

export function calculateSubjectProgress(
  subject: Subject,
  subjectLessons: Lesson[],
  completedLessonIds: string[]
): { percentage: number; completed: number; total: number } {
  const realCompleted = subjectLessons.filter((l) => completedLessonIds.includes(l.id)).length;
  const total = Math.max(subjectLessons.length, 1);
  if (subject.baseCompletedOffset > 0 && subject.totalCurriculumLessons > subjectLessons.length) {
    const combinedCompleted = Math.min(
      subject.totalCurriculumLessons,
      subject.baseCompletedOffset + realCompleted
    );
    return {
      percentage: Math.round((combinedCompleted / subject.totalCurriculumLessons) * 100),
      completed: combinedCompleted,
      total: subject.totalCurriculumLessons,
    };
  }
  return {
    percentage: Math.round((realCompleted / total) * 100),
    completed: realCompleted,
    total: subjectLessons.length,
  };
}

export function calculateDailyProgress(
  completedTodayCount: number,
  dailyGoalLessons: number,
  studyMinutesToday: number,
  dailyGoalMinutes: number
): number {
  const safeLessonGoal = Math.max(dailyGoalLessons, 1);
  const safeMinuteGoal = Math.max(dailyGoalMinutes, 1);
  const lessonRatio = Math.min(1, completedTodayCount / safeLessonGoal);
  const minuteRatio = Math.min(1, studyMinutesToday / safeMinuteGoal);
  return Math.round((lessonRatio * 0.5 + minuteRatio * 0.5) * 100);
}

export function gradeQuiz(
  exam: Exam,
  answers: Record<string, number>
): {
  correctCount: number;
  incorrectCount: number;
  totalQuestions: number;
  percentage: number;
  breakdown: { question: QuizQuestion; selectedIndex: number | undefined; isCorrect: boolean }[];
} {
  let correctCount = 0;
  const breakdown = exam.questions.map((question) => {
    const selectedIndex = answers[question.id];
    const isCorrect = selectedIndex === question.correctIndex;
    if (isCorrect) correctCount += 1;
    return { question, selectedIndex, isCorrect };
  });
  const totalQuestions = exam.questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  return {
    correctCount,
    incorrectCount: totalQuestions - correctCount,
    totalQuestions,
    percentage,
    breakdown,
  };
}

export function formatStudyTime(minutes: number, hoursUnit: string, minsUnit: string): string {
  if (minutes < 60) {
    return `${minutes} ${minsUnit}`;
  }
  const hours = minutes / 60;
  const formatted = Number.isInteger(hours) ? `${hours}` : hours.toFixed(1);
  return `${formatted} ${hoursUnit}`;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getBestExamScore(
  examId: string,
  results: { examId: string; percentage: number }[]
): number | null {
  const matching = results.filter((r) => r.examId === examId);
  if (matching.length === 0) return null;
  return Math.max(...matching.map((r) => r.percentage));
}

function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(todayKey: string): string {
  const [y, m, d] = todayKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

/**
 * Resets daily minutes if a new calendar day has begun and breaks streak after a missed day.
 */
export function normalizeDailyProfile<
  T extends { streakDays: number; studyMinutesToday: number; lastActiveDate?: string },
>(profile: T, todayKey: string = getLocalDateKey()): T {
  if (!profile.lastActiveDate || profile.lastActiveDate === todayKey) {
    return profile;
  }
  const yesterday = getYesterdayKey(todayKey);
  const stillAlive = profile.lastActiveDate === yesterday;
  return {
    ...profile,
    studyMinutesToday: 0,
    streakDays: stillAlive ? profile.streakDays : 0,
  };
}

/**
 * Updates real study minutes, total minutes, streak days, and lastActiveDate when a user completes real work.
 */
export function recordStudyActivity<
  T extends {
    streakDays: number;
    studyMinutesToday: number;
    totalStudyMinutes: number;
    lastActiveDate?: string;
  },
>(profile: T, addedMinutes: number, todayKey: string = getLocalDateKey()): T {
  const mins = Math.max(0, addedMinutes);
  const yesterday = getYesterdayKey(todayKey);
  const isSameDay = profile.lastActiveDate === todayKey;
  const isConsecutiveDay = profile.lastActiveDate === yesterday;

  const nextMinutesToday = isSameDay ? profile.studyMinutesToday + mins : mins;
  const nextStreak = isSameDay
    ? Math.max(1, profile.streakDays)
    : isConsecutiveDay
      ? Math.max(1, profile.streakDays) + 1
      : 1;

  return {
    ...profile,
    studyMinutesToday: nextMinutesToday,
    totalStudyMinutes: profile.totalStudyMinutes + mins,
    streakDays: nextStreak,
    lastActiveDate: todayKey,
  };
}

