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
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);

  useEffect(() => {
    let frame = 0;
    let startTime = 0;
    const startValue = valueRef.current;
    if (startValue === target) return;
    const duration = 520;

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

function Sparkline({
  values,
  color,
  label,
}: {
  values: number[];
  color: string;
  label: string;
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const coords = values.map((value, index) => ({
    x: (index / (values.length - 1)) * 84,
    y: 26 - ((value - min) / range) * 20,
    value,
  }));
  const path = coords.map((p) => `${p.x},${p.y}`).join(' L ');
  const activePoint = hoverIndex !== null ? coords[hoverIndex] : null;

  return (
    <div className="relative h-8 w-[84px] shrink-0">
      {activePoint && (
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-6 right-0 rounded border border-white/[0.1] bg-[#08090a] px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-[#F5F5F2] shadow-lg"
        >
          {activePoint.value}
        </span>
      )}
      <svg
        viewBox="0 0 84 32"
        className="h-full w-full overflow-visible"
        aria-label={`${label} trend`}
      >
        <path
          d={`M ${path}`}
          fill="none"
          stroke={color}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {coords.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={hoverIndex === idx ? 3.2 : idx === coords.length - 1 ? 2.2 : 0}
            fill={color}
          />
        ))}
        {coords.map((pt, idx) => (
          <rect
            key={`hit-${idx}`}
            x={pt.x - 6}
            y={0}
            width={12}
            height={32}
            fill="transparent"
            className="cursor-crosshair"
            onMouseEnter={() => setHoverIndex(idx)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}
      </svg>
    </div>
  );
}

function KpiCard({ item }: { item: KpiCell }) {
  const Icon = item.icon;
  const count = useCountUp(item.value);

  return (
    <article
      title={item.detail}
      aria-label={`${item.label}: ${item.format(item.value)}. ${item.detail}`}
      className="group relative flex h-full min-h-[144px] flex-col justify-between overflow-hidden bg-[#0F1116] p-5 transition-colors duration-150 hover:bg-[#141821]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9EA3AE]">
          {item.label}
        </span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-white/[0.085] bg-[#07080A]"
          style={{ color: item.accent }}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[28px] font-bold leading-none tracking-tight text-[#F6F5F1] tabular-nums">
            {item.format(count)}
          </p>
          <p className="mt-2 truncate font-mono text-[10px] tabular-nums text-[#9EA3AE]">
            {item.meta}
          </p>
        </div>
        <Sparkline values={item.trend} color={item.accent} label={item.label} />
      </div>

      <div className="mt-3.5 h-0.5 w-full overflow-hidden rounded-full bg-[#07080A]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${Math.min(100, Math.max(6, item.loadPercent))}%`,
            backgroundColor: item.accent,
          }}
        />
      </div>
    </article>
  );
}

/**
 * Four-cell hairline-divided performance instrument cluster backed by WorkspaceCounts.
 */
export function KpiGrid() {
  const { counts } = useWorkspace();

  const cells: KpiCell[] = [
    {
      label: 'Execution Rate',
      value: counts.completedTasks,
      format: (value) => `${value}/${counts.totalTasks}`,
      meta: `${counts.completionRate}% completed`,
      detail: 'Completed tasks out of the full workspace queue.',
      loadPercent: counts.completionRate,
      icon: CheckCircle2,
      accent: '#10B981',
      trend: [2, 3, 3, 4, 4, 5, Math.max(counts.completedTasks, 1)],
    },
    {
      label: 'Docs Processed',
      value: counts.docsAnalyzed,
      format: (value) => value.toString().padStart(2, '0'),
      meta: 'AI extractions active',
      detail: 'Documents processed in this local workspace.',
      loadPercent: Math.min(100, counts.docsAnalyzed * 8),
      icon: FileText,
      accent: '#38BDF8',
      trend: [4, 5, 5, 7, 8, 10, counts.docsAnalyzed],
    },
    {
      label: 'AI Output',
      value: counts.wordsGenerated,
      format: (value) => value.toLocaleString(),
      meta: `${counts.draftsCount} studio drafts`,
      detail: 'Words generated across locally saved drafts.',
      loadPercent: Math.min(100, Math.round(counts.wordsGenerated / 80)),
      icon: PenLine,
      accent: '#7C5CFF',
      trend: [18, 22, 21, 29, 34, 39, 48],
    },
    {
      label: 'Priority Load',
      value: counts.highPriorityOpen,
      format: (value) => value.toString().padStart(2, '0'),
      meta: `${counts.urgentTasks} urgent · ${counts.highTasks} high`,
      detail: 'Open tasks marked urgent or high priority.',
      loadPercent: Math.min(100, counts.highPriorityOpen * 20),
      icon: Flame,
      accent: counts.urgentTasks > 0 ? '#EF4444' : '#F59E0B',
      trend: [8, 7, 7, 5, 6, 4, counts.highPriorityOpen],
    },
  ];

  return (
    <section
      aria-label="Performance telemetry statistics"
      className="grid grid-cols-1 divide-y divide-white/[0.085] overflow-hidden rounded border border-white/[0.085] bg-[#0F1116] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
    >
      {cells.map((item) => (
        <KpiCard key={item.label} item={item} />
      ))}
    </section>
  );
}
