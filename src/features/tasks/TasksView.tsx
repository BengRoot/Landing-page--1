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

const STATUS_COLUMNS: { id: TaskStatus; label: string; accent: string }[] = [
  { id: 'backlog', label: 'Backlog', accent: '#747982' },
  { id: 'in_progress', label: 'In Progress', accent: '#86B9D5' },
  { id: 'in_review', label: 'In Review', accent: '#E8DFC8' },
  { id: 'done', label: 'Done', accent: '#78B89A' },
];

/**
 * CARBON VELOCITY Execution System — Smart Task Manager with List/Board views, search,
 * filters, and completion tracking.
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
      {/* Header + Execution Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#747982]/22">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#E8DFC8]" />
            <h2 className="text-xl font-bold text-[#F5F5F2] font-display tracking-tight">
              Execution System
            </h2>
          </div>
          <p className="text-xs text-[#A5A7AC] mt-1">
            Track deliverables by priority, due date, and operational status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 bg-[#0A0A0A] border border-[#747982]/30 rounded-lg px-3 py-1.5">
            <span className="font-mono text-xs text-[#D8CCB9] tabular-nums">
              {completedCount}/{tasks.length} ({completionPct}%)
            </span>
            <div className="w-20 h-1.5 rounded-full bg-[#0E0E0E] overflow-hidden">
              <div
                className="h-full bg-[#78B89A] transition-all duration-300"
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
            <Search className="h-3.5 w-3.5 text-[#747982] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks or tags..."
              aria-label="Search tasks"
              className="w-full bg-[#0A0A0A] border border-[#747982]/25 rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F5F5F2] placeholder:text-[#747982] focus:outline-none focus:border-[#E8DFC8]"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | TaskStatus)}
            className="bg-[#0A0A0A] border border-[#747982]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#F5F5F2] focus:outline-none focus:border-[#E8DFC8]"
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
            className="bg-[#0A0A0A] border border-[#747982]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#F5F5F2] focus:outline-none focus:border-[#E8DFC8]"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-[#0A0A0A] border border-[#747982]/25 rounded-lg p-1 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              viewMode === 'list'
                ? 'bg-[#E8DFC8] text-[#F5F5F2]'
                : 'text-[#A5A7AC] hover:text-[#F5F5F2]',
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
                ? 'bg-[#E8DFC8] text-[#F5F5F2]'
                : 'text-[#A5A7AC] hover:text-[#F5F5F2]',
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
          icon={<CheckCircle2 className="h-5 w-5 text-[#78B89A]" />}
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
          <div className="divide-y divide-[#747982]/15">
            {filteredTasks.map((task) => {
              const isDone = task.status === 'done';
              return (
                <div
                  key={task.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 hover:bg-[#0E0E0E]/70 transition-colors"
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
                      className="mt-0.5 text-[#747982] hover:text-[#78B89A] cursor-pointer shrink-0"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-[#78B89A]" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <p
                        className={cn(
                          'text-sm font-medium truncate',
                          isDone ? 'line-through text-[#747982]' : 'text-[#F5F5F2]',
                        )}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-xs text-[#A5A7AC] truncate mt-0.5">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:shrink-0 pl-7 sm:pl-0">
                    <Badge variant={PRIORITY_BADGE[task.priority]}>{task.priority}</Badge>
                    <Badge variant="default">{task.tag}</Badge>
                    <span className="font-mono text-[11px] text-[#747982] px-1">
                      {task.dueDate}
                    </span>

                    <select
                      aria-label={`Change status for ${task.title}`}
                      value={task.status}
                      onChange={(e) => {
                        updateTask(task.id, { status: e.target.value as TaskStatus });
                        pushToast({ title: 'Status updated', tone: 'info' });
                      }}
                      className="bg-[#0E0E0E] border border-[#747982]/30 rounded-md px-2 py-1 text-[11px] text-[#D8CCB9] focus:outline-none focus:border-[#E8DFC8]"
                    >
                      {STATUS_COLUMNS.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#0A0A0A]">
                          {s.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => openEdit(task)}
                      aria-label={`Edit ${task.title}`}
                      className="p-1.5 rounded-md text-[#A5A7AC] hover:text-[#F5F5F2] hover:bg-[#191D26] cursor-pointer"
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
                      className="p-1.5 rounded-md text-[#A5A7AC] hover:text-[#D77C78] hover:bg-[#E8DFC8]/12 cursor-pointer"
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
              <Card key={col.id} padding="sm" className="bg-[#0A0A0A] space-y-2.5">
                <div className="flex items-center justify-between px-1 py-1 border-b border-[#747982]/20 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: col.accent }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#F5F5F2]">
                      {col.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#A5A7AC]">
                    {colTasks.length}
                  </span>
                </div>

                {colTasks.length === 0 ? (
                  <p className="text-[11px] text-[#747982] text-center py-6 border border-dashed border-[#747982]/25 rounded-lg">
                    Empty lane
                  </p>
                ) : (
                  <div className="space-y-2">
                    {colTasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-3 rounded-lg bg-[#0E0E0E] border border-[#747982]/25 hover:border-[#747982]/45 transition-colors space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={cn(
                              'text-xs font-medium leading-snug',
                              task.status === 'done'
                                ? 'line-through text-[#747982]'
                                : 'text-[#F5F5F2]',
                            )}
                          >
                            {task.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => openEdit(task)}
                            aria-label={`Edit ${task.title}`}
                            className="text-[#A5A7AC] hover:text-[#F5F5F2] cursor-pointer shrink-0"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <Badge variant={PRIORITY_BADGE[task.priority]}>
                            {task.priority}
                          </Badge>
                          <span className="font-mono text-[10px] text-[#A5A7AC]">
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
