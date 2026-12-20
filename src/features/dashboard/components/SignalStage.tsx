import { Fragment, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FileText,
  ListTodo,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/cn';

type StageLens = 'overview' | 'telemetry' | 'diff';

interface StageMetric {
  label: string;
  value: string;
  trend: number[];
}

interface StageView {
  nodes: [string, string, string];
  metrics: [StageMetric, StageMetric, StageMetric];
  previewTitle: string;
  previewText: string;
}

const STAGE_VIEWS: Record<StageLens, StageView> = {
  overview: {
    nodes: ['12 documents', '08 open tasks', '04 insights'],
    metrics: [
      { label: 'Documents', value: '12', trend: [2, 4, 3, 5, 6, 5, 8] },
      { label: 'Priorities', value: '08', trend: [6, 5, 7, 4, 5, 3, 4] },
      { label: 'Insights', value: '04', trend: [1, 2, 2, 3, 3, 4, 5] },
    ],
    previewTitle: 'Executive brief ready',
    previewText: 'Four decisions surfaced from recent activity.',
  },
  telemetry: {
    nodes: ['126 events', '1.2s latency', '98% confidence'],
    metrics: [
      { label: 'Events', value: '126', trend: [2, 3, 5, 4, 7, 8, 10] },
      { label: 'Latency', value: '1.2s', trend: [8, 7, 8, 6, 6, 5, 4] },
      { label: 'Confidence', value: '98%', trend: [6, 7, 7, 8, 8, 9, 9] },
    ],
    previewTitle: 'Workspace pulse',
    previewText: 'Demo processing and task signals are in range.',
  },
  diff: {
    nodes: ['04 changes', '02 tasks moved', '+12% impact'],
    metrics: [
      { label: 'Changes', value: '+04', trend: [1, 2, 1, 4, 3, 5, 7] },
      { label: 'Tasks moved', value: '02', trend: [2, 2, 3, 2, 4, 3, 5] },
      { label: 'Impact', value: '+12%', trend: [2, 3, 3, 4, 5, 5, 8] },
    ],
    previewTitle: 'Priority shifts',
    previewText: 'Two tasks moved to the top of the queue.',
  },
};

const LENSES: { id: StageLens; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'diff', label: 'Live Diff' },
];

const SPARKLINE_COLORS = ['#C5B9A5', '#86B9D5', '#78B89A'] as const;

function MiniSparkline({ values, color }: { values: number[]; color: string }) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 56;
    const y = 16 - ((value - min) / range) * 12;
    return `${x},${y}`;
  });

  return (
    <svg viewBox="0 0 56 18" className="h-[18px] w-14" aria-hidden="true">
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
 * Interactive signal-flow preview that turns the three hero lenses into distinct demo views.
 */
export function SignalStage() {
  const [lens, setLens] = useState<StageLens>('overview');
  const view = STAGE_VIEWS[lens];
  const nodes = [
    { label: 'Documents', detail: view.nodes[0], Icon: FileText },
    { label: 'Task queue', detail: view.nodes[1], Icon: ListTodo },
    { label: 'AI synthesis', detail: view.nodes[2], Icon: Sparkles },
  ] as const;

  return (
    <section
      aria-label="Interactive Nexa signal-to-structure preview"
      className="signal-stage signal-stage-tilt relative overflow-hidden rounded-[26px] border border-[#E6CFA8]/[0.18] bg-[linear-gradient(145deg,rgba(43,35,27,0.96),rgba(22,18,16,0.96))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_70px_rgba(0,0,0,0.42)] sm:p-5"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        event.currentTarget.style.setProperty('--stage-tilt-x', `${-y * 2.2}deg`);
        event.currentTarget.style.setProperty('--stage-tilt-y', `${x * 3.2}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--stage-tilt-x', '0deg');
        event.currentTarget.style.setProperty('--stage-tilt-y', '0deg');
      }}
    >
      <svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-50"
        viewBox="0 0 640 360"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="signal-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6CFA8" stopOpacity="0" />
            <stop offset="50%" stopColor="#E6CFA8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="signal-flow-line"
          d="M24 128 C150 82 206 174 320 128 S500 82 616 128"
          fill="none"
          stroke="url(#signal-beam)"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />
        <path
          d="M44 300 C180 264 420 340 596 282"
          fill="none"
          stroke="#E6CFA8"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E6CFA8]/20 bg-[#E6CFA8]/[0.08] text-[#E6CFA8]">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#E6CFA8]">
                Signal to structure
              </p>
              <p className="mt-0.5 text-[10px] text-[#B9AC98]">Interactive workspace preview</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6CFA8]/15 bg-[#161210]/50 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#C8B99F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6B678]" />
            Demo environment
          </span>
        </header>

        <div
          className="mt-4 flex w-full items-center gap-1 rounded-xl border border-white/[0.08] bg-[#161210]/65 p-1 sm:mt-3 sm:w-fit"
          role="group"
          aria-label="Preview lens"
        >
          {LENSES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLens(item.id)}
              aria-pressed={lens === item.id}
              className={cn(
                'flex-1 rounded-lg px-2.5 py-1.5 font-mono text-[9px] transition-colors sm:flex-none',
                lens === item.id
                  ? 'bg-[#E6CFA8] text-[#161210] shadow-[0_1px_0_rgba(255,255,255,0.35)_inset]'
                  : 'text-[#AFA28D] hover:bg-white/[0.06] hover:text-[#F4ECE0]',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-2">
          {nodes.map(({ label, detail, Icon }, index) => (
            <Fragment key={label}>
              <article className="min-w-0 rounded-xl border border-white/[0.09] bg-[#161210]/75 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.045)] sm:p-3">
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-3 w-3 shrink-0 text-[#D8C39D]" aria-hidden="true" />
                    <span className="truncate text-[8px] font-medium text-[#F1EBDD] sm:text-[10px]">
                      {label}
                    </span>
                  </div>
                  <p className="mt-2 truncate font-mono text-[8px] text-[#AFA28D] sm:text-[9px]">
                    {detail}
                  </p>
              </article>
              {index < 2 && (
                <ArrowRight
                  className="signal-flow-arrow h-3 w-3 text-[#D6B678]/80 sm:h-3.5 sm:w-3.5"
                  aria-hidden="true"
                />
              )}
            </Fragment>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {view.metrics.map((metric, index) => (
            <article
              key={metric.label}
              className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.025] px-2.5 py-2 sm:px-3"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-mono text-[8px] uppercase tracking-[0.1em] text-[#AFA28D] sm:text-[9px]">
                  {metric.label}
                </span>
                <MiniSparkline values={metric.trend} color={SPARKLINE_COLORS[index]} />
              </div>
              <p className="mt-1 font-display text-sm font-semibold tabular-nums text-[#F4ECE0] sm:text-base">
                {metric.value}
              </p>
            </article>
          ))}
        </div>

        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-2.5 flex items-center gap-2.5 rounded-xl border border-[#E6CFA8]/[0.12] bg-[#E6CFA8]/[0.04] px-3 py-2"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E6CFA8]/[0.1] text-[#E6CFA8]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-medium text-[#F4ECE0]">{view.previewTitle}</p>
            <p className="truncate text-[9px] text-[#AFA28D]">{view.previewText}</p>
          </div>
          <span className="hidden shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] text-[#D6B678] sm:inline">
            Preview
          </span>
        </div>
      </div>
    </section>
  );
}
