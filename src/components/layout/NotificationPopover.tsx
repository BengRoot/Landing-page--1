import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';

/**
 * CARBON VELOCITY topbar notification bell with racing-red unread indicator.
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
        className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#747982]/25 bg-[#17191E] text-[#A5A7AC] hover:border-[#747982]/50 hover:bg-[#202329] hover:text-[#F5F5F2] transition-colors cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#C5B9A5] ring-2 ring-[#101114] shadow-[0_0_8px_#C5B9A5]"
          />
        )}
      </button>

      {open && (
        <div
          role="region"
          aria-label="Workspace notifications"
          className="absolute right-0 mt-2 w-80 bg-[#17191E] border border-[#747982]/35 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] z-40 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#747982]/20">
            <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#F5F5F2]">
              Telemetry Alerts {unreadCount > 0 && `(${unreadCount})`}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-[11px] text-[#86B9D5] hover:text-[#F5F5F2] cursor-pointer"
              >
                <CheckCheck className="h-3 w-3" />
                Clear all
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-[#747982]/15">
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
                  'w-full text-left px-4 py-3 hover:bg-[#202329] transition-colors flex items-start gap-2.5 cursor-pointer',
                  !item.read && 'bg-[#C5B9A5]/[0.05]',
                )}
              >
                <span
                  className={cn(
                    'mt-1.5 h-1.5 w-1.5 rounded-full shrink-0',
                    item.read ? 'bg-transparent' : 'bg-[#C5B9A5]',
                  )}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#F5F5F2] truncate">{item.title}</p>
                    <span className="text-[10px] font-mono text-[#747982] shrink-0">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A5A7AC] mt-0.5 line-clamp-2">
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
