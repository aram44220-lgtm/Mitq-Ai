import { useCallback, useEffect, useState } from 'react';
import { getLessonById } from '../data/lessons';
import { getSubjectById } from '../data/subjects';
import { getCurrentAuthUser, logoutAuthUser } from '../services/auth';
import { clearStoredState, createInitialState, loadState, saveState } from '../services/storage';
import { pickText } from '../utils/localize';
import { normalizeDailyProfile, recordStudyActivity } from '../utils/logic';
import type {
  AppSettings,
  AuthUser,
  ChatMessage,
  ChatSession,
  GradeLevel,
  HomeworkTask,
  Language,
  PersistedState,
  QuizResult,
  SubjectId,
} from '../types/app';

function getIsAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export function useAppState() {
  const [isAutostart] = useState<boolean>(getIsAutostart);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => getCurrentAuthUser());

  const [state, setState] = useState<PersistedState>(() => {
    const initialUser = getCurrentAuthUser();
    const rawLoaded = loadState(initialUser?.uid);
    const loaded: PersistedState = {
      ...rawLoaded,
      profile: normalizeDailyProfile(rawLoaded.profile),
    };
    if (getIsAutostart() && !loaded.onboardingCompleted) {
      return { ...loaded, onboardingCompleted: true };
    }
    return loaded;
  });

  useEffect(() => {
    if (authUser) {
      saveState(state, authUser.uid);
    } else if (isAutostart) {
      saveState(state);
    }
  }, [state, authUser, isAutostart]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = state.settings.language;
  }, [state.settings.theme, state.settings.language]);

  const handleAuthSuccess = useCallback((user: AuthUser, mode: 'register' | 'login') => {
    setAuthUser(user);
    setState((prev) => {
      const userState = loadState(user.uid);
      if (mode === 'register') {
        return {
          ...userState,
          onboardingCompleted: true,
          profile: {
            ...userState.profile,
            name: user.displayName || userState.profile.name,
            grade: user.grade || userState.profile.grade,
          },
          settings: {
            ...userState.settings,
            language: prev.settings.language,
            theme: prev.settings.theme,
          },
        };
      }
      return {
        ...userState,
        onboardingCompleted: true,
        profile: {
          ...userState.profile,
          name: userState.profile.name || user.displayName,
          grade: userState.profile.grade || user.grade,
        },
      };
    });
  }, []);

  const logout = useCallback(() => {
    logoutAuthUser();
    setAuthUser(null);
  }, []);

  const completeOnboarding = useCallback(
    (payload: { name: string; language: Language; grade: GradeLevel; interests: SubjectId[] }) => {
      setState((prev) => ({
        ...prev,
        onboardingCompleted: true,
        profile: {
          ...prev.profile,
          name: payload.name.trim() || prev.profile.name,
          grade: payload.grade,
          interests: payload.interests.length > 0 ? payload.interests : prev.profile.interests,
        },
        settings: {
          ...prev.settings,
          language: payload.language,
        },
      }));
    },
    []
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<PersistedState['profile']>) => {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    []
  );

  const completeLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      if (prev.completedLessonIds.includes(lessonId)) return prev;
      const lesson = getLessonById(lessonId);
      const subject = lesson ? getSubjectById(lesson.subjectId) : undefined;
      const addedMinutes = lesson ? lesson.durationMinutes : 15;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const lang = prev.settings.language;
      const fallbackLessonLabel = lang === 'ru' ? 'Урок' : lang === 'en' ? 'Lesson' : 'Դաս';
      const newActivity = {
        id: `act-${Date.now()}`,
        type: 'lesson' as const,
        title: `${subject ? subject.title[lang] : fallbackLessonLabel} · ${lesson ? pickText(lesson.title, lang) : lessonId}`,
        subtitle: `${lang === 'ru' ? 'Завершено сегодня,' : lang === 'en' ? 'Completed today,' : 'Ավարտված է այսօր,'} ${timeStr}`,
        timestamp: now.toISOString(),
        subjectId: (lesson?.subjectId ?? 'math') as SubjectId,
        targetId: lessonId,
      };

      return {
        ...prev,
        completedLessonIds: [...prev.completedLessonIds, lessonId],
        profile: recordStudyActivity(prev.profile, addedMinutes),
        recentActivities: [newActivity, ...prev.recentActivities].slice(0, 12),
      };
    });
  }, []);

  const toggleBookmarkLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  }, []);

  const saveQuizResult = useCallback((result: QuizResult) => {
    setState((prev) => {
      const addedMinutes = Math.max(2, Math.round(result.timeSpentSeconds / 60));
      const newActivity = {
        id: `act-q-${Date.now()}`,
        type: 'quiz' as const,
        title: `${prev.settings.language === 'ru' ? 'Тест' : prev.settings.language === 'en' ? 'Quiz' : 'Թեստ'} · ${result.examTitle}`,
        subtitle: `${prev.settings.language === 'ru' ? 'Ваш результат:' : prev.settings.language === 'en' ? 'Your score:' : 'Ձեր արդյունքը՝'} ${result.percentage}%`,
        timestamp: result.completedAt,
        subjectId: result.subjectId,
        targetId: result.examId,
        scorePercentage: result.percentage,
      };
      return {
        ...prev,
        quizResults: [result, ...prev.quizResults].slice(0, 30),
        profile: recordStudyActivity(prev.profile, addedMinutes),
        recentActivities: [newActivity, ...prev.recentActivities].slice(0, 12),
      };
    });
  }, []);

  const createChatSession = useCallback((greeting: string, title?: string): string => {
    const newId = `session-${Date.now()}`;
    const now = new Date().toISOString();
    setState((prev) => {
      const lang = prev.settings.language;
      const session: ChatSession = {
        id: newId,
        title: title || (lang === 'ru' ? 'Новый чат' : lang === 'en' ? 'New chat' : 'Նոր զրույց'),
        createdAt: now,
        updatedAt: now,
        messages: [
          {
            id: `msg-${Date.now()}`,
            role: 'assistant',
            content: greeting,
            timestamp: now,
            isDemo: true,
            suggestedFollowUps:
              lang === 'ru'
                ? ['Объясни теорему Пифагора', 'Помоги решить уравнение']
                : lang === 'en'
                  ? ['Explain the Pythagorean theorem', 'Help me solve an equation']
                  : ['Բացատրի՛ր Պյութագորասի թեորեմը', 'Օգնի՛ր լուծել հավասարումը'],
          },
        ],
      };
      return {
        ...prev,
        chatSessions: [session, ...prev.chatSessions].slice(0, 20),
        activeChatId: newId,
      };
    });
    return newId;
  }, []);

  const setActiveChatId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeChatId: id }));
  }, []);

  const appendChatMessage = useCallback((sessionId: string, message: ChatMessage) => {
    setState((prev) => ({
      ...prev,
      chatSessions: prev.chatSessions.map((session) => {
        if (session.id !== sessionId) return session;
        const shouldRename =
          message.role === 'user' && session.messages.filter((m) => m.role === 'user').length === 0;
        return {
          ...session,
          title: shouldRename
            ? message.content.slice(0, 34) + (message.content.length > 34 ? '…' : '')
            : session.title,
          updatedAt: message.timestamp,
          messages: [...session.messages, message],
        };
      }),
    }));
  }, []);

  const deleteChatSession = useCallback((sessionId: string) => {
    setState((prev) => {
      const remaining = prev.chatSessions.filter((s) => s.id !== sessionId);
      return {
        ...prev,
        chatSessions: remaining,
        activeChatId:
          prev.activeChatId === sessionId ? remaining[0]?.id ?? null : prev.activeChatId,
      };
    });
  }, []);

  const addHomeworkTask = useCallback((task: Omit<HomeworkTask, 'id' | 'completed'>) => {
    setState((prev) => ({
      ...prev,
      homeworkTasks: [
        { ...task, id: `hw-${Date.now()}`, completed: false },
        ...prev.homeworkTasks,
      ],
    }));
  }, []);

  const toggleHomeworkTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      homeworkTasks: prev.homeworkTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  }, []);

  const deleteHomeworkTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      homeworkTasks: prev.homeworkTasks.filter((t) => t.id !== taskId),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const toggleCodeLanguageComplete = useCallback((langId: string) => {
    setState((prev) => {
      const current = prev.completedCodeLangIds ?? [];
      const exists = current.includes(langId);
      return {
        ...prev,
        completedCodeLangIds: exists
          ? current.filter((id) => id !== langId)
          : [...current, langId],
        profile: exists ? prev.profile : recordStudyActivity(prev.profile, 3),
      };
    });
  }, []);

  const markCodeChallengeComplete = useCallback((challengeId: string) => {
    setState((prev) => {
      const current = prev.completedCodeChallengeIds ?? [];
      if (current.includes(challengeId)) return prev;
      return {
        ...prev,
        completedCodeChallengeIds: [...current, challengeId],
        profile: recordStudyActivity(prev.profile, 5),
      };
    });
  }, []);

  const clearProgress = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedLessonIds: [],
      bookmarkedLessonIds: [],
      quizResults: [],
      recentActivities: [],
      completedCodeLangIds: [],
      completedCodeChallengeIds: [],
      profile: {
        ...prev.profile,
        streakDays: 0,
        studyMinutesToday: 0,
        totalStudyMinutes: 0,
        lastActiveDate: undefined,
      },
    }));
  }, []);

  const resetOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboardingCompleted: false }));
  }, []);

  const fullReset = useCallback(() => {
    clearStoredState(authUser?.uid);
    setState(createInitialState());
  }, [authUser]);

  return {
    state,
    authUser,
    isAutostart,
    handleAuthSuccess,
    logout,
    completeOnboarding,
    updateSettings,
    updateProfile,
    completeLesson,
    toggleBookmarkLesson,
    saveQuizResult,
    createChatSession,
    setActiveChatId,
    appendChatMessage,
    deleteChatSession,
    addHomeworkTask,
    toggleHomeworkTask,
    deleteHomeworkTask,
    markAllNotificationsRead,
    markNotificationRead,
    clearProgress,
    toggleCodeLanguageComplete,
    markCodeChallengeComplete,
    resetOnboarding,
    fullReset,
  };
}
