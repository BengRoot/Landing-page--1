import { Fragment, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FileText,
  ListTodo,
  Sparkles,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';

type StageLens = 'overview' | 'telemetry' | 'diff';

const LENSES: { id: StageLens; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'diff', label: 'Live Diff' },
];

const SPARKLINE_COLORS = ['#E8DFC8', '#86B9D5', '#78B89A'] as const;

function MiniSparkline({ values, color }: { values: number[]; color: string }) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 52;
    const y = 16 - ((value - min) / range) * 12;
    return `${x},${y}`;
  });

  return (
    <svg viewBox="0 0 52 18" className="h-[18px] w-12 shrink-0" aria-hidden="true">
      <path
        d={`M ${points.join(' L ')}`}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Interactive Signal-to-Structure telemetry panel with synced workspace counts and zero right-edge clipping.
 */
export function SignalStage() {
  const { counts } = useWorkspace();
  const [lens, setLens] = useState<StageLens>('overview');

  const views = {
    overview: {
      nodes: [
        `${String(counts.docsAnalyzed).padStart(2, '0')} documents`,
        `${String(counts.openTasks).padStart(2, '0')} open tasks`,
        `${String(counts.draftsCount).padStart(2, '0')} drafts`,
      ],
      metrics: [
        { label: 'Documents', value: String(counts.docsAnalyzed).padStart(2, '0'), trend: [2, 4, 3, 5, 6, 5, counts.docsAnalyzed] },
        { label: 'Open Queue', value: String(counts.openTasks).padStart(2, '0'), trend: [6, 5, 7, 4, 5, 3, counts.openTasks] },
        { label: 'Completion', value: `${counts.completionRate}%`, trend: [1, 2, 2, 3, 3, 4, counts.completionRate || 1] },
      ],
      previewTitle: 'Executive brief ready',
      previewText: `${counts.highPriorityOpen} priority items synced across active modules.`,
    },
    telemetry: {
      nodes: [
        `${counts.activitiesCount} events`,
        '12ms latency',
        '98% confidence',
      ],
      metrics: [
        { label: 'Events', value: String(counts.activitiesCount).padStart(2, '0'), trend: [2, 3, 5, 4, 7, 8, counts.activitiesCount] },
        { label: 'Latency', value: '12ms', trend: [18, 16, 15, 14, 13, 12, 12] },
        { label: 'Confidence', value: '98%', trend: [88, 91, 93, 95, 96, 97, 98] },
      ],
      previewTitle: 'Workspace pulse nominal',
      previewText: `${counts.wordsGenerated.toLocaleString()} words generated in current session.`,
    },
    diff: {
      nodes: [
        `${String(counts.urgentTasks).padStart(2, '0')} urgent`,
        `${String(counts.completedTasks).padStart(2, '0')} shipped`,
        `${counts.completionRate}% rate`,
      ],
      metrics: [
        { label: 'Urgent', value: String(counts.urgentTasks).padStart(2, '0'), trend: [3, 2, 2, 1, 2, 1, counts.urgentTasks] },
        { label: 'Shipped', value: String(counts.completedTasks).padStart(2, '0'), trend: [1, 1, 2, 2, 3, 3, counts.completedTasks] },
        { label: 'Threads', value: String(counts.savedThreads).padStart(2, '0'), trend: [1, 2, 1, 2, 3, 3, counts.savedThreads] },
      ],
      previewTitle: 'Queue delta synchronized',
      previewText: `${counts.openTasks} active deliverables remaining in execution queue.`,
    },
  }[lens];

  const nodes = [
    { label: 'Documents', detail: views.nodes[0], Icon: FileText },
    { label: 'Task queue', detail: views.nodes[1], Icon: ListTodo },
    { label: 'AI synthesis', detail: views.nodes[2], Icon: Sparkles },
  ] as const;

  return (
    <section
      aria-label="Interactive Nexa signal-to-structure preview"
      className="signal-stage relative min-w-0 overflow-hidden rounded-xl border border-white/[0.06] bg-[#12151a] p-4 sm:p-5"
    >
      <div className="relative z-10 min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0d0f12] text-[#E8DFC8]">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E8DFC8]/80">
                Signal to structure
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[#E8DFC8]/50">Live telemetry routing</p>
            </div>
          </div>

          <div
            className="flex items-center gap-1 rounded-full border border-[#E8DFC8]/20 bg-[#0E0E0E] p-1"
            role="group"
            aria-label="Preview lens"
          >
            {LENSES.map((item) => {
              const active = lens === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLens(item.id)}
                  aria-pressed={active}
                  className={cn(
                    'relative cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors',
                    active ? 'text-[#0A0A0A] font-medium' : 'text-[#E8DFC8]/65 hover:text-[#E8DFC8]',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="signal-lens-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#E8DFC8]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={lens}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="mt-3.5 space-y-2.5 min-w-0"
          >
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
              {nodes.map(({ label, detail, Icon }, index) => (
                <Fragment key={label}>
                  <article className="min-w-0 rounded-xl border border-[#E8DFC8]/15 bg-[#0E0E0E] p-3 transition-colors hover:border-[#E8DFC8]/35">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Icon className="h-3 w-3 shrink-0 text-[#E8DFC8]" aria-hidden="true" />
                      <span className="truncate text-[10px] font-medium text-[#F5F5F2]">
                        {label}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate font-mono text-[10px] tabular-nums text-[#E8DFC8]/65">
                      {detail}
                    </p>
                  </article>
                  {index < 2 && (
                    <ArrowRight
                      className="h-3 w-3 shrink-0 text-[#E8DFC8]/40"
                      aria-hidden="true"
                    />
                  )}
                </Fragment>
              ))}
            </div>

            <div className="grid min-w-0 grid-cols-3 gap-2.5">
              {views.metrics.map((metric, index) => (
                <article
                  key={metric.label}
                  className="min-w-0 rounded-xl border border-[#E8DFC8]/15 bg-[#0E0E0E] px-3 py-2.5 transition-colors hover:border-[#E8DFC8]/30"
                >
                  <div className="flex items-center justify-between gap-1 min-w-0">
                    <span className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-[#E8DFC8]/65">
                      {metric.label}
                    </span>
                    <MiniSparkline values={metric.trend} color={SPARKLINE_COLORS[index]} />
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#E8DFC8]">
                    {metric.value}
                  </p>
                </article>
              ))}
            </div>

            <div
              aria-live="polite"
              aria-atomic="true"
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E8DFC8]/15 border-l-2 border-l-[#E8DFC8] bg-[#0E0E0E] px-3 py-2.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E8DFC8]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-[#E8DFC8]">{views.previewTitle}</p>
                <p className="truncate text-[10px] text-[#E8DFC8]/65">{views.previewText}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
