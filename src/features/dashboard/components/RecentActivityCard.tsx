import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  PenLine,
  Settings,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { ActivityItem, NavRoute } from '@/app/workspaceTypes';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
} from '@/components/ui';

type ActivityFilter = 'all' | 'documents' | 'drafts' | 'tasks' | 'assistant';

const FILTERS: { id: ActivityFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'documents', label: 'Docs' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'assistant', label: 'AI' },
];

const moduleIcon: Record<Exclude<NavRoute, 'dashboard'>, typeof PenLine> = {
  writer: PenLine,
  documents: FileText,
  tasks: CheckSquare,
  analytics: BarChart3,
  assistant: Bot,
  automation: Workflow,
  settings: Settings,
};

const routeLabel: Record<Exclude<NavRoute, 'dashboard'>, string> = {
  writer: 'AI Writer',
  documents: 'Document Intel',
  tasks: 'Smart Tasks',
  analytics: 'Telemetry',
  assistant: 'AI Assistant',
  automation: 'Automation',
  settings: 'Settings',
};

function matchesFilter(item: ActivityItem, filter: ActivityFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'drafts') return item.module === 'writer';
  return item.module === filter;
}

function ActivityPreviewDrawer({
  item,
  onClose,
  onOpenModule,
}: {
  item: ActivityItem | null;
  onClose: () => void;
  onOpenModule: (route: Exclude<NavRoute, 'dashboard'>) => void;
}) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const bullets =
    item?.module === 'documents'
      ? [
          'Scope and success criteria are ready for stakeholder review.',
          'Three action items can be converted into assigned tasks.',
          'The summary is stored locally in this workspace.',
        ]
      : item?.module === 'writer'
        ? [
            'Opening context: align the audience and decision to be made.',
            'Recommended next step: review the draft, then share a concise update.',
          ]
        : item?.module === 'tasks'
          ? [
              'This change is reflected in the shared execution queue.',
              'Priority and due-date updates are synchronized across views.',
            ]
          : [
              'This response used the active workspace task context.',
              'Open the Intelligence Cockpit to continue the thread.',
            ];

  return createPortal(
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-[55]" role="dialog" aria-modal="true" aria-label="Activity preview">
          <motion.button
            type="button"
            aria-label="Close activity preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[#101114]/75 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-[#747982]/30 bg-[#17191E] shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-[#747982]/20 px-5 py-5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#86B9D5]">
                  {routeLabel[item.module]} · {item.timestamp}
                </p>
                <h2 className="mt-2 text-base font-semibold leading-6 text-[#F5F5F2]">
                  {item.action}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="rounded-lg border border-[#747982]/30 p-2 text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="rounded-xl border border-[#747982]/25 bg-[#202329] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7AC]">
                  Telemetry Record
                </p>
                <p className="mt-2 text-sm leading-6 text-[#F5F5F2]">{item.detail}</p>
              </div>

              <section>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F5F5F2]">
                  <Sparkles className="h-3.5 w-3.5 text-[#86B9D5]" />
                  {item.module === 'documents' ? 'Extracted insights' : 'Operation notes'}
                </div>
                <ul className="space-y-2.5">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 rounded-lg border border-[#747982]/20 bg-[#202329]/60 p-3 text-xs leading-5 text-[#D8CCB9]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5B9A5]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <footer className="border-t border-[#747982]/20 p-4">
              <button
                type="button"
                onClick={() => onOpenModule(item.module)}
                className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C5B9A5] text-xs font-semibold text-[#F5F5F2] transition-colors hover:bg-[#B69A72]"
              >
                Open {routeLabel[item.module]}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/**
 * CARBON VELOCITY filterable telemetry activity feed.
 */
export function RecentActivityCard() {
  const { activities, setActiveRoute } = useWorkspace();
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [selectedItem, setSelectedItem] = useState<ActivityItem | null>(null);

  const visibleActivities = useMemo(
    () => activities.filter((item) => matchesFilter(item, filter)).slice(0, 5),
    [activities, filter],
  );

  const openModule = (route: Exclude<NavRoute, 'dashboard'>) => {
    setSelectedItem(null);
    setActiveRoute(route);
  };

  return (
    <>
      <Card padding="lg" className="flex min-h-[340px] flex-col">
        <CardHeader className="mb-3">
          <div>
            <CardTitle>Telemetry Log</CardTitle>
            <CardDescription>
              Live event stream across documents, drafts, tasks, and AI.
            </CardDescription>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#78B89A]/30 bg-[#78B89A]/10 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-[#78B89A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78B89A]" />
            Live
          </span>
        </CardHeader>

        <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Activity filters">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                filter === item.id
                  ? 'border-[#C5B9A5] bg-[#C5B9A5] text-[#F5F5F2]'
                  : 'border-[#747982]/25 bg-[#202329] text-[#A5A7AC] hover:border-[#747982]/45 hover:text-[#F5F5F2]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visibleActivities.length === 0 ? (
          <div className="flex-1">
            <EmptyState
              icon={<Sparkles className="h-5 w-5 text-[#86B9D5]" />}
              title="No telemetry in this view"
              description="New workspace operations will stream here as you work."
            />
          </div>
        ) : (
          <ul className="space-y-1">
            {visibleActivities.map((item) => {
              const Icon = moduleIcon[item.module];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Preview ${item.action}: ${item.detail}`}
                    className="group flex w-full cursor-pointer items-start gap-3 rounded-xl border border-transparent p-2.5 text-left transition-all hover:border-[#747982]/30 hover:bg-[#202329]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#747982]/25 bg-[#202329] text-[#86B9D5] transition-colors group-hover:border-[#86B9D5]/40">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-medium text-[#F5F5F2]">
                          {item.action}
                        </p>
                        <span className="shrink-0 font-mono text-[9px] text-[#747982]">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-[#A5A7AC]">
                        {item.detail}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-2 h-3 w-3 shrink-0 text-[#A5A7AC] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <ActivityPreviewDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onOpenModule={openModule}
      />
    </>
  );
}
