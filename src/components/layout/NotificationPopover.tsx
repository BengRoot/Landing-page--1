import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';

/**
 * Topbar notification bell with interactive unread popover.
 */
export function NotificationPopover() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    setActiveRoute,
  } = useWorkspace();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={open}
        className="relative p-2 rounded-lg text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.06] transition-colors cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#7C5CFF] ring-2 ring-[#090A0F]"
          />
        )}
      </button>

      {open && (
        <div
          role="region"
          aria-label="Workspace notifications"
          className="absolute right-0 mt-2 w-80 bg-[#11131C] border border-white/[0.12] rounded-xl shadow-2xl z-40 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
            <span className="text-xs font-semibold text-[#F4F5F8]">
              Notifications {unreadCount > 0 && `(${unreadCount})`}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-[11px] text-[#9E87FF] hover:text-[#B4A2FF] cursor-pointer"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-white/[0.06]">
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  markNotificationRead(item.id);
                  setActiveRoute(item.route);
                  setOpen(false);
                }}
                className={cn(
                  'w-full text-left px-4 py-3 hover:bg-white/[0.04] transition-colors flex items-start gap-2.5 cursor-pointer',
                  !item.read && 'bg-[#7C5CFF]/[0.05]',
                )}
              >
                <span
                  className={cn(
                    'mt-1.5 h-1.5 w-1.5 rounded-full shrink-0',
                    item.read ? 'bg-transparent' : 'bg-[#7C5CFF]',
                  )}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#F4F5F8] truncate">{item.title}</p>
                    <span className="text-[10px] font-mono text-[#5E6478] shrink-0">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9CA3B8] mt-0.5 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
