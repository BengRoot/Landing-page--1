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
 * Compact operational Command Header keeping live KPIs and task workflows above the fold.
 */
export function WelcomeHeader() {
  const { counts, setActiveRoute, setQuickAddTaskOpen } = useWorkspace();
  const [{ dateLabel, timeLabel }] = useState(getInitialHeaderMeta);

  return (
    <section
      aria-label="Workspace overview"
      className="grid gap-6 pb-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center xl:gap-8"
    >
      <div className="relative z-10 min-w-0 space-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="h-[2px] w-5 bg-[#7C5CFF]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3AE]">
            Control Center
          </span>
          <span className="rounded border border-white/[0.085] bg-[#0F1116] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#9EA3AE]">
            {dateLabel} · {timeLabel}
          </span>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F6F5F1] sm:text-3xl">
            Precision command for intelligent work.
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-[#9EA3AE]">
            Orchestrate active deliverables, AI drafting, and document intelligence from one cockpit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            size="md"
            leftIcon={<PenLine className="h-3.5 w-3.5" />}
            onClick={() => setActiveRoute('writer')}
          >
            Launch AI Writer
          </Button>
          <Button
            size="md"
            variant="secondary"
            leftIcon={<Bot className="h-3.5 w-3.5 text-[#38BDF8]" />}
            onClick={() => setActiveRoute('assistant')}
          >
            Intelligence Cockpit
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[0.085] pt-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <button
              type="button"
              onClick={() => setActiveRoute('documents')}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
            >
              <FileUp className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              Analyze doc
            </button>
            <button
              type="button"
              onClick={() => setQuickAddTaskOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
            >
              <CheckSquare className="h-3.5 w-3.5 text-[#7C5CFF]" aria-hidden="true" />
              Queue task
            </button>
            <button
              type="button"
              onClick={() => setActiveRoute('automation')}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
            >
              <Zap className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              Flows
            </button>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#78B89A]">
              <Activity className="h-3 w-3" aria-hidden="true" />
              Nominal
            </span>
            <span className="text-[#8E95A2]">
              {counts.openTasks} Active ·{' '}
              <span className={counts.urgentTasks > 0 ? 'text-[#D77C78]' : 'text-[#8E95A2]'}>
                {counts.urgentTasks} Urgent
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="relative min-w-0">
        <SignalStage />
      </div>
    </section>
  );
}
