import { useState } from 'react';
import { Bot, CheckSquare, FileUp, PenLine } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Button } from '@/components/ui';

function getInitialHeaderMeta() {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  return { greeting, dateLabel };
}

/**
 * Personalized dashboard header with workspace status and quick-action bar.
 */
export function WelcomeHeader() {
  const { tasks, setActiveRoute } = useWorkspace();
  const [{ greeting, dateLabel }] = useState(getInitialHeaderMeta);
  const pendingCount = tasks.filter((t) => t.status !== 'done').length;
  const urgentCount = tasks.filter(
    (t) => t.status !== 'done' && t.priority === 'urgent',
  ).length;

  return (
    <section
      aria-label="Workspace overview"
      className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/[0.08]"
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-3">
          <span className="h-px w-5 bg-[#7C5CFF]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EA3AE]">
            Workspace Overview
          </span>
          <span className="font-mono text-[10px] text-[#5C626E] uppercase tracking-wider">
            // {dateLabel}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#F6F5F1] font-display tracking-[-0.025em]">
          {greeting}, Alex.
        </h2>
        <p className="text-sm text-[#9CA3B8] max-w-xl">
          You have{' '}
          <span className="text-[#F4F5F8] font-medium tabular-nums">
            {pendingCount} active {pendingCount === 1 ? 'task' : 'tasks'}
          </span>
          {urgentCount > 0 && (
            <>
              {' '}
              including{' '}
              <span className="text-[#FCA5A5] font-medium tabular-nums">
                {urgentCount} urgent
              </span>
            </>
          )}{' '}
          in your studio queue.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          leftIcon={<PenLine className="h-3.5 w-3.5" />}
          onClick={() => setActiveRoute('writer')}
        >
          New Draft
        </Button>
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<FileUp className="h-3.5 w-3.5" />}
          onClick={() => setActiveRoute('documents')}
        >
          Analyze Doc
        </Button>
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<CheckSquare className="h-3.5 w-3.5" />}
          onClick={() => setActiveRoute('tasks')}
        >
          Add Task
        </Button>
        <Button
          size="sm"
          variant="ghost"
          leftIcon={<Bot className="h-3.5 w-3.5 text-[#22D3EE]" />}
          onClick={() => setActiveRoute('assistant')}
        >
          Ask AI
        </Button>
      </div>
    </section>
  );
}
