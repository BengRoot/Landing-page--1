import { useState } from 'react';
import { Activity, Bot, CheckSquare, FileUp, PenLine, Zap } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Button } from '@/components/ui';
import { SignalStage } from './SignalStage';

function getInitialHeaderMeta() {
  const now = new Date();
  const locale = navigator.language || 'en';
  const dateLabel = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);
  const timeLabel = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);

  return { dateLabel, timeLabel };
}

/**
 * CARBON VELOCITY Performance Control Center header with telemetry status & quick-launch controls.
 */
export function WelcomeHeader() {
  const { tasks, setActiveRoute, setQuickAddTaskOpen } = useWorkspace();
  const [{ dateLabel, timeLabel }] = useState(getInitialHeaderMeta);
  const pendingCount = tasks.filter((task) => task.status !== 'done').length;
  const urgentCount = tasks.filter(
    (task) => task.status !== 'done' && task.priority === 'urgent',
  ).length;

  return (
    <section
      aria-label="Workspace overview"
      className="grid gap-6 pb-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center xl:gap-10"
    >
      <div className="relative z-10 py-1 sm:py-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="h-0.5 w-7 bg-[#E8DFC8]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8DFC8]">
            Performance Control Center
          </span>
          <span className="rounded-md border border-[#747982]/30 bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#D8CCB9]">
            {dateLabel} · {timeLabel}
          </span>
        </div>

        <h2 className="font-display mt-4 max-w-[14ch] text-[clamp(2.2rem,4.4vw,3.65rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F5F5F2]">
          Precision command
          <br />
          for intelligent work.
        </h2>
        <p className="mt-3.5 max-w-lg text-sm leading-6 text-[#D8CCB9] sm:text-[15px]">
          Monitor active workloads, orchestrate AI operations, and execute high-priority
          deliverables from one high-contrast cockpit.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Button
            size="lg"
            leftIcon={<PenLine className="h-4 w-4" />}
            onClick={() => setActiveRoute('writer')}
          >
            Launch AI Writer
          </Button>
          <Button
            size="lg"
            variant="secondary"
            leftIcon={<Bot className="h-4 w-4 text-[#86B9D5]" />}
            onClick={() => setActiveRoute('assistant')}
          >
            Intelligence Cockpit
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => setActiveRoute('documents')}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#A5A7AC] transition-colors hover:text-[#F5F5F2]"
          >
            <FileUp className="h-3.5 w-3.5 text-[#86B9D5]" aria-hidden="true" />
            Analyze document
          </button>
          <span className="h-3 w-px bg-[#747982]/30" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setQuickAddTaskOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#A5A7AC] transition-colors hover:text-[#F5F5F2]"
          >
            <CheckSquare className="h-3.5 w-3.5 text-[#E8DFC8]" aria-hidden="true" />
            Queue task
          </button>
          <span className="h-3 w-px bg-[#747982]/30" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setActiveRoute('automation')}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#A5A7AC] transition-colors hover:text-[#F5F5F2]"
          >
            <Zap className="h-3.5 w-3.5 text-[#78B89A]" aria-hidden="true" />
            Automation flows
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#747982]/22 pt-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#78B89A]">
            <Activity className="h-3 w-3" aria-hidden="true" />
            Systems nominal
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A7AC]">
            {pendingCount} active · <span className="text-[#E8DFC8]">{urgentCount} urgent</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#747982]">
            GT3-SPEC · Local
          </span>
        </div>
      </div>

      <div className="relative min-w-0">
        <SignalStage />
      </div>
    </section>
  );
}
