import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Circle,
  Columns3,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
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
import GradientText from '@/components/ui/GradientText';
import { cn } from '@/lib/cn';
import { TaskModal } from './components/TaskModal';

const PRIORITY_BADGE: Record<TaskPriority, BadgeVariant> = {
  urgent: 'danger',
  high: 'warning',
  medium: 'violet',
  low: 'default',
};

const STATUS_COLUMNS: { id: TaskStatus; label: string; accent: string }[] = [
  { id: 'backlog', label: 'Backlog', accent: '#5C626E' },
  { id: 'in_progress', label: 'In Progress', accent: '#38BDF8' },
  { id: 'in_review', label: 'In Review', accent: '#F59E0B' },
  { id: 'done', label: 'Done', accent: '#10B981' },
];

/**
 * Power-user Smart Task Manager with aligned horizontal grid, List/Board toggle,
 * C-key quick-create shortcut, slide-over detail drawer, and Undo toast.
 */
export function TasksView() {
  const {
    tasks,
    counts,
    addTask,
    restoreTask,
    updateTask,
    deleteTask,
    toggleTaskDone,
  } = useWorkspace();
  const { pushToast } = useToast();

  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | TaskPriority>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<WorkspaceTask | null>(null);
  const [detailTaskId, setDetailTaskId] = useState<string | null>(null);

  const detailTask = useMemo(
    () => tasks.find((t) => t.id === detailTaskId) ?? null,
    [tasks, detailTaskId],
  );

  // 'C' keyboard shortcut to quick-create a task when not typing in a field
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (event.key.toLowerCase() === 'c' && !modalOpen) {
        event.preventDefault();
        setEditingTask(null);
        setModalOpen(true);
      } else if (event.key === 'Escape' && detailTaskId) {
        setDetailTaskId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, detailTaskId]);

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

  const handleToggleDone = (task: WorkspaceTask) => {
    const wasDone = task.status === 'done';
    toggleTaskDone(task.id);
    pushToast({
      title: wasDone ? 'Task reopened' : 'Task completed',
      description: task.title,
      tone: 'success',
      action: {
        label: 'Undo',
        onClick: () => toggleTaskDone(task.id),
      },
    });
  };

  const handleDeleteTask = (task: WorkspaceTask) => {
    deleteTask(task.id);
    if (detailTaskId === task.id) setDetailTaskId(null);
    pushToast({
      title: 'Task deleted',
      description: task.title,
      tone: 'info',
      action: {
        label: 'Undo',
        onClick: () => restoreTask(task),
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Header + Execution Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#E8DFC8]" />
            <h2 className="text-2xl font-bold text-[#F5F5F2] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F5F5F2']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Smart Tasks
              </GradientText>
            </h2>
          </div>
          <p className="text-xs text-[#8E95A2] mt-1">
            Aligned execution queue. Press{' '}
            <kbd className="rounded border border-white/[0.1] bg-[#12151a] px-1.5 py-0.5 font-mono text-[10px] text-[#F5F5F2]">
              C
            </kbd>{' '}
            to quick-create or click any row to inspect details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 bg-[#12151a] border border-white/[0.06] rounded-lg px-3 py-1.5">
            <span className="font-mono text-xs text-[#D8CCB9] tabular-nums">
              {counts.completedTasks}/{counts.totalTasks} ({counts.completionRate}%)
            </span>
            <div className="w-20 h-1.5 rounded-full bg-[#08090a] overflow-hidden">
              <div
                className="h-full bg-[#78B89A] transition-all duration-300"
                style={{ width: `${counts.completionRate}%` }}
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
            <Search className="h-3.5 w-3.5 text-[#646B78] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks or tags..."
              aria-label="Search tasks"
              className="w-full bg-[#08090a] border border-white/[0.06] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F5F5F2] placeholder:text-[#646B78] focus:outline-none focus:border-[#E8DFC8]"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | TaskStatus)}
            className="bg-[#08090a] border border-white/[0.06] rounded-lg px-2.5 py-1.5 text-xs text-[#F5F5F2] focus:outline-none focus:border-[#E8DFC8]"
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
            className="bg-[#08090a] border border-white/[0.06] rounded-lg px-2.5 py-1.5 text-xs text-[#F5F5F2] focus:outline-none focus:border-[#E8DFC8]"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-[#08090a] border border-white/[0.06] rounded-lg p-1 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              viewMode === 'list'
                ? 'bg-[#F5F5F2] text-[#08090a]'
                : 'text-[#8E95A2] hover:text-[#F5F5F2]',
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
                ? 'bg-[#F5F5F2] text-[#08090a]'
                : 'text-[#8E95A2] hover:text-[#F5F5F2]',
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
          {/* Desktop Column Headers */}
          <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_88px_104px_112px_124px_68px] items-center gap-3 border-b border-white/[0.06] bg-[#0d0f12] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#646B78]">
            <span>Deliverable</span>
            <span>Priority</span>
            <span>Stream</span>
            <span>Due</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {filteredTasks.map((task) => {
              const isDone = task.status === 'done';
              return (
                <div
                  key={task.id}
                  onClick={() => setDetailTaskId(task.id)}
                  className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_88px_104px_112px_124px_68px] items-center gap-3 px-4 py-3 hover:bg-[#181c23] transition-colors cursor-pointer"
                >
                  {/* Title + Checkbox */}
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleDone(task);
                      }}
                      aria-label={isDone ? 'Reopen task' : 'Complete task'}
                      className="text-[#646B78] hover:text-[#78B89A] cursor-pointer shrink-0"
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
                          isDone ? 'line-through text-[#646B78]' : 'text-[#F5F5F2]',
                        )}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-xs text-[#8E95A2] truncate mt-0.5">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Priority */}
                  <div className="pl-7 md:pl-0">
                    <Badge variant={PRIORITY_BADGE[task.priority]}>{task.priority}</Badge>
                  </div>

                  {/* Tag / Stream */}
                  <div className="hidden md:block">
                    <Badge variant="default">{task.tag}</Badge>
                  </div>

                  {/* Due Date */}
                  <div className="hidden md:block font-mono text-[11px] tabular-nums text-[#8E95A2] truncate">
                    {task.dueDate}
                  </div>

                  {/* Status Select */}
                  <div onClick={(e) => e.stopPropagation()} className="pl-7 md:pl-0">
                    <select
                      aria-label={`Change status for ${task.title}`}
                      value={task.status}
                      onChange={(e) => {
                        updateTask(task.id, { status: e.target.value as TaskStatus });
                        pushToast({ title: 'Status updated', tone: 'info' });
                      }}
                      className="w-full bg-[#0d0f12] border border-white/[0.08] rounded-md px-2 py-1 text-[11px] text-[#D8CCB9] focus:outline-none focus:border-[#E8DFC8]"
                    >
                      {STATUS_COLUMNS.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#12151a]">
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Actions */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-end gap-1"
                  >
                    <button
                      type="button"
                      onClick={() => openEdit(task)}
                      aria-label={`Edit ${task.title}`}
                      className="p-1.5 rounded-md text-[#8E95A2] hover:text-[#F5F5F2] hover:bg-white/[0.06] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTask(task)}
                      aria-label={`Delete ${task.title}`}
                      className="p-1.5 rounded-md text-[#8E95A2] hover:text-[#D77C78] hover:bg-[#D77C78]/12 cursor-pointer"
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
              <Card key={col.id} padding="sm" className="space-y-2.5">
                <div className="flex items-center justify-between px-1 py-1 border-b border-white/[0.06] pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: col.accent }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#F5F5F2]">
                      {col.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#8E95A2]">
                    {colTasks.length}
                  </span>
                </div>

                {colTasks.length === 0 ? (
                  <p className="text-[11px] text-[#646B78] text-center py-6 border border-dashed border-white/[0.06] rounded-lg">
                    Empty lane
                  </p>
                ) : (
                  <div className="space-y-2">
                    {colTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => setDetailTaskId(task.id)}
                        className="p-3 rounded-lg bg-[#0d0f12] border border-white/[0.06] hover:border-white/[0.12] hover:bg-[#181c23] transition-colors space-y-2.5 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={cn(
                              'text-xs font-medium leading-snug',
                              task.status === 'done'
                                ? 'line-through text-[#646B78]'
                                : 'text-[#F5F5F2]',
                            )}
                          >
                            {task.title}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openEdit(task);
                            }}
                            aria-label={`Edit ${task.title}`}
                            className="text-[#8E95A2] hover:text-[#F5F5F2] cursor-pointer shrink-0"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <Badge variant={PRIORITY_BADGE[task.priority]}>
                            {task.priority}
                          </Badge>
                          <span className="font-mono text-[10px] tabular-nums text-[#8E95A2]">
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

      {/* Slide-over Task Detail Drawer */}
      {createPortal(
        <AnimatePresence>
          {detailTask && (
            <div className="fixed inset-0 z-[55]" role="dialog" aria-modal="true" aria-label="Task details">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDetailTaskId(null)}
                className="fixed inset-0 bg-[#08090a]/75 backdrop-blur-[2px]"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 36 }}
                className="fixed inset-y-0 right-0 z-10 flex w-full max-w-md flex-col border-l border-white/[0.08] bg-[#12151a] shadow-2xl"
              >
                <header className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-6 py-5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant={PRIORITY_BADGE[detailTask.priority]}>
                        {detailTask.priority}
                      </Badge>
                      <Badge variant="default">{detailTask.tag}</Badge>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-[#F5F5F2]">
                      {detailTask.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailTaskId(null)}
                    aria-label="Close detail drawer"
                    className="rounded-lg border border-white/[0.08] p-2 text-[#8E95A2] hover:bg-[#181c23] hover:text-[#F5F5F2] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </header>

                <div className="flex-1 space-y-5 overflow-y-auto p-6">
                  <div className="rounded-xl border border-white/[0.06] bg-[#0d0f12] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#646B78]">
                      Description
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#D8CCB9]">
                      {detailTask.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/[0.06] bg-[#0d0f12] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#646B78]">
                        Due Date
                      </p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#F5F5F2]">
                        {detailTask.dueDate}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-[#0d0f12] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#646B78]">
                        Status
                      </p>
                      <select
                        value={detailTask.status}
                        onChange={(e) => {
                          updateTask(detailTask.id, { status: e.target.value as TaskStatus });
                          pushToast({ title: 'Status updated', tone: 'info' });
                        }}
                        className="mt-1 w-full bg-[#12151a] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#F5F5F2] focus:outline-none focus:border-[#E8DFC8]"
                      >
                        {STATUS_COLUMNS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 border-t border-white/[0.06] px-6 py-4">
                  <Button
                    size="sm"
                    variant="danger"
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => handleDeleteTask(detailTask)}
                  >
                    Delete
                  </Button>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      leftIcon={<Pencil className="h-3.5 w-3.5" />}
                      onClick={() => {
                        setDetailTaskId(null);
                        openEdit(detailTask);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleToggleDone(detailTask)}
                    >
                      {detailTask.status === 'done' ? 'Reopen' : 'Mark Done'}
                    </Button>
                  </div>
                </footer>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body,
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
