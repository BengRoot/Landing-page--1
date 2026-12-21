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
      <Card padding="lg" className="flex flex-col min-h-[340px]">
        <CardHeader className="mb-4">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle>Execution Queue</CardTitle>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-[#747982]/30 bg-[#0E0E0E] px-1.5 font-mono text-[10px] text-[#F5F5F2]">
                {counts.open}
              </span>
            </div>
            <CardDescription>
              Prioritize, adjust deadlines, or complete deliverables inline.
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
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

        <div className="mb-3 flex flex-wrap items-center gap-1.5" aria-label="Task filters">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                filter === item.id
                  ? 'border-[#E8DFC8] bg-[#E8DFC8] text-[#0A0A0A]'
                  : 'border-[#747982]/25 bg-[#0E0E0E] text-[#A5A7AC] hover:border-[#747982]/45 hover:text-[#F5F5F2]'
              }`}
            >
              {item.label}
              <span className="ml-1.5 font-mono opacity-80">{counts[item.id]}</span>
            </button>
          ))}
        </div>

        <div className="-mt-1 mb-3 flex flex-wrap items-center gap-1.5" aria-label="Filter tasks by tag">
          <span className="mr-0.5 font-mono text-[9px] uppercase tracking-wider text-[#747982]">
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
                  ? 'border-[#86B9D5]/60 bg-[#86B9D5]/15 text-[#86B9D5]'
                  : 'border-[#747982]/20 text-[#A5A7AC] hover:border-[#747982]/40 hover:text-[#F5F5F2]'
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
          <ul className="space-y-2.5">
            {visibleTasks.map((task) => {
              const isDone = task.status === 'done';
              const dueDates = [...new Set([task.dueDate, ...DUE_DATE_OPTIONS])];
              return (
                <li key={task.id}>
                  <div
                    className={`group relative overflow-hidden rounded-xl border border-white/5 bg-[#0E0E0E]/70 px-4 py-3 pl-5 transition-all hover:border-[#E8DFC8]/30 hover:bg-[#0E0E0E] ${
                      task.priority === 'urgent'
                        ? 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-rose-400/80'
                        : task.priority === 'high'
                          ? 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-[#E8DFC8]'
                          : 'before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-white/25'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-3">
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
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#E8DFC8]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p
                            className={`min-w-0 text-xs font-medium leading-5 ${
                              isDone
                                ? 'text-[#747982] line-through'
                                : 'text-[#F5F5F2]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#A5A7AC] sm:inline">
                            {task.tag}
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-2 gap-2 sm:max-w-[330px]">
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
                            className="h-7 min-w-0 cursor-pointer rounded border border-[#747982]/30 bg-[#0A0A0A] px-2 text-[10px] text-[#D8CCB9] outline-none transition-colors hover:border-[#747982]/55 focus:border-[#E8DFC8] disabled:cursor-not-allowed disabled:opacity-50"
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
                            className="h-7 min-w-0 cursor-pointer rounded border border-[#747982]/30 bg-[#0A0A0A] px-2 font-mono text-[10px] text-[#D8CCB9] outline-none transition-colors hover:border-[#747982]/55 focus:border-[#E8DFC8] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {dueDates.map((dueDate) => (
                              <option key={dueDate} value={dueDate}>
                                {dueDate}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="mt-2 flex items-center gap-2">
                          <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E8DFC8]/90">
                            {task.priority}
                          </span>
                          <span className="font-mono text-[10px] text-[#747982]">· {task.tag}</span>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#78B89A]">
                              <Circle className="h-2.5 w-2.5 fill-current" />
                              Complete
                            </span>
                          )}
                        </div>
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
