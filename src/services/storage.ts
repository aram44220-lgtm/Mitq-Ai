import type { PersistedState } from '../types/app';

const STORAGE_KEY = 'mitq_ai_state_v2';

export function createInitialState(): PersistedState {
  return {
    version: 2,
    onboardingCompleted: false,
    profile: {
      name: 'Արամ',
      grade: 'grade_10_12',
      interests: ['math', 'armenian_lang', 'physics', 'informatics'],
      dailyGoalLessons: 5,
      dailyGoalMinutes: 60,
      streakDays: 0,
      studyMinutesToday: 0,
      totalStudyMinutes: 0,
    },
    settings: {
      language: 'hy',
      theme: 'light',
      notificationsEnabled: true,
      soundEnabled: true,
    },
    completedLessonIds: [],
    bookmarkedLessonIds: [],
    quizResults: [],
    chatSessions: [
      {
        id: 'session-welcome',
        i18nKey: 'session-welcome',
        title: 'Ծանոթություն Mitq AI-ի հետ',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: 'msg-welcome-1',
            i18nKey: 'msg-welcome-1',
            role: 'assistant',
            content: 'Բարև։ Ես Mitq AI-ն եմ։ Ի՞նչ ենք այսօր սովորելու։',
            timestamp: new Date().toISOString(),
            isDemo: true,
            suggestedFollowUps: [
              'Բացատրի՛ր Պյութագորասի թեորեմը',
              'Օգնի՛ր լուծել հավասարումը',
            ],
          },
        ],
      },
    ],
    activeChatId: 'session-welcome',
    homeworkTasks: [],
    recentActivities: [],
    notifications: [],
    completedCodeLangIds: [],
    completedCodeChallengeIds: [],
  };
}

function getStorageKey(userId?: string): string {
  return userId ? `${STORAGE_KEY}_${userId}` : STORAGE_KEY;
}

export function loadState(userId?: string): PersistedState {
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState> & {
      flashcardMastered?: unknown;
      flashcardReview?: unknown;
      customDecks?: unknown;
    };
    // Drop state from the removed Flashcards feature during the next load/save cycle.
    const {
      flashcardMastered: _legacyFlashcardMastered,
      flashcardReview: _legacyFlashcardReview,
      customDecks: _legacyCustomDecks,
      ...cleanParsed
    } = parsed;
    const initial = createInitialState();
    return {
      ...initial,
      ...cleanParsed,
      profile: { ...initial.profile, ...(cleanParsed.profile ?? {}) },
      settings: { ...initial.settings, ...(cleanParsed.settings ?? {}) },
      completedCodeLangIds: Array.isArray(cleanParsed.completedCodeLangIds)
        ? cleanParsed.completedCodeLangIds
        : [],
      completedCodeChallengeIds: Array.isArray(cleanParsed.completedCodeChallengeIds)
        ? cleanParsed.completedCodeChallengeIds
        : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state: PersistedState, userId?: string): void {
  try {
    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearStoredState(userId?: string): void {
  try {
    window.localStorage.removeItem(getStorageKey(userId));
  } catch {
    // Ignore
  }
}
