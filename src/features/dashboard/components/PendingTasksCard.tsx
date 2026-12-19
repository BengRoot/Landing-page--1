import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Plus } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { TaskPriority } from '@/app/workspaceTypes';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  useToast,
  type BadgeVariant,
} from '@/components/ui';
import { TaskModal } from '@/features/tasks/components/TaskModal';

const priorityBadge: Record<TaskPriority, BadgeVariant> = {
  urgent: 'danger',
  high: 'warning',
  medium: 'violet',
  low: 'default',
};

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
 * Dashboard task queue with inline controls and a shared create-task dialog.
 */
export function PendingTasksCard() {
  const {
    tasks,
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
      open: tasks.filter((task) => task.status !== 'done').length,
      urgent: tasks.filter(
        (task) => task.status !== 'done' && task.priority === 'urgent',
      ).length,
      high: tasks.filter(
        (task) => task.status !== 'done' && task.priority === 'high',
      ).length,
      completed: tasks.filter((task) => task.status === 'done').length,
    }),
    [tasks],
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
      title: 'Task added to your queue',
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
              <CardTitle>Pending Priority Tasks</CardTitle>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-[#E6CFA8]/[0.12] bg-[#29231D] px-1.5 font-mono text-[10px] text-[#B9AC98]">
                {counts.open}
              </span>
            </div>
            <CardDescription>
              Prioritize, edit, or complete work without leaving your overview.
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
              View all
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
              className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors ${
                filter === item.id
                  ? 'border-[#E6CFA8] bg-[#E6CFA8] text-[#161210]'
                  : 'border-[#E6CFA8]/[0.12] bg-[#211C17] text-[#B9AC98] hover:border-[#E6CFA8]/[0.24] hover:text-[#F4ECE0]'
              }`}
            >
              {item.label}
              <span className="ml-1.5 font-mono opacity-70">{counts[item.id]}</span>
            </button>
          ))}
        </div>
        <div className="-mt-1 mb-3 flex flex-wrap items-center gap-1.5" aria-label="Filter tasks by tag">
          <span className="mr-0.5 font-mono text-[9px] uppercase tracking-wider text-[#948777]">
            Stream
          </span>
          {['all', ...tagOptions].map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={tagFilter === tag}
              onClick={() => setTagFilter(tag)}
              className={`rounded-md border px-2 py-1 text-[9px] transition-colors ${
                tagFilter === tag
                  ? 'border-[#E6CFA8] bg-[#E6CFA8] text-[#161210]'
                  : 'border-[#E6CFA8]/[0.12] text-[#948777] hover:border-[#E6CFA8]/[0.24] hover:text-[#C8BDAA]'
              }`}
            >
              {tag === 'all' ? 'All tags' : tag}
            </button>
          ))}
        </div>

        {visibleTasks.length === 0 ? (
          <EmptyState
            icon={<CheckCircle2 className="h-5 w-5 text-[#10B981]" />}
            title={filter === 'completed' ? 'Nothing completed yet' : 'All caught up'}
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
                  <div className="group rounded-xl border border-[#E6CFA8]/[0.12] bg-[#211C17] p-3 transition-colors hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D]">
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
                          });
                        }}
                        aria-label={isDone ? `Reopen ${task.title}` : `Complete ${task.title}`}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#E6CFA8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA8]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p
                            className={`min-w-0 text-xs font-medium leading-5 ${
                              isDone
                                ? 'text-[#948777] line-through'
                                : 'text-[#F4ECE0] group-hover:text-white'
                            }`}
                          >
                            {task.title}
                          </p>
                          <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#948777] sm:inline">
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
                            className="h-7 min-w-0 cursor-pointer rounded-md border border-[#E6CFA8]/[0.12] bg-[#29231D] px-2 text-[10px] text-[#B9AC98] outline-none transition-colors hover:border-[#E6CFA8]/[0.24] focus:border-[#E6CFA8]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                            className="h-7 min-w-0 cursor-pointer rounded-md border border-[#E6CFA8]/[0.12] bg-[#29231D] px-2 font-mono text-[10px] text-[#B9AC98] outline-none transition-colors hover:border-[#E6CFA8]/[0.24] focus:border-[#E6CFA8]/60 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {dueDates.map((dueDate) => (
                              <option key={dueDate} value={dueDate}>
                                {dueDate}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="mt-2 flex items-center gap-2">
                          <Badge variant={priorityBadge[task.priority]}>
                            {task.priority}
                          </Badge>
                          <span className="text-[10px] text-[#948777]">· {task.tag}</span>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#10B981]">
                              <Circle className="h-2.5 w-2.5 fill-current" />
                              Complete · click to reopen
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
