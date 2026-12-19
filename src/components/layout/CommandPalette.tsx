import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Circle, Search, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { useToast } from '@/components/ui';
import { NAV_ITEMS } from './navConfig';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Global Ctrl/Cmd+K command palette for module navigation, tasks, and AI actions.
 */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { setActiveRoute, tasks, toggleTaskDone, launchAssistantWithPrompt } =
    useWorkspace();
  const { pushToast } = useToast();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingRoutes = useMemo(
    () =>
      NAV_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed),
      ),
    [trimmed],
  );

  const matchingTasks = useMemo(
    () =>
      tasks
        .filter((task) => task.title.toLowerCase().includes(trimmed))
        .slice(0, 4),
    [tasks, trimmed],
  );

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl bg-[#11131C] border border-white/[0.14] rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
              <Search className="h-4 w-4 text-[#5E6478] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules, tasks, or ask Nexa Assistant..."
                className="w-full bg-transparent text-sm text-[#F4F5F8] placeholder:text-[#5E6478] focus:outline-none"
              />
              <kbd className="font-mono text-[10px] text-[#5E6478] bg-white/[0.05] px-1.5 py-0.5 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-3">
              {trimmed.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#5E6478]">
                    AI Action
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      launchAssistantWithPrompt(query.trim());
                      handleClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-xs text-[#F4F5F8] bg-[#7C5CFF]/12 hover:bg-[#7C5CFF]/20 border border-[#7C5CFF]/25 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Sparkles className="h-3.5 w-3.5 text-[#9E87FF] shrink-0" />
                      <span className="truncate">Ask Assistant: “{query.trim()}”</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#9E87FF] shrink-0" />
                  </button>
                </div>
              )}

              {matchingRoutes.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#5E6478]">
                    Modules
                  </p>
                  <div className="space-y-0.5">
                    {matchingRoutes.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveRoute(item.id);
                            handleClose();
                          }}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left hover:bg-white/[0.05] transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="h-4 w-4 text-[#9CA3B8] shrink-0" />
                            <span className="text-xs font-medium text-[#F4F5F8]">
                              {item.label}
                            </span>
                            <span className="text-[11px] text-[#5E6478] truncate hidden sm:inline">
                              {item.description}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#5E6478] shrink-0">
                            {item.shortcut}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchingTasks.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#5E6478]">
                    Tasks (Click to toggle)
                  </p>
                  <div className="space-y-0.5">
                    {matchingTasks.map((task) => {
                      const isDone = task.status === 'done';
                      return (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => {
                            toggleTaskDone(task.id);
                            pushToast({
                              title: isDone ? 'Task reopened' : 'Task completed',
                              description: task.title,
                              tone: 'success',
                            });
                          }}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left hover:bg-white/[0.05] transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-[#5E6478] shrink-0" />
                            )}
                            <span
                              className={`text-xs truncate ${
                                isDone ? 'line-through text-[#5E6478]' : 'text-[#F4F5F8]'
                              }`}
                            >
                              {task.title}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#5E6478] shrink-0">
                            {task.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchingRoutes.length === 0 &&
                matchingTasks.length === 0 &&
                trimmed.length === 0 && (
                  <p className="text-xs text-[#5E6478] text-center py-6">
                    Start typing to search workspace modules or tasks.
                  </p>
                )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
