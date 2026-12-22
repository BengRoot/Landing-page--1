import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CheckCheck } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';

/**
 * Topbar notification bell with animated telemetry alerts popover.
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
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#B4B2BE] backdrop-blur-md hover:border-white/[0.2] hover:bg-white/[0.1] hover:text-[#F8F7F4] transition-colors cursor-pointer"
      >
        <Bell className="h-3.5 w-3.5" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#7C5CFF] ring-2 ring-[#0A0C10]"
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="region"
            aria-label="Workspace notifications"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-80 bg-[#14131D]/92 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] z-40 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.085]">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-[#F6F5F1] tabular-nums">
                Telemetry Alerts {unreadCount > 0 && `(${unreadCount})`}
              </span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[11px] text-[#38BDF8] hover:text-[#F6F5F1] cursor-pointer"
                >
                  <CheckCheck className="h-3 w-3" />
                  Clear all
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
                    'w-full text-left px-4 py-3 hover:bg-[#141821] transition-colors flex items-start gap-2.5 cursor-pointer',
                    !item.read && 'bg-[#7C5CFF]/[0.06]',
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
                      <p className="text-xs font-medium text-[#F6F5F1] truncate">{item.title}</p>
                      <span className="text-[10px] font-mono tabular-nums text-[#5C626E] shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9EA3AE] mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
