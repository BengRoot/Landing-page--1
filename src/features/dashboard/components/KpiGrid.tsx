import { CheckCircle2, FileText, Flame, PenLine } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';

/**
 * Precision 4-cell instrument-cluster KPI strip with hairline dividers.
 */
export function KpiGrid() {
  const { tasks, stats } = useWorkspace();

  const completedTasks = tasks.filter((t) => t.status === 'done').length;
  const totalTasks = tasks.length;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const highPriorityOpen = tasks.filter(
    (t) => t.status !== 'done' && (t.priority === 'urgent' || t.priority === 'high'),
  ).length;

  const cells = [
    {
      label: 'Tasks Completed',
      value: `${completedTasks}/${totalTasks}`,
      meta: `${completionRate}% completion rate`,
      icon: CheckCircle2,
      accentBar: 'bg-[#10B981]',
      iconColor: 'text-[#10B981]',
    },
    {
      label: 'Docs Analyzed (Demo)',
      value: stats.docsAnalyzed.toString().padStart(2, '0'),
      meta: 'Extracted insights & briefs',
      icon: FileText,
      accentBar: 'bg-[#38BDF8]',
      iconColor: 'text-[#38BDF8]',
    },
    {
      label: 'Words Drafted (Demo)',
      value: stats.wordsGenerated.toLocaleString(),
      meta: `${stats.draftsCount} studio drafts`,
      icon: PenLine,
      accentBar: 'bg-[#7C5CFF]',
      iconColor: 'text-[#9E87FF]',
    },
    {
      label: 'Priority Queue',
      value: highPriorityOpen.toString().padStart(2, '0'),
      meta: 'Urgent & high priority open',
      icon: Flame,
      accentBar: 'bg-[#F59E0B]',
      iconColor: 'text-[#F59E0B]',
    },
  ];

  return (
    <section
      aria-label="Productivity statistics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 bg-[#0F1116] border border-white/[0.09] rounded-md divide-y sm:divide-y-0 sm:divide-x divide-white/[0.085] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] overflow-hidden"
    >
      {cells.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="p-5 flex flex-col justify-between hover:bg-[#14171E] transition-colors duration-150"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
                {item.label}
              </span>
              <Icon className={`h-3.5 w-3.5 ${item.iconColor} shrink-0`} aria-hidden="true" />
            </div>
            <div className="mt-4">
              <p className="text-3xl font-semibold text-[#F6F5F1] font-display tabular-nums tracking-tight">
                {item.value}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className={`h-0.5 w-4 rounded-full ${item.accentBar}`} />
                <p className="text-[11px] text-[#5C626E]">{item.meta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
