import { Activity, CheckCircle2, ListTodo, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import CountUp from './CountUp';

/**
 * Right-top Control Center telemetry panel showing the 4 core queue & completion counters.
 */
export function SignalStage() {
  const { counts } = useWorkspace();

  const items = [
    {
      label: 'Task queue',
      value: counts.openTasks,
      padStart: 2,
      suffix: counts.openTasks === 1 ? ' open task' : ' open tasks',
      Icon: ListTodo,
      accent: 'text-[#7C5CFF]',
    },
    {
      label: 'AI synthesis',
      value: counts.draftsCount,
      padStart: 2,
      suffix: counts.draftsCount === 1 ? ' draft' : ' drafts',
      Icon: Sparkles,
      accent: 'text-[#38BDF8]',
    },
    {
      label: 'Open Queue',
      value: counts.openTasks,
      padStart: 2,
      suffix: '',
      Icon: Activity,
      accent: 'text-[#F6F5F1]',
    },
    {
      label: 'Completion',
      value: counts.completionRate,
      padStart: undefined,
      suffix: '%',
      Icon: CheckCircle2,
      accent: 'text-[#10B981]',
    },
  ];

  return (
    <section
      aria-label="Workspace queue and completion counters"
      className="grid min-w-0 grid-cols-2 divide-x divide-y divide-white/[0.085] overflow-hidden rounded border border-white/[0.085] bg-[#0F1116]"
    >
      {items.map(({ label, value, padStart, suffix, Icon, accent }) => (
        <article
          key={label}
          className="flex min-w-0 flex-col justify-between bg-[#0F1116] p-4 transition-colors hover:bg-[#141821] sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9EA3AE]">
              {label}
            </span>
            <Icon className={`h-3.5 w-3.5 shrink-0 ${accent}`} aria-hidden="true" />
          </div>

          <p className="mt-3 font-mono text-xl font-bold leading-none tracking-tight text-[#F6F5F1] tabular-nums sm:text-2xl">
            <CountUp
              from={0}
              to={value}
              mode="count"
              easing="easeOut"
              format="standard"
              separator=","
              prefix=""
              suffix={suffix}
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
        </article>
      ))}
    </section>
  );
}
