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
  Settings,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { useToast } from '@/components/ui';
import { NAV_ITEMS } from './navConfig';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

/**
 * CARBON VELOCITY Ctrl/Cmd+K command palette for modules, tasks, workflows, and AI actions.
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
        description: 'Open Creative Engine (AI Writer)',
        icon: PenLine,
        run: () => setActiveRoute('writer'),
      },
      {
        label: 'Analyze Document',
        description: 'Open Document Command Center',
        icon: FileUp,
        run: () => setActiveRoute('documents'),
      },
      {
        label: 'Add Task',
        description: 'Create a task from Control Center',
        icon: CheckSquare,
        run: () => {
          setActiveRoute('dashboard');
          setQuickAddTaskOpen(true);
        },
      },
      {
        label: 'Open Automation Flows',
        description: 'Inspect triggers & workflow nodes',
        icon: Workflow,
        run: () => setActiveRoute('automation'),
      },
      {
        label: 'Workspace Settings',
        description: 'Configure integrations & security',
        icon: Settings,
        run: () => setActiveRoute('settings'),
      },
      {
        label: 'Ask Nexa Assistant',
        description: 'Summarize urgent tasks into a client update',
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

  const safeActiveIndex =
    selectableCount > 0 ? activeIndex % selectableCount : 0;

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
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
      runAtIndex(safeActiveIndex);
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
            className="fixed inset-0 bg-[#07080A]/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl bg-[#14131D]/92 backdrop-blur-2xl border border-white/[0.14] rounded-2xl shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.085]">
              <Search className="h-4 w-4 text-[#7C5CFF] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search modules, tasks, or ask Vellum AI..."
                className="w-full bg-transparent text-sm text-[#F6F5F1] placeholder:text-[#5C626E] focus:outline-none"
              />
              <kbd className="font-mono text-[10px] text-[#9EA3AE] bg-[#07080A] border border-white/[0.1] px-1.5 py-0.5 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-[min(70vh,520px)] space-y-3 overflow-y-auto p-2">
              {trimmed.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                    AI Command
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      launchAssistantWithPrompt(query.trim());
                      handleClose();
                    }}
                    aria-selected={activeIndex === 0}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded border px-3 py-2 text-xs transition-colors ${
                      activeIndex === 0
                        ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#F6F5F1]'
                        : 'border-[#38BDF8]/30 bg-[#38BDF8]/8 text-[#9EA3AE] hover:bg-[#38BDF8]/15'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Sparkles className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                      <span className="truncate">Ask Assistant: “{query.trim()}”</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                  </button>
                </div>
              )}

              {matchingActions.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#747982]">
                    Quick Actions
                  </p>
                  <div className="space-y-0.5">
                    {matchingActions.map((action, index) => {
                      const Icon = action.icon;
                      const itemIndex = (trimmed.length > 0 ? 1 : 0) + index;
                      const selected = activeIndex === itemIndex;
                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => {
                            action.run();
                            handleClose();
                          }}
                          aria-selected={selected}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            selected
                              ? 'bg-[#0E0E0E] border border-[#E8DFC8]/45'
                              : 'border border-transparent hover:bg-[#0E0E0E]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0 text-[#E8DFC8]" />
                            <span className="text-xs font-medium text-[#F5F5F2]">
                              {action.label}
                            </span>
                            <span className="hidden truncate text-[11px] text-[#A5A7AC] sm:inline">
                              {action.description}
                            </span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#747982]" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchingRoutes.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#747982]">
                    Modules
                  </p>
                  <div className="space-y-0.5">
                    {matchingRoutes.map((item) => {
                      const Icon = item.icon;
                      const itemIndex =
                        (trimmed.length > 0 ? 1 : 0) +
                        matchingActions.length +
                        matchingRoutes.indexOf(item);
                      const selected = activeIndex === itemIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveRoute(item.id);
                            handleClose();
                          }}
                          aria-selected={selected}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            selected
                              ? 'bg-[#0E0E0E] border border-[#E8DFC8]/45'
                              : 'border border-transparent hover:bg-[#0E0E0E]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="h-4 w-4 text-[#A5A7AC] shrink-0" />
                            <span className="text-xs font-medium text-[#F5F5F2]">
                              {item.label}
                            </span>
                            <span className="text-[11px] truncate hidden sm:inline text-[#A5A7AC]">
                              {item.description}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#747982] shrink-0">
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
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#747982]">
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
                      const selected = activeIndex === itemIndex;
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
                          aria-selected={selected}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                            selected
                              ? 'bg-[#0E0E0E] border border-[#E8DFC8]/45'
                              : 'border border-transparent hover:bg-[#0E0E0E]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#78B89A] shrink-0" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-[#A5A7AC] shrink-0" />
                            )}
                            <span
                              className={`text-xs truncate ${
                                isDone ? 'line-through text-[#747982]' : 'text-[#F5F5F2]'
                              }`}
                            >
                              {task.title}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-[#747982] shrink-0">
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
                  <p className="text-xs text-[#747982] text-center py-6">
                    Start typing to search modules, tasks, or issue AI commands.
                  </p>
                )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
