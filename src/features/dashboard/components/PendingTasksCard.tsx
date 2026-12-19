import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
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

const priorityBadge: Record<TaskPriority, BadgeVariant> = {
  urgent: 'danger',
  high: 'warning',
  medium: 'violet',
  low: 'default',
};

/**
 * Interactive pending tasks card allowing quick completion directly from the Dashboard.
 */
export function PendingTasksCard() {
  const { tasks, toggleTaskDone, setActiveRoute } = useWorkspace();
  const { pushToast } = useToast();

  const pendingTasks = tasks.filter((t) => t.status !== 'done').slice(0, 4);

  return (
    <Card padding="lg" className="flex flex-col">
      <CardHeader className="mb-3">
        <div>
          <CardTitle>Pending Priority Tasks</CardTitle>
          <CardDescription>Click a task to mark it complete in your workspace.</CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          onClick={() => setActiveRoute('tasks')}
        >
          View all
        </Button>
      </CardHeader>

      {pendingTasks.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="h-5 w-5 text-[#10B981]" />}
          title="All caught up"
          description="Every task in your current queue is marked complete."
          action={
            <Button size="sm" variant="secondary" onClick={() => setActiveRoute('tasks')}>
              Open Task Manager
            </Button>
          }
        />
      ) : (
        <ul className="divide-y divide-white/[0.06]">
          {pendingTasks.map((task) => (
            <li key={task.id} className="py-3 first:pt-1 last:pb-1">
              <button
                type="button"
                onClick={() => {
                  toggleTaskDone(task.id);
                  pushToast({
                    title: 'Task marked complete',
                    description: task.title,
                    tone: 'success',
                  });
                }}
                className="w-full flex items-start gap-3 text-left group cursor-pointer"
              >
                <Circle
                  className="h-4 w-4 text-[#5E6478] group-hover:text-[#7C5CFF] mt-0.5 shrink-0 transition-colors"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#F4F5F8] group-hover:text-white font-medium truncate">
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <Badge variant={priorityBadge[task.priority]}>{task.priority}</Badge>
                    <span className="font-mono text-[11px] text-[#5E6478]">{task.dueDate}</span>
                    <span className="text-[11px] text-[#9CA3B8]">• {task.tag}</span>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
