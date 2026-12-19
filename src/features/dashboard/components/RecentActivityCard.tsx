import { Bot, CheckSquare, FileText, PenLine, BarChart3 } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { NavRoute } from '@/app/workspaceTypes';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';

const moduleIcon: Record<Exclude<NavRoute, 'dashboard'>, typeof PenLine> = {
  writer: PenLine,
  documents: FileText,
  tasks: CheckSquare,
  analytics: BarChart3,
  assistant: Bot,
};

/**
 * Real-time workspace activity feed reflecting user and demo events.
 */
export function RecentActivityCard() {
  const { activities, setActiveRoute } = useWorkspace();

  return (
    <Card padding="lg" className="flex flex-col">
      <CardHeader className="mb-3">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest drafts, document runs, and task updates.</CardDescription>
        </div>
      </CardHeader>

      <ul className="space-y-3">
        {activities.slice(0, 5).map((item) => {
          const Icon = moduleIcon[item.module];
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActiveRoute(item.module)}
                className="w-full flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-white/[0.04] transition-colors text-left cursor-pointer"
              >
                <div className="h-7 w-7 rounded-md bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#9CA3B8] shrink-0 mt-0.5">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#F4F5F8] truncate">
                      {item.action}
                    </p>
                    <span className="font-mono text-[10px] text-[#5E6478] shrink-0">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-[#9CA3B8] truncate mt-0.5">{item.detail}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
