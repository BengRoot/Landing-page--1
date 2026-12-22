import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Plus } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { TaskPriority } from '@/app/workspaceTypes';
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  useToast,
} from '@/components/ui';
import { TaskModal } from '@/features/tasks/components/TaskModal';

const PRIORITIES: TaskPriority[] = ['urgent', 'high', 'medium', 'low'];
const PRIORITY_STYLES: Record<TaskPriority, string> = {
  urgent: 'border-rose-400/25 bg-rose-400/[0.08] text-rose-300',
  high: 'border-amber-400/25 bg-amber-400/[0.08] text-amber-300',
  medium: 'border-[#86B9D5]/25 bg-[#86B9D5]/[0.07] text-[#86B9D5]',
  low: 'border-white/10 bg-white/[0.03] text-[#A5A7AC]',
};
const DUE_DATE_OPTIONS = [
  'Today, 5:00 PM',
  'Tomorrow',
  'This week',
  'Dec 22',
  'Dec 23',
  'No due date',
];

type TaskFilter = 'open' | 'urgent' | 'high' | 'completed';

const FILTERS: { id: TaskFilter; label: string }[] = [
  { id: 'open', label: 'Open' },
  { id: 'urgent', label: 'Urgent' },
  { id: 'high', label: 'High priority' },
  { id: 'completed', label: 'Completed' },
];

/**
 * CARBON VELOCITY dashboard task queue with inline controls.
 */
