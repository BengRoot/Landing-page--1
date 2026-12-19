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
  icon: LucideIcon;
  iconShell: string;
  iconColor: string;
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
    const duration = 720;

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
        r="2.2"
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
      className="group relative flex min-h-[142px] flex-col justify-between overflow-hidden rounded-xl border border-[#E6CFA8]/[0.12] bg-[#211C17] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D] hover:shadow-[0_12px_36px_rgba(0,0,0,0.28)] sm:p-5"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-14 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
        style={{ backgroundColor: item.accent }}
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#948777] sm:text-[10px]">
          {item.label}
        </span>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${item.iconShell}`}>
          <Icon className={`h-4 w-4 ${item.iconColor}`} aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[26px] font-semibold leading-none tracking-tight text-[#F4ECE0] tabular-nums sm:text-[30px]">
            {item.format(count)}
          </p>
          <p className="mt-2 truncate text-[10px] text-[#B9AC98]">{item.meta}</p>
        </div>
        <Sparkline values={item.trend} color={item.accent} />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.accent}88, transparent)`,
        }}
        aria-hidden="true"
      />
    </article>
  );
}

/**
 * Four-column KPI strip with count-up values, compact trends, and detail tooltips.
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
      label: 'Tasks Completed',
      value: completedTasks,
      format: (value) => `${value}/${totalTasks}`,
      meta: `${completionRate}% completion rate`,
      detail: 'Completed tasks out of the full workspace queue.',
      icon: CheckCircle2,
      iconShell: 'border-[#E6CFA8]/25 bg-[#E6CFA8]/[0.08]',
      iconColor: 'text-[#E6CFA8]',
      accent: '#E6CFA8',
      trend: [2, 3, 3, 4, 4, 5, Math.max(completedTasks, 5)],
    },
    {
      label: 'Docs Analyzed',
      value: stats.docsAnalyzed,
      format: (value) => value.toString().padStart(2, '0'),
      meta: 'Insights extracted · demo',
      detail: 'Documents processed in this local demo workspace.',
      icon: FileText,
      iconShell: 'border-[#D6B678]/25 bg-[#D6B678]/[0.08]',
      iconColor: 'text-[#D6B678]',
      accent: '#D6B678',
      trend: [4, 5, 5, 7, 8, 10, stats.docsAnalyzed],
    },
    {
      label: 'Words Drafted',
      value: stats.wordsGenerated,
      format: (value) => value.toLocaleString(),
      meta: `${stats.draftsCount} studio drafts`,
      detail: 'Words generated across locally saved demo drafts.',
      icon: PenLine,
      iconShell: 'border-[#C9A66B]/25 bg-[#C9A66B]/[0.08]',
      iconColor: 'text-[#C9A66B]',
      accent: '#C9A66B',
      trend: [18, 22, 21, 29, 34, 39, 48],
    },
    {
      label: 'Priority Queue',
      value: highPriorityOpen,
      format: (value) => value.toString().padStart(2, '0'),
      meta: 'Urgent & high priority open',
      detail: 'Open tasks marked urgent or high priority.',
      icon: Flame,
      iconShell: 'border-[#D97706]/25 bg-[#D97706]/[0.08]',
      iconColor: 'text-[#D97706]',
      accent: '#D97706',
      trend: [8, 7, 7, 5, 6, 4, highPriorityOpen],
    },
  ];

  return (
    <section
      aria-label="Productivity statistics"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cells.map((item) => (
        <KpiCard key={item.label} item={item} />
      ))}
    </section>
  );
}
