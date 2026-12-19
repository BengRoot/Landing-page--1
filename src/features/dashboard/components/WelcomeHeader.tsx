import { useState } from 'react';
import { Activity, Bot, CheckSquare, FileUp, PenLine } from 'lucide-react';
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
 * Editorial dashboard hero with primary workspace actions and an interactive signal preview.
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
      className="grid gap-8 pb-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center xl:gap-10"
    >
      <div className="relative z-10 py-1 sm:py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="h-px w-7 bg-gradient-to-r from-[#E6CFA8] to-[#D97706]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D8C39D]">
            Nexa OS / Workspace
          </span>
          <span className="rounded-full border border-[#E6CFA8]/15 bg-[#E6CFA8]/[0.05] px-2 py-0.5 font-mono text-[9px] tabular-nums text-[#C8B99F]">
            {dateLabel} · {timeLabel}
          </span>
        </div>

        <h2 className="font-editorial mt-5 max-w-[11ch] text-[clamp(2.7rem,5vw,4.35rem)] leading-[0.96] tracking-[-0.045em] text-[#F4ECE0]">
          From signal
          <br />
          to structure.
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-6 text-[#C8BDAA] sm:text-[15px] sm:leading-7">
          Bring documents, priorities, and AI into one considered workspace for clear decisions
          and steady progress.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Button
            size="md"
            leftIcon={<PenLine className="h-4 w-4" />}
            onClick={() => setActiveRoute('writer')}
            className="h-11 rounded-xl border-[#E6CFA8] bg-[#E6CFA8] px-4 text-[#161210] shadow-[0_8px_24px_rgba(230,207,168,0.12)] hover:border-[#F0DDB9] hover:bg-[#F0DDB9]"
          >
            Create a draft
          </Button>
          <Button
            size="md"
            variant="secondary"
            leftIcon={<Bot className="h-4 w-4 text-[#E6CFA8]" />}
            onClick={() => setActiveRoute('assistant')}
            className="h-11 rounded-xl border-white/[0.14] bg-white/[0.045] px-4 text-[#F4ECE0] backdrop-blur-xl hover:border-[#E6CFA8]/30 hover:bg-[#E6CFA8]/[0.07]"
          >
            Ask Nexa
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => setActiveRoute('documents')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-[#B9AC98] transition-colors hover:text-[#F4ECE0]"
          >
            <FileUp className="h-3.5 w-3.5 text-[#D6B678]" aria-hidden="true" />
            Analyze a document
          </button>
          <span className="h-3 w-px bg-white/[0.12]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setQuickAddTaskOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-[#B9AC98] transition-colors hover:text-[#F4ECE0]"
          >
            <CheckSquare className="h-3.5 w-3.5 text-[#D6B678]" aria-hidden="true" />
            Add a task
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E6CFA8]/[0.12] pt-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#B9AC98]">
            <Activity className="h-3 w-3 text-[#D6B678]" aria-hidden="true" />
            Workspace ready
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#8F8576]">
            {pendingCount} active · {urgentCount} urgent
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#8F8576]">
            Local demo
          </span>
        </div>
      </div>

      <div className="relative min-w-0">
        <SignalStage />
      </div>
    </section>
  );
}