export function PendingTasksCard() {
  const {
    tasks,
    counts: workspaceCounts,
    addTask,
    updateTask,
    toggleTaskDone,
    setActiveRoute,
    quickAddTaskOpen,
    setQuickAddTaskOpen,
  } = useWorkspace();
  const { pushToast } = useToast();
  const [filter, setFilter] = useState<TaskFilter>('open');
  const [tagFilter, setTagFilter] = useState('all');
  const tagOptions = useMemo(
    () => [...new Set(tasks.map((task) => task.tag))].sort(),
    [tasks],
  );

  const counts = useMemo(
    () => ({
      open: workspaceCounts.openTasks,
      urgent: workspaceCounts.urgentTasks,
      high: workspaceCounts.highTasks,
      completed: workspaceCounts.completedTasks,
    }),
    [workspaceCounts],
  );

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (filter === 'completed') {
        return task.status === 'done' && (tagFilter === 'all' || task.tag === tagFilter);
      }
      if (task.status === 'done') return false;
      if (filter === 'urgent') return task.priority === 'urgent';
      if (filter === 'high') return task.priority === 'high';
      return true;
    });
    return filtered
      .filter((task) => tagFilter === 'all' || task.tag === tagFilter)
      .slice(0, 4);
  }, [tasks, filter, tagFilter]);

  const handleSaveTask = (data: Parameters<typeof addTask>[0]) => {
    addTask(data);
    pushToast({
      title: 'Task queued',
      description: data.title,
      tone: 'success',
    });
  };

  return (
    <>
      <Card
        padding="sm"
        className="relative flex min-h-[340px] flex-col overflow-hidden border-white/[0.1] bg-[radial-gradient(ellipse_at_top_left,rgba(134,185,213,0.07),transparent_42%),#0F1116] shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
      >
        <CardHeader className="mb-3">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-[15px]">Execution Queue</CardTitle>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-[#86B9D5]/25 bg-[#86B9D5]/[0.08] px-1.5 font-mono text-[10px] font-semibold tabular-nums text-[#86B9D5]">
                {counts.open}
              </span>
            </div>
            <CardDescription>
              Prioritize, adjust deadlines, or complete deliverables inline.
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => setQuickAddTaskOpen(true)}
            >
              Add task
            </Button>
            <Button
              variant="ghost"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => setActiveRoute('tasks')}
            >
              Board
            </Button>
          </div>
        </CardHeader>

        <div className="mb-2.5 flex flex-wrap items-center gap-1.5" aria-label="Task filters">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                filter === item.id
                  ? 'border-white/20 bg-gradient-to-r from-[#7C6CF6] to-[#F39C6B] text-white shadow-[0_4px_14px_rgba(124,108,246,0.3)]'
                  : 'border-white/[0.1] bg-white/[0.04] text-[#B4B2BE] hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-[#F8F7F4]'
              }`}
            >
              {item.label}
              <span className="ml-1.5 font-mono opacity-80">{counts[item.id]}</span>
            </button>
          ))}
        </div>

        <div className="mb-2.5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-2.5" aria-label="Filter tasks by tag">
          <span className="mr-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#747982]">
            Stream
          </span>
          {['all', ...tagOptions].map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={tagFilter === tag}
              onClick={() => setTagFilter(tag)}
              className={`rounded border px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer ${
                tagFilter === tag
                  ? 'border-[#38BDF8]/55 bg-[#38BDF8]/15 text-[#7DD3FC]'
                  : 'border-white/[0.085] bg-[#07080A] text-[#9EA3AE] hover:border-[#38BDF8]/35 hover:text-[#F6F5F1]'
              }`}
            >
              {tag === 'all' ? 'All' : tag}
            </button>
          ))}
        </div>

        {visibleTasks.length === 0 ? (
          <EmptyState
            icon={<CheckCircle2 className="h-5 w-5 text-[#78B89A]" />}
            title={filter === 'completed' ? 'No completed tasks yet' : 'Queue clear'}
            description={
              filter === 'completed'
                ? 'Completed tasks will appear here so you can reopen them.'
                : 'No tasks match this priority filter. Try another view or add a task.'
            }
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setQuickAddTaskOpen(true)}
              >
                Add a task
              </Button>
            }
          />
        ) : (
          <ul className="space-y-2">
            {visibleTasks.map((task) => {
              const isDone = task.status === 'done';
              const dueDates = [...new Set([task.dueDate, ...DUE_DATE_OPTIONS])];
              return (
                <li key={task.id}>
                  <div
                    className={`group relative overflow-hidden rounded-lg border border-white/[0.07] bg-gradient-to-r from-white/[0.035] to-white/[0.012] px-3 py-2.5 pl-4 shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-px hover:border-white/[0.14] hover:from-white/[0.055] hover:to-white/[0.02] ${
                      task.priority === 'urgent'
                        ? 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-rose-400/80'
                        : task.priority === 'high'
                          ? 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-[#E8DFC8]'
                          : 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-white/25'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => {
                          toggleTaskDone(task.id);
                          pushToast({
                            title: isDone ? 'Task reopened' : 'Task completed',
                            description: task.title,
                            tone: isDone ? 'info' : 'success',
                            action: {
                              label: 'Undo',
                              onClick: () => toggleTaskDone(task.id),
                            },
                          });
                        }}
                        aria-label={isDone ? `Reopen ${task.title}` : `Complete ${task.title}`}
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[#E8DFC8]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_64px_90px] items-center gap-2">
                          <p
                            className={`min-w-0 text-xs font-medium leading-4 ${
                              isDone
                                ? 'text-[#747982] line-through'
                                : 'text-[#F5F5F2]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <span
                            className={`inline-flex w-16 justify-center rounded border px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.08em] ${PRIORITY_STYLES[task.priority]}`}
                          >
                            {task.priority}
                          </span>
                          <span className="w-[90px] whitespace-nowrap rounded border border-white/[0.07] bg-black/10 px-1.5 py-0.5 text-right font-mono text-[9px] uppercase tracking-[0.08em] text-[#9297A1]">
                            {task.tag}
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:max-w-[330px]">
                          <label className="sr-only" htmlFor={`priority-${task.id}`}>
                            Priority for {task.title}
                          </label>
                          <select
                            id={`priority-${task.id}`}
                            value={task.priority}
                            disabled={isDone}
                            onChange={(event) => {
                              const priority = event.target.value as TaskPriority;
                              updateTask(task.id, { priority });
                              pushToast({
                                title: 'Priority updated',
                                description: task.title,
                                tone: 'info',
                              });
                            }}
                            className="h-7 min-w-0 cursor-pointer rounded-md border border-white/[0.09] bg-[#0A0A0A]/80 px-2 text-[10px] text-[#D8CCB9] outline-none transition-colors hover:border-[#747982]/55 focus:border-[#E8DFC8] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {PRIORITIES.map((priority) => (
                              <option key={priority} value={priority}>
                                {priority[0].toUpperCase() + priority.slice(1)} priority
                              </option>
                            ))}
                          </select>

                          <label className="sr-only" htmlFor={`due-${task.id}`}>
                            Due date for {task.title}
                          </label>
                          <select
                            id={`due-${task.id}`}
                            value={task.dueDate}
                            disabled={isDone}
                            onChange={(event) => {
                              updateTask(task.id, { dueDate: event.target.value });
                              pushToast({
                                title: 'Due date updated',
                                description: task.title,
                                tone: 'info',
                              });
                            }}
                            className="h-7 min-w-0 cursor-pointer rounded-md border border-white/[0.09] bg-[#0A0A0A]/80 px-2 font-mono text-[10px] text-[#D8CCB9] outline-none transition-colors hover:border-[#747982]/55 focus:border-[#E8DFC8] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {dueDates.map((dueDate) => (
                              <option key={dueDate} value={dueDate}>
                                {dueDate}
                              </option>
                            ))}
                          </select>
                        </div>

                        {isDone && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-[#78B89A]">
                            <Circle className="h-2.5 w-2.5 fill-current" />
                            Complete
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <TaskModal
        key={quickAddTaskOpen ? 'dashboard-task-open' : 'dashboard-task-closed'}
        open={quickAddTaskOpen}
        onClose={() => setQuickAddTaskOpen(false)}
        editingTask={null}
        onSave={handleSaveTask}
      />
    </>
  );
}
