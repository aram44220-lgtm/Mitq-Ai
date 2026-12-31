export type Language = 'hy' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark';

export type GradeLevel = 'grade_5_7' | 'grade_8_9' | 'grade_10_12' | 'university';

export type MainTab = 'home' | 'subjects' | 'ai' | 'exams' | 'profile';

export type AppScreen =
  | { name: 'home' }
  | { name: 'subjects' }
  | { name: 'subject'; subjectId: string }
  | { name: 'lesson'; lessonId: string; subjectId: string }
  | { name: 'ai'; initialPrompt?: string }
  | { name: 'exams' }
  | { name: 'quiz'; examId: string }
  | { name: 'homework' }
  | { name: 'programming' }
  | { name: 'programming-lang'; langId: string }
  | { name: 'languages' }
  | { name: 'language-course'; languageId: string }
  | { name: 'profile' }
  | { name: 'settings' };

export type LocalizedText = {
  hy: string;
  ru: string;
  en: string;
};

export type MaybeLocalized = string | LocalizedText;

export type SubjectId =
  | 'math'
  | 'armenian_lang'
  | 'armenian_history'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'geography'
  | 'informatics'
  | 'armenian_lit'
  | 'english';

export interface Subject {
  id: SubjectId;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  bgLight: string;
  bgDark: string;
  accent: string;
  category: 'stem' | 'humanities' | 'languages';
  featuredOnHome: boolean;
  totalCurriculumLessons: number;
  baseCompletedOffset: number;
}

export interface SubjectRefRow {
  term: MaybeLocalized;
  detail: MaybeLocalized;
  example?: string;
}

export interface SubjectRefSection {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  points?: { hy: string[]; ru: string[]; en: string[] };
  rows?: SubjectRefRow[];
  formulas?: string[];
}

export interface SubjectReference {
  subjectId: SubjectId;
  intro: LocalizedText;
  sections: SubjectRefSection[];
}

export interface LessonExample {
  title: MaybeLocalized;
  problem: MaybeLocalized;
  solution: MaybeLocalized;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  chapter: MaybeLocalized;
  order: number;
  title: MaybeLocalized;
  durationMinutes: number;
  explanation: MaybeLocalized[];
  keyConcepts: MaybeLocalized[];
  formulas?: string[];
  examples: LessonExample[];
  summary: MaybeLocalized;
  locked?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: MaybeLocalized;
  options: MaybeLocalized[];
  correctIndex: number;
  explanation: MaybeLocalized;
  subjectId: SubjectId;
}

export interface Exam {
  id: string;
  subjectId: SubjectId;
  title: MaybeLocalized;
  description: MaybeLocalized;
  difficulty: 'easy' | 'medium' | 'hard';
  durationMinutes: number;
  isDailyChallenge?: boolean;
  questions: QuizQuestion[];
}

export interface QuizResult {
  id: string;
  examId: string;
  examTitle: string;
  examTitleI18n?: LocalizedText;
  subjectId: SubjectId;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  timeSpentSeconds: number;
  completedAt: string;
  answers: Record<string, number>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachmentName?: string;
  attachmentDataUrl?: string;
  isDemo?: boolean;
  suggestedFollowUps?: string[];
  ocrUsed?: boolean;
  i18nKey?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  i18nKey?: string;
}

export interface HomeworkTask {
  id: string;
  title: string;
  subjectId: SubjectId;
  dueDate: string;
  dueLabel: string;
  completed: boolean;
  notes?: string;
  priority: 'low' | 'medium' | 'high';
  i18nKey?: string;
}

export interface ActivityItem {
  id: string;
  type: 'lesson' | 'quiz';
  title: string;
  subtitle: string;
  timestamp: string;
  subjectId: SubjectId;
  targetId?: string;
  scorePercentage?: number;
  i18nKey?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  read: boolean;
  i18nKey?: string;
  action?: {
    screen: AppScreen['name'];
    targetId?: string;
  };
}

export interface StudentProfile {
  name: string;
  grade: GradeLevel;
  interests: SubjectId[];
  dailyGoalLessons: number;
  dailyGoalMinutes: number;
  streakDays: number;
  studyMinutesToday: number;
  totalStudyMinutes: number;
  lastActiveDate?: string;
}

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  grade: GradeLevel;
  createdAt: string;
  provider: 'local' | 'firebase';
  idToken?: string;
  refreshToken?: string;
  expiresAt?: number;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  notificationsEnabled: boolean;
  soundEnabled: boolean;
}

export interface PersistedState {
  version: number;
  onboardingCompleted: boolean;
  profile: StudentProfile;
  settings: AppSettings;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  quizResults: QuizResult[];
  chatSessions: ChatSession[];
  activeChatId: string | null;
  homeworkTasks: HomeworkTask[];
  recentActivities: ActivityItem[];
  notifications: NotificationItem[];
  completedCodeLangIds?: string[];
  completedCodeChallengeIds?: string[];
}
