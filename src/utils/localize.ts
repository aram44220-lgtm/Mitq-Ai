import type {
  ActivityItem,
  ChatMessage,
  ChatSession,
  HomeworkTask,
  Language,
  LocalizedText,
  MaybeLocalized,
  NotificationItem,
  QuizResult,
} from '../types/app';

export function pickText(value: MaybeLocalized | undefined, lang: Language): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.hy || value.ru || '';
}

export function getDefaultUserName(lang: Language): string {
  if (lang === 'ru') return 'Арам';
  if (lang === 'en') return 'Aram';
  return 'Արամ';
}

const DEFAULT_NAMES = new Set(['Արամ', 'Арам', 'Aram', '']);

export function resolveDisplayName(name: string, lang: Language): string {
  if (DEFAULT_NAMES.has(name.trim())) {
    return getDefaultUserName(lang);
  }
  return name;
}

export const SEED_EXAM_TITLES: Record<string, LocalizedText> = {
  'exam-armenian': {
    hy: 'Հայոց լեզու · Ուղղագրություն',
    ru: 'Армянский язык · Орфография',
    en: 'Armenian Language · Spelling',
  },
};

export const SEED_HOMEWORK: Record<string, { title: LocalizedText; dueLabel: LocalizedText; dueDone: LocalizedText }> = {
  'hw-1': {
    title: {
      hy: 'Լուծել Պյութագորասի թեորեմի 4 վարժությունները',
      ru: 'Решить 4 упражнения по теореме Пифагора',
      en: 'Solve 4 exercises on the Pythagorean theorem',
    },
    dueLabel: {
      hy: 'Այսօր, 18:00',
      ru: 'Сегодня, 18:00',
      en: 'Today, 18:00',
    },
    dueDone: {
      hy: 'Ավարտված է',
      ru: 'Выполнено',
      en: 'Completed',
    },
  },
  'hw-2': {
    title: {
      hy: 'Կրկնել օ-ի և ո-ի ուղղագրական բացառությունները',
      ru: 'Повторить исключения правописания օ и ո',
      en: 'Review spelling exceptions for օ and ո',
    },
    dueLabel: {
      hy: 'Վաղը, 10:00',
      ru: 'Завтра, 10:00',
      en: 'Tomorrow, 10:00',
    },
    dueDone: {
      hy: 'Ավարտված է',
      ru: 'Выполнено',
      en: 'Completed',
    },
  },
  'hw-3': {
    title: {
      hy: 'Կարդալ Մեսրոպ Մաշտոցի մասին պարբերությունը',
      ru: 'Прочитать раздел о Месропе Маштоце',
      en: 'Read the section about Mesrop Mashtots',
    },
    dueLabel: {
      hy: 'Ավարտված է',
      ru: 'Выполнено',
      en: 'Completed',
    },
    dueDone: {
      hy: 'Ավարտված է',
      ru: 'Выполнено',
      en: 'Completed',
    },
  },
};

export const SEED_ACTIVITIES: Record<string, { title: LocalizedText; subtitle: LocalizedText }> = {
  'act-1': {
    title: {
      hy: 'Մաթեմատիկա · Դաս 12',
      ru: 'Математика · Урок 12',
      en: 'Mathematics · Lesson 12',
    },
    subtitle: {
      hy: 'Ավարտված է այսօր, 15:30-ին',
      ru: 'Завершено сегодня в 15:30',
      en: 'Completed today at 15:30',
    },
  },
  'act-2': {
    title: {
      hy: 'Թեստ · Հայոց լեզու',
      ru: 'Тест · Армянский язык',
      en: 'Quiz · Armenian Language',
    },
    subtitle: {
      hy: 'Ձեր արդյունքը՝ 92%',
      ru: 'Ваш результат: 92%',
      en: 'Your score: 92%',
    },
  },
};

export const SEED_NOTIFICATIONS: Record<
  string,
  { title: LocalizedText; body: LocalizedText; timeLabel: LocalizedText }
