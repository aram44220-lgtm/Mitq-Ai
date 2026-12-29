import { Bell, CheckCheck, ChevronRight, X } from 'lucide-react';
import type { AppScreen, NotificationItem } from '../../types/app';
import type { Translations } from '../../constants/i18n';

interface NotificationsDrawerProps {
  open: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSelectNotification: (item: NotificationItem) => void;
  onNavigate: (screen: AppScreen) => void;
  t: Translations;
}

export function NotificationsDrawer({
  open,
  onClose,
  notifications,
  onMarkAllRead,
  onSelectNotification,
  t,
}: NotificationsDrawerProps) {
  if (!open) return null;

  const hasUnread = notifications.some((n) => !n.read);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div
        className="w-full max-w-md bg-white dark:bg-[#171B2E] h-full shadow-2xl flex flex-col animate-fade-up"
        role="dialog"
        aria-modal="true"
        aria-label={t.notifications.title}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ECEEF4] dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-[#7566E8]" />
            <h2 className="text-lg font-bold text-[#20243A] dark:text-white">
              {t.notifications.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {hasUnread && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7566E8] hover:text-[#5C4ED1] px-2.5 py-1.5 rounded-lg hover:bg-[#EEEAFE] dark:hover:bg-[#2A2452] transition cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{t.notifications.markAllRead}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-[#777D91] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="text-center py-16 text-[#777D91]">
              <Bell className="w-10 h-10 mx-auto opacity-30 mb-3" />
              <p className="text-sm font-medium">{t.notifications.empty}</p>
            </div>
          ) : (
            notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNotification(item)}
                className={`w-full text-left p-4 rounded-2xl transition flex items-start gap-3 cursor-pointer ${
                  item.read
                    ? 'bg-[#F7F8FC] dark:bg-[#1E233A] hover:bg-[#EFF1F8] dark:hover:bg-[#252B46]'
                    : 'bg-[#F3F0FF] dark:bg-[#29234C] hover:bg-[#EAE5FF] dark:hover:bg-[#312A5C]'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#20243A] dark:text-white truncate">
                      {item.title}
                    </p>
                    <span className="text-[11px] text-[#777D91] dark:text-slate-400 shrink-0 tabular-nums">
                      {item.timeLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A6075] dark:text-slate-300">
                    {item.body}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#777D91] shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
