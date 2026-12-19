import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CheckSquare,
  Circle,
  FileUp,
  PenLine,
  Search,
  Sparkles,
} from 'lucide-react';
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
  const {
    setActiveRoute,
    setQuickAddTaskOpen,
    tasks,
    toggleTaskDone,
    launchAssistantWithPrompt,
  } = useWorkspace();
  const { pushToast } = useToast();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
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

  const quickActions = useMemo(
    () => [
      {
        label: 'New Draft',
        description: 'Open AI Writer',
        icon: PenLine,
        run: () => setActiveRoute('writer'),
      },
      {
        label: 'Analyze Document',
        description: 'Open Document Intel',
        icon: FileUp,
        run: () => setActiveRoute('documents'),
      },
      {
        label: 'Add Task',
        description: 'Create a task from the dashboard',
        icon: CheckSquare,
        run: () => {
          setActiveRoute('dashboard');
          setQuickAddTaskOpen(true);
        },
      },
      {
        label: 'Ask Nexa Assistant',
        description: 'Start with an urgent-task summary',
        icon: Bot,
        run: () => launchAssistantWithPrompt('Summarize my urgent tasks into a client update'),
      },
    ],
    [launchAssistantWithPrompt, setActiveRoute, setQuickAddTaskOpen],
  );
  const matchingActions = useMemo(
    () =>
      quickActions.filter(
        (action) =>
          action.label.toLowerCase().includes(trimmed) ||
          action.description.toLowerCase().includes(trimmed),
      ),
    [quickActions, trimmed],
  );

  const selectableCount =
    (trimmed.length > 0 ? 1 : 0) +
    matchingActions.length +
    matchingRoutes.length +
    matchingTasks.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmed]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const runAtIndex = (index: number) => {
    let currentIndex = index;
    if (trimmed.length > 0) {
      if (currentIndex === 0) {
        launchAssistantWithPrompt(query.trim());
        handleClose();
        return;
      }
      currentIndex -= 1;
    }

    if (currentIndex < matchingActions.length) {
      matchingActions[currentIndex].run();
      handleClose();
      return;
    }
    currentIndex -= matchingActions.length;

    if (currentIndex < matchingRoutes.length) {
      setActiveRoute(matchingRoutes[currentIndex].id);
      handleClose();
      return;
    }
    currentIndex -= matchingRoutes.length;

    const task = matchingTasks[currentIndex];
    if (task) {
      const isDone = task.status === 'done';
      toggleTaskDone(task.id);
      pushToast({
        title: isDone ? 'Task reopened' : 'Task completed',
        description: task.title,
        tone: 'success',
      });
      handleClose();
    }
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && selectableCount > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % selectableCount);
    } else if (event.key === 'ArrowUp' && selectableCount > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + selectableCount) % selectableCount);
    } else if (event.key === 'Enter' && selectableCount > 0) {
      event.preventDefault();
      runAtIndex(activeIndex);
    }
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
            className="relative z-10 w-full max-w-xl bg-[#10131C] border border-[#2E374D] rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1E2433]">
              <Search className="h-4 w-4 text-[#64748B] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search modules, tasks, or ask Nexa Assistant..."
                className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
              />
              <kbd className="font-mono text-[10px] text-[#64748B] bg-[#151926] px-1.5 py-0.5 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-[min(70vh,520px)] space-y-3 overflow-y-auto p-2">
              {trimmed.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    AI Action
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      launchAssistantWithPrompt(query.trim());
                      handleClose();
                    }}
                    aria-selected={activeIndex === 0}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2 text-xs transition-colors ${
                      activeIndex === 0
                        ? 'border-white bg-white text-[#090A0F]'
                        : 'border-[#6366F1]/30 bg-[#6366F1]/12 hover:bg-[#6366F1]/20'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Sparkles className="h-3.5 w-3.5 text-[#818CF8] shrink-0" />
                      <span className="truncate">Ask Assistant: “{query.trim()}”</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#818CF8] shrink-0" />
                  </button>
                </div>
              )}

              {matchingActions.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    Quick Actions
                  </p>
                  <div className="space-y-0.5">
                    {matchingActions.map((action, index) => {
                      const Icon = action.icon;
                      const itemIndex = (trimmed.length > 0 ? 1 : 0) + index;
                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => {
                            action.run();
                            handleClose();
                          }}
                          aria-selected={activeIndex === itemIndex}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            activeIndex === itemIndex
                              ? 'bg-[#151926]'
                              : 'hover:bg-[#151926]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0 text-[#818CF8]" />
                            <span className={`text-xs font-medium ${activeIndex === itemIndex ? 'text-[#090A0F]' : 'text-white'}`}>
                              {action.label}
                            </span>
                            <span className={`hidden truncate text-[11px] sm:inline ${activeIndex === itemIndex ? 'text-[#475569]' : 'text-[#64748B]'}`}>
                              {action.description}
                            </span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchingRoutes.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    Modules
                  </p>
                  <div className="space-y-0.5">
                    {matchingRoutes.map((item) => {
                      const Icon = item.icon;
                      const itemIndex =
                        (trimmed.length > 0 ? 1 : 0) +
                        matchingActions.length +
                        matchingRoutes.indexOf(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveRoute(item.id);
                            handleClose();
                          }}
                          aria-selected={activeIndex === itemIndex}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            activeIndex === itemIndex
                              ? 'bg-[#151926]'
                              : 'hover:bg-[#151926]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="h-4 w-4 text-[#94A3B8] shrink-0" />
                            <span className={`text-xs font-medium ${activeIndex === itemIndex ? 'text-[#090A0F]' : 'text-white'}`}>
                              {item.label}
                            </span>
                            <span className={`text-[11px] truncate hidden sm:inline ${activeIndex === itemIndex ? 'text-[#475569]' : 'text-[#64748B]'}`}>
                              {item.description}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#64748B] shrink-0">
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
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    Tasks (Click to toggle)
                  </p>
                  <div className="space-y-0.5">
                    {matchingTasks.map((task) => {
                      const isDone = task.status === 'done';
                      const itemIndex =
                        (trimmed.length > 0 ? 1 : 0) +
                        matchingActions.length +
                        matchingRoutes.length +
                        matchingTasks.indexOf(task);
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
                          aria-selected={activeIndex === itemIndex}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            activeIndex === itemIndex
                              ? 'bg-[#151926]'
                              : 'hover:bg-[#151926]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                            )}
                            <span
                              className={`text-xs truncate ${
                                isDone ? 'line-through text-[#64748B]' : activeIndex === itemIndex ? 'text-[#090A0F]' : 'text-white'
                              }`}
                            >
                              {task.title}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#64748B] shrink-0">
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
                  <p className="text-xs text-[#64748B] text-center py-6">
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
