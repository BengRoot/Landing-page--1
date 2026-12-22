import { CheckCircle2, FileText, Flame, Gauge, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';
import CountUp from './CountUp';

interface KpiItem {
  label: string;
  value: number;
  suffix?: string;
  padStart?: number;
  meta: string;
  detail: string;
  featured?: boolean;
  Icon: typeof CheckCircle2;
}

/**
 * Luminous frosted-glass 5-column KPI strip with CountUp animation.
 */
export function KpiGrid() {
  const { counts } = useWorkspace();

  const items: KpiItem[] = [
    {
      label: 'Execution Rate',
      value: counts.completedTasks,
      suffix: `/${counts.totalTasks}`,
      meta: `${counts.completionRate}% completed`,
      detail: 'Completed tasks out of the full workspace queue.',
      featured: true,
      Icon: CheckCircle2,
    },
    {
      label: 'Docs Processed',
      value: counts.docsAnalyzed,
      padStart: 2,
      meta: 'AI extractions active',
      detail: 'Documents processed in this local workspace.',
      Icon: FileText,
    },
    {
      label: 'Priority Load',
      value: counts.highPriorityOpen,
      padStart: 2,
      meta: `${counts.urgentTasks} urgent · ${counts.highTasks} high`,
      detail: 'Open tasks marked urgent or high priority.',
      Icon: Flame,
    },
    {
      label: 'AI Synthesis',
      value: counts.draftsCount,
      padStart: 2,
      suffix: counts.draftsCount === 1 ? ' draft' : ' drafts',
      meta: 'Studio compositions',
      detail: 'Drafts generated in AI Writer.',
      Icon: Sparkles,
    },
    {
      label: 'Completion',
      value: counts.completionRate,
      suffix: '%',
      meta: `${counts.openTasks} open in queue`,
      detail: 'Overall queue completion rate.',
      Icon: Gauge,
    },
  ];

  return (
    <section
      aria-label="Performance telemetry statistics"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
    >
      {items.map(({ label, value, suffix, padStart, meta, detail, featured, Icon }) => (
        <article
          key={label}
          title={detail}
          className={cn(
            'group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 backdrop-blur-xl transition-all duration-200',
            featured
              ? 'border-white/20 bg-gradient-to-br from-[#7C6CF6]/25 via-white/[0.06] to-[#F39C6B]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_18px_40px_rgba(124,108,246,0.18)]'
              : 'border-white/[0.1] bg-white/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_35px_rgba(0,0,0,0.35)] hover:border-white/[0.18] hover:bg-white/[0.075]',
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#B4B2BE]">
              {label}
            </span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-[#F8F7F4]">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <p className="mt-3 font-display text-2xl font-bold leading-none tracking-tight text-[#F8F7F4] tabular-nums sm:text-3xl">
            <CountUp
              from={0}
              to={value}
              mode="count"
              easing="easeOut"
              format="standard"
              separator=","
              prefix=""
              suffix={suffix ?? ''}
              padStart={padStart}
              direction="up"
              duration={1}
              delay={0}
              trigger="view"
              replayOnHover
              className="count-up-text"
              style={{ fontWeight: 700 }}
            />
          </p>

          <p className="mt-2 font-mono text-[11px] tabular-nums text-[#B4B2BE]/80">
            {meta}
          </p>
        </article>
      ))}
    </section>
  );
}
