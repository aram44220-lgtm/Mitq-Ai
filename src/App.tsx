import { useState } from 'react';
import { TRANSLATIONS } from './constants/i18n';
import { useAppState } from './hooks/useAppState';
import type { AppScreen, NotificationItem } from './types/app';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { AuthScreen } from './components/auth/AuthScreen';
import { AppShell } from './components/navigation/AppShell';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { SubjectsView } from './components/subjects/SubjectsView';
import { SubjectDetailView } from './components/subjects/SubjectDetailView';
import { LessonViewer } from './components/lessons/LessonViewer';
import { AiAssistantView } from './components/ai/AiAssistantView';
import { ExamsView } from './components/exams/ExamsView';
import { QuizRunner } from './components/exams/QuizRunner';
import { HomeworkView } from './components/homework/HomeworkView';
import { ProgrammingHubView } from './components/programming/ProgrammingHubView';
import { LanguageStudioView } from './components/programming/LanguageStudioView';
import { LanguageCatalog, LanguageCourse } from './components/languages/LanguageLearning';
import { ProfileView } from './components/profile/ProfileView';
import { SettingsView } from './components/settings/SettingsView';
import { NotificationsDrawer } from './components/common/NotificationsDrawer';
import { OfflineIndicator } from './components/common/PWAWidgets';
import {
  localizeActivity,
  localizeChatSession,
  localizeHomework,
  localizeNotification,
  localizeQuizResult,
  resolveDisplayName,
} from './utils/localize';

export default function App() {
  const {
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
  } = useAppState();

  const [screen, setScreen] = useState<AppScreen>({ name: 'home' });
  const [notifOpen, setNotifOpen] = useState(false);

  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];

  const displayState = {
    ...state,
    profile: {
      ...state.profile,
      name: resolveDisplayName(state.profile.name, lang),
    },
    quizResults: state.quizResults.map((r) => localizeQuizResult(r, lang)),
    chatSessions: state.chatSessions.map((s) => localizeChatSession(s, lang)),
    homeworkTasks: state.homeworkTasks.map((h) => localizeHomework(h, lang)),
    recentActivities: state.recentActivities.map((a) => localizeActivity(a, lang)),
    notifications: state.notifications.map((n) => localizeNotification(n, lang)),
  };

  const handleNavigate = (next: AppScreen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNotification = (item: NotificationItem) => {
    markNotificationRead(item.id);
    setNotifOpen(false);
    if (item.action?.screen === 'quiz' && item.action.targetId) {
      handleNavigate({ name: 'quiz', examId: item.action.targetId });
    } else if (item.action?.screen === 'profile') {
      handleNavigate({ name: 'profile' });
    }
  };

  const handleLogout = () => {
    logout();
    setScreen({ name: 'home' });
  };

  if (!authUser && !isAutostart) {
    return (
      <>
        <OfflineIndicator t={t} />
        <AuthScreen
          language={state.settings.language}
          theme={state.settings.theme}
          onChangeLanguage={(language) => updateSettings({ language })}
          onToggleTheme={() =>
            updateSettings({ theme: state.settings.theme === 'dark' ? 'light' : 'dark' })
          }
          onAuthSuccess={(user, mode) => {
            handleAuthSuccess(user, mode);
            setScreen({ name: 'home' });
          }}
        />
      </>
    );
  }

  if (!state.onboardingCompleted) {
    return (
      <>
        <OfflineIndicator t={t} />
        <OnboardingFlow
          initialName={displayState.profile.name}
          initialLanguage={state.settings.language}
          initialGrade={state.profile.grade}
          initialInterests={state.profile.interests}
          onComplete={completeOnboarding}
        />
      </>
    );
  }

  return (
    <>
      <OfflineIndicator t={t} />
      <AppShell
        activeScreen={screen}
        onNavigate={handleNavigate}
        t={t}
        studentName={displayState.profile.name}
        onLogout={authUser ? handleLogout : undefined}
      >
        {screen.name === 'home' && (
          <HomeDashboard
            state={displayState}
            t={t}
            onNavigate={handleNavigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        )}

        {screen.name === 'subjects' && (
          <SubjectsView state={displayState} t={t} onNavigate={handleNavigate} />
        )}

        {screen.name === 'subject' && (
          <SubjectDetailView
            subjectId={screen.subjectId}
            state={displayState}
            t={t}
            onNavigate={handleNavigate}
          />
        )}

        {screen.name === 'lesson' && (
          <LessonViewer
            lessonId={screen.lessonId}
            subjectId={screen.subjectId}
            state={displayState}
            t={t}
            onNavigate={handleNavigate}
            onCompleteLesson={completeLesson}
            onToggleBookmark={toggleBookmarkLesson}
          />
        )}

        {screen.name === 'ai' && (
          <AiAssistantView
            state={displayState}
            t={t}
            initialPrompt={screen.initialPrompt}
            onCreateSession={createChatSession}
            onSelectSession={setActiveChatId}
            onAppendMessage={appendChatMessage}
            onDeleteSession={deleteChatSession}
          />
        )}

        {screen.name === 'exams' && (
          <ExamsView state={displayState} t={t} onNavigate={handleNavigate} />
        )}

        {screen.name === 'quiz' && (
          <QuizRunner
            examId={screen.examId}
            language={lang}
            t={t}
            onNavigate={handleNavigate}
            onSaveResult={saveQuizResult}
          />
        )}

        {screen.name === 'homework' && (
          <HomeworkView
            state={displayState}
            t={t}
            onNavigate={handleNavigate}
            onAddTask={addHomeworkTask}
            onToggleTask={toggleHomeworkTask}
            onDeleteTask={deleteHomeworkTask}
          />
        )}

        {screen.name === 'programming' && (
          <ProgrammingHubView state={displayState} t={t} onNavigate={handleNavigate} />
        )}

        {screen.name === 'languages' && (
          <LanguageCatalog language={lang} onNavigate={handleNavigate} />
        )}
        {screen.name === 'language-course' && (
          <LanguageCourse
            id={screen.languageId}
            language={lang}
            soundEnabled={state.settings.soundEnabled}
            onNavigate={handleNavigate}
          />
        )}

        {screen.name === 'programming-lang' && (
          <LanguageStudioView
            key={screen.langId}
            langId={screen.langId}
            state={displayState}
            t={t}
            onNavigate={handleNavigate}
            onToggleTheoryComplete={toggleCodeLanguageComplete}
            onMarkChallengeComplete={markCodeChallengeComplete}
          />
        )}

        {screen.name === 'profile' && (
          <ProfileView
            state={displayState}
            t={t}
            userEmail={authUser?.email}
            onNavigate={handleNavigate}
            onUpdateProfile={updateProfile}
            onLogout={authUser ? handleLogout : undefined}
          />
        )}

        {screen.name === 'settings' && (
          <SettingsView
            state={displayState}
            t={t}
            userEmail={authUser?.email}
            onNavigate={handleNavigate}
            onUpdateSettings={updateSettings}
            onUpdateProfile={updateProfile}
            onClearProgress={clearProgress}
            onResetOnboarding={resetOnboarding}
            onLogout={authUser ? handleLogout : undefined}
          />
        )}
      </AppShell>

      <NotificationsDrawer
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={displayState.notifications}
        onMarkAllRead={markAllNotificationsRead}
        onSelectNotification={handleSelectNotification}
        onNavigate={handleNavigate}
        t={t}
      />
    </>
  );
}
