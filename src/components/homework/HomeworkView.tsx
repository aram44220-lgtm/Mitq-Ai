import { useState } from 'react';
import { CheckCircle2, Circle, MessageCircle, Plus, Trash2 } from 'lucide-react';
import type { Translations } from '../../constants/i18n';
import { SUBJECTS, getSubjectById } from '../../data/subjects';
import type { AppScreen, HomeworkTask, PersistedState, SubjectId } from '../../types/app';

interface HomeworkViewProps {
  state: PersistedState;
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onAddTask: (task: Omit<HomeworkTask, 'id' | 'completed'>) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function HomeworkView({
  state,
  t,
  onNavigate,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: HomeworkViewProps) {
  const { language } = state.settings;
  const [tab, setTab] = useState<'pending' | 'done'>('pending');
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState<SubjectId>('math');
  const [dueLabel, setDueLabel] = useState('');
  const [priority, setPriority] = useState<HomeworkTask['priority']>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      subjectId,
      dueDate: new Date().toISOString().slice(0, 10),
      dueLabel: dueLabel.trim() || t.homework.todayDefault,
      priority,
    });
    setTitle('');
    setDueLabel('');
  };

  const visibleTasks = state.homeworkTasks.filter((task) =>
    tab === 'pending' ? !task.completed : task.completed
  );

  return (
    <div className="space-y-5 max-w-4xl mx-auto animate-fade-up">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#20243A] dark:text-white tracking-tight">
          {t.homework.title}
        </h1>
        <p className="text-sm text-[#6C7288] dark:text-slate-400 mt-1">
          {t.homework.subtitle}
        </p>
      </header>

      {/* Add Task Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#171B2E] rounded-[24px] p-5 mitq-card space-y-3.5"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.homework.taskPlaceholder}
            className="flex-1 px-4 py-3 rounded-2xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E6E9F2] dark:border-slate-700 text-sm text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#7566E8] hover:bg-[#5C4ED1] disabled:opacity-50 text-white text-sm font-bold transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{t.common.add}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value as SubjectId)}
            aria-label={t.home.subjectsTitle}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E6E9F2] dark:border-slate-700 text-xs font-semibold text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title[language]}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={dueLabel}
            onChange={(e) => setDueLabel(e.target.value)}
            placeholder={t.homework.duePlaceholder}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E6E9F2] dark:border-slate-700 text-xs text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as HomeworkTask['priority'])}
            aria-label={t.homework.priorityAria}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1F243D] border border-[#E6E9F2] dark:border-slate-700 text-xs font-semibold text-[#20243A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
          >
            <option value="low">{t.homework.priorityLow}</option>
            <option value="medium">{t.homework.priorityMedium}</option>
            <option value="high">{t.homework.priorityHigh}</option>
          </select>
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-white dark:bg-[#171B2E] mitq-card">
        <button
          type="button"
          onClick={() => setTab('pending')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer tabular-nums ${
            tab === 'pending'
              ? 'bg-[#7566E8] text-white'
              : 'text-[#5A6075] dark:text-slate-300'
          }`}
        >
          {t.homework.pending} ({state.homeworkTasks.filter((hw) => !hw.completed).length})
        </button>
        <button
          type="button"
          onClick={() => setTab('done')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer tabular-nums ${
            tab === 'done'
              ? 'bg-[#7566E8] text-white'
              : 'text-[#5A6075] dark:text-slate-300'
          }`}
        >
          {t.homework.doneTab} ({state.homeworkTasks.filter((hw) => hw.completed).length})
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-2.5">
        {visibleTasks.length === 0 ? (
          <div className="bg-white dark:bg-[#171B2E] rounded-[24px] p-10 text-center mitq-card text-sm text-[#777D91]">
            {t.homework.noTasks}
          </div>
        ) : (
          visibleTasks.map((task) => {
            const subj = getSubjectById(task.subjectId);
            return (
              <div
                key={task.id}
                className="bg-white dark:bg-[#171B2E] rounded-[20px] p-4 flex items-center gap-3.5 mitq-card"
              >
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={task.title}
                  className="text-[#7566E8] cursor-pointer shrink-0 p-1"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-[#18A058]" />
                  ) : (
                    <Circle className="w-6 h-6 text-[#A3A8BD]" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-bold ${
                      task.completed
                        ? 'line-through text-[#8E94A8]'
                        : 'text-[#20243A] dark:text-white'
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#6F758A] dark:text-slate-400">
                    <span>{subj?.title[language] ?? task.subjectId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.dueLabel}</span>
                    {task.priority === 'high' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#DC2626] dark:text-[#F87171]">
                          {t.homework.priorityHigh}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!task.completed && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          name: 'ai',
                          initialPrompt:
                            language === 'ru'
                              ? `Помоги понять это домашнее задание: ${task.title}`
                              : language === 'en'
                                ? `Help me understand this homework task: ${task.title}`
                                : `Օգնիր հասկանալ այս տնային առաջադրանքը․ ${task.title}`,
                        })
                      }
                      aria-label={t.homework.askAi}
                      className="p-2 rounded-xl bg-[#EEEAFE] dark:bg-[#2A2352] text-[#6B5CE7] hover:opacity-85 transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={t.common.delete}
                    className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 text-[#9AA0B4] hover:text-red-500 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
