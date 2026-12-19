import { useState, type FormEvent } from 'react';
import type { TaskPriority, TaskStatus, WorkspaceTask } from '@/app/workspaceTypes';
import { Button, Input, Modal, Textarea } from '@/components/ui';

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  editingTask: WorkspaceTask | null;
  onSave: (data: Omit<WorkspaceTask, 'id' | 'createdAt'>) => void;
}

const PRIORITIES: TaskPriority[] = ['urgent', 'high', 'medium', 'low'];
const STATUSES: { id: TaskStatus; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'in_review', label: 'In Review' },
  { id: 'done', label: 'Done' },
];

/**
 * Create / Edit task modal with client-side validation.
 */
export function TaskModal({ open, onClose, editingTask, onSave }: TaskModalProps) {
  const [title, setTitle] = useState(editingTask?.title ?? '');
  const [description, setDescription] = useState(editingTask?.description ?? '');
  const [priority, setPriority] = useState<TaskPriority>(
    editingTask?.priority ?? 'medium',
  );
  const [status, setStatus] = useState<TaskStatus>(editingTask?.status ?? 'backlog');
  const [dueDate, setDueDate] = useState(editingTask?.dueDate ?? 'This week');
  const [tag, setTag] = useState(editingTask?.tag ?? 'Operations');
  const [titleError, setTitleError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setTitleError('Task title must be at least 3 characters.');
      return;
    }

    onSave({
      title: trimmed,
      description: description.trim() || undefined,
      priority,
      status,
      dueDate: dueDate.trim() || 'No due date',
      tag: tag.trim() || 'General',
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingTask ? 'Edit Task' : 'Create New Task'}
      description="Organize studio deliverables with clear priority and ownership."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          placeholder="e.g., Finalize onboarding documentation"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (titleError) setTitleError('');
          }}
          error={titleError}
          autoFocus
        />

        <Textarea
          label="Description (optional)"
          placeholder="Context, links, or acceptance criteria..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="task-priority"
              className="block text-xs font-medium text-[#9CA3B8]"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full bg-[#0D0F16] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-[#F4F5F8] focus:outline-none focus:border-[#7C5CFF]"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p} className="bg-[#11131C]">
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="task-status" className="block text-xs font-medium text-[#9CA3B8]">
              Status
            </label>
            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className="w-full bg-[#0D0F16] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-[#F4F5F8] focus:outline-none focus:border-[#7C5CFF]"
            >
              {STATUSES.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#11131C]">
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Due Date"
            placeholder="e.g., Tomorrow, Dec 24"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <Input
            label="Tag / Stream"
            placeholder="e.g., Client Ops, Engineering"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{editingTask ? 'Save Changes' : 'Create Task'}</Button>
        </div>
      </form>
    </Modal>
  );
}
