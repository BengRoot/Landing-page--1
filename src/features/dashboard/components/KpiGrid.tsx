import { useWorkspace } from '@/app/useWorkspace';
import CountUp from './CountUp';

interface KpiItem {
  label: string;
  value: number;
  suffix?: string;
  padStart?: number;
  meta: string;
  detail: string;
}

/**
 * Clean, unboxed 4-column Control Center KPI readouts with CountUp animation.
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
    },
    {
      label: 'Docs Processed',
      value: counts.docsAnalyzed,
      padStart: 2,
      meta: 'AI extractions active',
      detail: 'Documents processed in this local workspace.',
    },
    {
      label: 'AI Output',
      value: counts.wordsGenerated,
      meta: `${counts.draftsCount} studio drafts`,
      detail: 'Words generated across locally saved drafts.',
    },
    {
      label: 'Priority Load',
      value: counts.highPriorityOpen,
      padStart: 2,
      meta: `${counts.urgentTasks} urgent · ${counts.highTasks} high`,
      detail: 'Open tasks marked urgent or high priority.',
    },
  ];

  return (
    <section
      aria-label="Performance telemetry statistics"
      className="grid grid-cols-2 gap-x-8 gap-y-6 py-2 lg:grid-cols-4"
    >
      {items.map((item) => (
        <div
          key={item.label}
          title={item.detail}
          className="flex flex-col justify-between"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9EA3AE]">
            {item.label}
          </span>

          <p className="mt-2 font-mono text-3xl font-bold leading-none tracking-tight text-[#F6F5F1] tabular-nums sm:text-4xl">
            <CountUp
              from={0}
              to={item.value}
              mode="count"
              easing="easeOut"
              format="standard"
              separator=","
              prefix=""
              suffix={item.suffix ?? ''}
              padStart={item.padStart}
              direction="up"
              duration={1}
              delay={0}
              trigger="view"
              replayOnHover
              className="count-up-text"
              style={{ fontWeight: 700 }}
            />
          </p>

          <p className="mt-2 font-mono text-[11px] tabular-nums text-[#5C626E]">
            {item.meta}
          </p>
        </div>
      ))}
    </section>
  );
}
