import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  Columns3,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { TaskPriority, TaskStatus, WorkspaceTask } from '@/app/workspaceTypes';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  useToast,
  type BadgeVariant,
} from '@/components/ui';
import { cn } from '@/lib/cn';
import { TaskModal } from './components/TaskModal';

const PRIORITY_BADGE: Record<TaskPriority, BadgeVariant> = {
  urgent: 'danger',
  high: 'warning',
  medium: 'violet',
  low: 'default',
};

const STATUS_COLUMNS: { id: TaskStatus; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'in_review', label: 'In Review' },
  { id: 'done', label: 'Done' },
];

/**
 * Smart Task Manager with List/Board views, search, filters, and completion tracking.
 */
export function TasksView() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskDone } = useWorkspace();
  const { pushToast } = useToast();

  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | TaskPriority>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<WorkspaceTask | null>(null);

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (statusFilter !== 'all' && task.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (
        q &&
        !task.title.toLowerCase().includes(q) &&
        !task.tag.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const completedCount = tasks.filter((t) => t.status === 'done').length;
  const completionPct =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task: WorkspaceTask) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = (data: Omit<WorkspaceTask, 'id' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
      pushToast({ title: 'Task updated', description: data.title, tone: 'success' });
    } else {
      addTask(data);
      pushToast({ title: 'Task created', description: data.title, tone: 'success' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Header + Completion Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1E2433]">
        <div>
          <h2 className="text-xl font-semibold text-[#F8FAFC] font-display">
            Smart Task Manager
          </h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Track studio deliverables by priority, due date, and workflow status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 bg-[#10131C] border border-[#1E2433] rounded-lg px-3 py-1.5">
            <span className="text-xs text-[#94A3B8] tabular-nums">
              {completedCount}/{tasks.length} done ({completionPct}%)
            </span>
            <div className="w-20 h-1.5 rounded-full bg-[#1E2433] overflow-hidden">
              <div
                className="h-full bg-[#6366F1] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          <Button
            size="sm"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={openCreate}
          >
            New Task
          </Button>
        </div>
      </div>

      {/* Filter & View Bar */}
      <Card padding="sm" className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks or tags..."
              aria-label="Search tasks"
              className="w-full bg-[#090A0F] border border-[#1E2433] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#6366F1]"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | TaskStatus)}
            className="bg-[#090A0F] border border-[#1E2433] rounded-lg px-2.5 py-1.5 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#6366F1]"
          >
            <option value="all">All Statuses</option>
            {STATUS_COLUMNS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(e.target.value as 'all' | TaskPriority)
            }
            className="bg-[#090A0F] border border-[#1E2433] rounded-lg px-2.5 py-1.5 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#6366F1]"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-[#090A0F] border border-[#1E2433] rounded-lg p-1 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              viewMode === 'list'
                ? 'bg-white text-[#090A0F]'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]',
            )}
          >
            <List className="h-3.5 w-3.5" />
            List
          </button>
          <button
            type="button"
            onClick={() => setViewMode('board')}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              viewMode === 'board'
                ? 'bg-white text-[#090A0F]'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]',
            )}
          >
            <Columns3 className="h-3.5 w-3.5" />
            Board
          </button>
        </div>
      </Card>

      {/* Content */}
      {filteredTasks.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="h-5 w-5" />}
          title="No matching tasks"
          description="Adjust your search or filters, or create a new task to populate your queue."
          action={
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('all');
                  setPriorityFilter('all');
                }}
              >
                Reset Filters
              </Button>
              <Button size="sm" onClick={openCreate}>
                New Task
              </Button>
            </div>
          }
        />
      ) : viewMode === 'list' ? (
        <Card padding="none" className="overflow-hidden">
          <div className="divide-y divide-[#1E2433]">
            {filteredTasks.map((task) => {
              const isDone = task.status === 'done';
              return (
                <div
                  key={task.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 hover:bg-[#151926] transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        toggleTaskDone(task.id);
                        pushToast({
                          title: isDone ? 'Task reopened' : 'Task completed',
                          description: task.title,
                          tone: 'success',
                        });
                      }}
                      aria-label={isDone ? 'Reopen task' : 'Complete task'}
                      className="mt-0.5 text-[#64748B] hover:text-[#818CF8] cursor-pointer shrink-0"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <p
                        className={cn(
                          'text-sm font-medium truncate',
                          isDone ? 'line-through text-[#64748B]' : 'text-[#F8FAFC]',
                        )}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-xs text-[#94A3B8] truncate mt-0.5">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:shrink-0 pl-7 sm:pl-0">
                    <Badge variant={PRIORITY_BADGE[task.priority]}>{task.priority}</Badge>
                    <Badge variant="default">{task.tag}</Badge>
                    <span className="font-mono text-[11px] text-[#64748B] px-1">
                      {task.dueDate}
                    </span>

                    <select
                      aria-label={`Change status for ${task.title}`}
                      value={task.status}
                      onChange={(e) => {
                        updateTask(task.id, { status: e.target.value as TaskStatus });
                        pushToast({ title: 'Status updated', tone: 'info' });
                      }}
                      className="bg-[#151926] border border-[#1E2433] rounded-md px-2 py-1 text-[11px] text-[#94A3B8] focus:outline-none focus:border-[#6366F1]"
                    >
                      {STATUS_COLUMNS.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#10131C]">
                          {s.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => openEdit(task)}
                      aria-label={`Edit ${task.title}`}
                      className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#151926] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteTask(task.id);
                        pushToast({ title: 'Task deleted', tone: 'info' });
                      }}
                      aria-label={`Delete ${task.title}`}
                      className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#FDA4AF] hover:bg-[#F43F5E]/10 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {STATUS_COLUMNS.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);
            return (
              <Card key={col.id} padding="sm" className="bg-[#10131C] space-y-2.5">
                <div className="flex items-center justify-between px-1 py-1">
                  <span className="text-xs font-semibold text-[#F8FAFC]">{col.label}</span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {colTasks.length}
                  </span>
                </div>

                {colTasks.length === 0 ? (
                  <p className="text-[11px] text-[#64748B] text-center py-6 border border-dashed border-[#1E2433] rounded-lg">
                    No tasks
                  </p>
                ) : (
                  <div className="space-y-2">
                    {colTasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-3 rounded-lg bg-[#151926] border border-[#1E2433] space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={cn(
                              'text-xs font-medium leading-snug',
                              task.status === 'done'
                                ? 'line-through text-[#64748B]'
                                : 'text-[#F8FAFC]',
                            )}
                          >
                            {task.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => openEdit(task)}
                            aria-label={`Edit ${task.title}`}
                            className="text-[#64748B] hover:text-[#F8FAFC] cursor-pointer shrink-0"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <Badge variant={PRIORITY_BADGE[task.priority]}>
                            {task.priority}
                          </Badge>
                          <span className="font-mono text-[10px] text-[#64748B]">
                            {task.dueDate}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <TaskModal
          key={editingTask?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          editingTask={editingTask}
          onSave={handleSaveTask}
        />
      )}
    </motion.div>
  );
}
