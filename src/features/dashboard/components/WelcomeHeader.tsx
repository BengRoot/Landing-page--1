import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Bot, CheckSquare, FileUp, PenLine, Zap } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Button } from '@/components/ui';
import FoldText from '@/components/ui/FoldText';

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
 * Full-width operational Command Header with bold geometric typography and quick actions.
 */
export function WelcomeHeader() {
  const { counts, setActiveRoute, setQuickAddTaskOpen } = useWorkspace();
  const [{ dateLabel, timeLabel }] = useState(getInitialHeaderMeta);

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Workspace overview"
      className="relative z-10 w-full space-y-5 border-b border-white/[0.085] pb-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="h-[2px] w-6 bg-[#7C5CFF]" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#9EA3AE]">
            Control Center
          </span>
          <span className="rounded border border-white/[0.085] bg-[#0F1116] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#9EA3AE]">
            {dateLabel} · {timeLabel}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-[#10B981]">
            <Activity className="h-3 w-3" aria-hidden="true" />
            Nominal
          </span>
          <span className="text-[#9EA3AE]">
            {counts.openTasks} Active ·{' '}
            <span className={counts.urgentTasks > 0 ? 'text-[#FCA5A5]' : 'text-[#9EA3AE]'}>
              {counts.urgentTasks} Urgent
            </span>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F8F7F4] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
            <FoldText
              text="Precision Command For Intelligent Work."
              splitBy="char"
              hinge="top"
              foldStyle="paper"
              duration={0.65}
              stagger={0.025}
              ease="power3.out"
              creaseShading={0.55}
              trigger="mount"
              hoverRefold
              fontSize="clamp(1.85rem, 3.2vw, 2.75rem)"
              fontWeight={700}
              color="#F8F7F4"
            />
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#9EA3AE]">
            Orchestrate active deliverables, AI drafting, and document intelligence from one high-contrast cockpit.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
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
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
        <button
          type="button"
          onClick={() => setActiveRoute('documents')}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-medium text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
        >
          <FileUp className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          Analyze doc
        </button>
        <button
          type="button"
          onClick={() => setQuickAddTaskOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-medium text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
        >
          <CheckSquare className="h-3.5 w-3.5 text-[#7C5CFF]" aria-hidden="true" />
          Queue task
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('automation')}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-medium text-[#9EA3AE] transition-colors hover:text-[#F6F5F1]"
        >
          <Zap className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
          Flows
        </button>
      </div>
    </motion.section>
  );
}