> = {
  'notif-1': {
    title: {
      hy: 'Օրվա մարտահրավերը պատրաստ է',
      ru: 'Вызов дня готов',
      en: 'Daily challenge is ready',
    },
    body: {
      hy: 'Պատասխանիր 5 արագ հարցի և պահպանիր 7-օրյա շարքդ։',
      ru: 'Ответь на 5 быстрых вопросов и сохрани 7-дневную серию.',
      en: 'Answer 5 quick questions to keep your 7-day streak alive.',
    },
    timeLabel: {
      hy: '10 ր առաջ',
      ru: '10 мин назад',
      en: '10 min ago',
    },
  },
  'notif-3': {
    title: {
      hy: 'Շնորհավորում ենք՝ 7 օր անընդմեջ',
      ru: 'Поздравляем: 7 дней подряд',
      en: 'Congratulations: 7-day streak',
    },
    body: {
      hy: 'Դու հասել ես շաբաթվա ուսումնական նպատակին։',
      ru: 'Ты достиг учебной цели на эту неделю.',
      en: 'You reached your weekly learning goal.',
    },
    timeLabel: {
      hy: 'Երեկ',
      ru: 'Вчера',
      en: 'Yesterday',
    },
  },
};

export const SEED_CHAT_TITLES: Record<string, LocalizedText> = {
  'session-welcome': {
    hy: 'Ծանոթություն Mitq AI-ի հետ',
    ru: 'Знакомство с Mitq AI',
    en: 'Getting started with Mitq AI',
  },
};

export const SEED_CHAT_MESSAGES: Record<
  string,
  { content: LocalizedText; suggestedFollowUps: { hy: string[]; ru: string[]; en: string[] } }
> = {
  'msg-welcome-1': {
    content: {
      hy: 'Բարև։ Ես Mitq AI-ն եմ։ Ի՞նչ ենք այսօր սովորելու։',
      ru: 'Привет! Я Mitq AI. Что мы сегодня изучаем?',
      en: 'Hi! I am Mitq AI. What are we studying today?',
    },
    suggestedFollowUps: {
      hy: ['Բացատրի՛ր Պյութագորասի թեորեմը', 'Օգնի՛ր լուծել հավասարումը'],
      ru: ['Объясни теорему Пифагора', 'Помоги решить уравнение'],
      en: ['Explain the Pythagorean theorem', 'Help me solve an equation'],
    },
  },
};

export function localizeHomework(task: HomeworkTask, lang: Language): HomeworkTask {
  const key = task.i18nKey ?? task.id;
  const seed = SEED_HOMEWORK[key];
  if (!seed) {
    if (task.dueLabel === 'Այսօր' || task.dueLabel === 'Сегодня' || task.dueLabel === 'Today') {
      return {
        ...task,
        dueLabel: lang === 'ru' ? 'Сегодня' : lang === 'en' ? 'Today' : 'Այսօր',
      };
    }
    return task;
  }
  return {
    ...task,
    title: seed.title[lang],
    dueLabel: task.completed ? seed.dueDone[lang] : seed.dueLabel[lang],
  };
}

export function localizeActivity(item: ActivityItem, lang: Language): ActivityItem {
  const key = item.i18nKey ?? item.id;
  const seed = SEED_ACTIVITIES[key];
  if (!seed) {
    return item;
  }
  return {
    ...item,
    title: seed.title[lang],
    subtitle: seed.subtitle[lang],
  };
}

export function localizeNotification(item: NotificationItem, lang: Language): NotificationItem {
  const key = item.i18nKey ?? item.id;
  const seed = SEED_NOTIFICATIONS[key];
  if (!seed) return item;
  return {
    ...item,
    title: seed.title[lang],
    body: seed.body[lang],
    timeLabel: seed.timeLabel[lang],
  };
}

export function localizeQuizResult(result: QuizResult, lang: Language): QuizResult {
  if (result.examTitleI18n) {
    return { ...result, examTitle: result.examTitleI18n[lang] };
  }
  const seed = SEED_EXAM_TITLES[result.examId];
  if (seed) {
    return { ...result, examTitle: seed[lang] };
  }
  return result;
}

export function localizeChatMessage(msg: ChatMessage, lang: Language): ChatMessage {
  const key = msg.i18nKey ?? msg.id;
  const seed = SEED_CHAT_MESSAGES[key];
  if (!seed) return msg;
  return {
    ...msg,
    content: seed.content[lang],
    suggestedFollowUps: seed.suggestedFollowUps[lang],
  };
}

export function localizeChatSession(session: ChatSession, lang: Language): ChatSession {
  const key = session.i18nKey ?? session.id;
  const seedTitle = SEED_CHAT_TITLES[key];
  return {
    ...session,
    title: seedTitle ? seedTitle[lang] : session.title,
    messages: session.messages.map((m) => localizeChatMessage(m, lang)),
  };
}
