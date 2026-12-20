import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Flame,
  PenLine,
  type LucideIcon,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';

interface KpiCell {
  label: string;
  value: number;
  format: (value: number) => string;
  meta: string;
  detail: string;
  loadPercent: number;
  icon: LucideIcon;
  accent: string;
  trend: number[];
}

function useCountUp(target: number): number {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    let startTime = 0;
    const startValue = valueRef.current;
    const duration = 680;

    const tick = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const nextValue = Math.round(startValue + (target - startValue) * eased);
      valueRef.current = nextValue;
      setValue(nextValue);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 84;
    const y = 27 - ((value - min) / range) * 21;
    return `${x},${y}`;
  });

  return (
    <svg
      viewBox="0 0 84 32"
      className="h-8 w-[84px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d={`M ${points.join(' L ')}`}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={points[points.length - 1].split(',')[0]}
        cy={points[points.length - 1].split(',')[1]}
        r="2.4"
        fill={color}
      />
    </svg>
  );
}

function KpiCard({ item }: { item: KpiCell }) {
  const Icon = item.icon;
  const count = useCountUp(item.value);

  return (
    <article
      title={item.detail}
      aria-label={`${item.label}: ${item.format(item.value)}. ${item.detail}`}
      className="group relative flex min-h-[154px] flex-col justify-between overflow-hidden rounded-xl border border-[#747982]/25 bg-[#0A0A0A] p-4 shadow-[inset_0_1px_0_rgba(240,242,244,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#747982]/50 hover:bg-[#0E0E0E] sm:p-5"
    >
      <div className="relative flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A5A7AC]">
          {item.label}
        </span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#747982]/25 bg-[#0E0E0E]"
          style={{ color: item.accent }}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[30px] font-bold leading-none tracking-tight text-[#F5F5F2] tabular-nums sm:text-[34px]">
            {item.format(count)}
          </p>
          <p className="mt-2 truncate font-mono text-[10px] text-[#A5A7AC]">{item.meta}</p>
        </div>
        <Sparkline values={item.trend} color={item.accent} />
      </div>

      {/* Horizontal telemetry bar */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#0E0E0E]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(8, item.loadPercent))}%`, backgroundColor: item.accent }}
        />
      </div>
    </article>
  );
}

/**
 * CARBON VELOCITY four-column performance telemetry strip.
 */
export function KpiGrid() {
  const { tasks, stats } = useWorkspace();
  const completedTasks = tasks.filter((task) => task.status === 'done').length;
  const totalTasks = tasks.length;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const highPriorityOpen = tasks.filter(
    (task) =>
      task.status !== 'done' &&
      (task.priority === 'urgent' || task.priority === 'high'),
  ).length;

  const cells: KpiCell[] = [
    {
      label: 'Execution Rate',
      value: completedTasks,
      format: (value) => `${value}/${totalTasks}`,
      meta: `${completionRate}% completed`,
      detail: 'Completed tasks out of the full workspace queue.',
      loadPercent: completionRate,
      icon: CheckCircle2,
      accent: '#78B89A',
      trend: [2, 3, 3, 4, 4, 5, Math.max(completedTasks, 5)],
    },
    {
      label: 'Docs Processed',
      value: stats.docsAnalyzed,
      format: (value) => value.toString().padStart(2, '0'),
      meta: 'AI extractions active',
      detail: 'Documents processed in this local workspace.',
      loadPercent: Math.min(100, stats.docsAnalyzed * 8),
      icon: FileText,
      accent: '#86B9D5',
      trend: [4, 5, 5, 7, 8, 10, stats.docsAnalyzed],
    },
    {
      label: 'AI Output',
      value: stats.wordsGenerated,
      format: (value) => value.toLocaleString(),
      meta: `${stats.draftsCount} studio drafts`,
      detail: 'Words generated across locally saved drafts.',
      loadPercent: Math.min(100, Math.round(stats.wordsGenerated / 60)),
      icon: PenLine,
      accent: '#86B9D5',
      trend: [18, 22, 21, 29, 34, 39, 48],
    },
    {
      label: 'Priority Load',
      value: highPriorityOpen,
      format: (value) => value.toString().padStart(2, '0'),
      meta: 'Urgent & high open',
      detail: 'Open tasks marked urgent or high priority.',
      loadPercent: Math.min(100, highPriorityOpen * 20),
      icon: Flame,
      accent: '#E8DFC8',
      trend: [8, 7, 7, 5, 6, 4, highPriorityOpen],
    },
  ];

  return (
    <section
      aria-label="Performance telemetry statistics"
      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cells.map((item) => (
        <KpiCard key={item.label} item={item} />
      ))}
    </section>
  );
}
