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
  Sparkles,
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
};

const routeLabel: Record<Exclude<NavRoute, 'dashboard'>, string> = {
  writer: 'AI Writer',
  documents: 'Document Intel',
  tasks: 'Smart Tasks',
  analytics: 'Analytics',
  assistant: 'AI Assistant',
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
          'The summary is stored locally in this demo workspace.',
        ]
      : item?.module === 'writer'
        ? [
            'Opening context: align the audience and decision to be made.',
            'Recommended next step: review the draft, then share a concise update.',
          ]
        : item?.module === 'tasks'
          ? [
              'This change is reflected in the shared workspace queue.',
              'Priority and due-date updates are available from the dashboard.',
            ]
          : [
              'This response used the active workspace task context.',
              'Try the Assistant module to continue the conversation.',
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
            className="absolute inset-0 cursor-default bg-black/65 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-[#E6CFA8]/[0.14] bg-[#211C17] shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-[#1E2433] px-5 py-5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6B678]">
                  {routeLabel[item.module]} · {item.timestamp}
                </p>
                <h2 className="mt-2 text-base font-semibold leading-6 text-[#F4ECE0]">
                  {item.action}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="rounded-lg border border-[#E6CFA8]/[0.12] p-2 text-[#B9AC98] transition-colors hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D] hover:text-[#F4ECE0]"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="rounded-xl border border-[#E6CFA8]/[0.12] bg-[#29231D] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#948777]">
                  Workspace record
                </p>
                <p className="mt-2 text-sm leading-6 text-[#C8BDAA]">{item.detail}</p>
              </div>

              <section>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F4ECE0]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D6B678]" />
                  {item.module === 'documents' ? 'Extracted insights' : 'Preview notes'}
                </div>
                <ul className="space-y-2.5">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 rounded-lg border border-[#E6CFA8]/[0.12] bg-[#211C17] p-3 text-xs leading-5 text-[#B9AC98]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D97706]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>

              <p className="text-[11px] leading-5 text-[#948777]">
                Preview content is illustrative demo data. Your workspace stays in this
                browser.
              </p>
            </div>

            <footer className="border-t border-[#E6CFA8]/[0.12] p-4">
              <button
                type="button"
                onClick={() => onOpenModule(item.module)}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#E6CFA8] bg-[#E6CFA8] text-xs font-medium text-[#161210] transition-colors hover:bg-[#F0DDB9]"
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
 * Filterable workspace event feed with an in-context activity preview drawer.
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
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              A live trail across documents, drafts, tasks, and AI.
            </CardDescription>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.07] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-[#10B981]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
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
              className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors ${
                filter === item.id
                  ? 'border-[#E6CFA8] bg-[#E6CFA8] text-[#161210]'
                  : 'border-[#E6CFA8]/[0.12] bg-[#211C17] text-[#B9AC98] hover:border-[#E6CFA8]/[0.24] hover:text-[#F4ECE0]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visibleActivities.length === 0 ? (
          <div className="flex-1">
            <EmptyState
              icon={<Sparkles className="h-5 w-5 text-[#D6B678]" />}
              title="No activity in this view"
              description="New workspace actions will appear here as you work."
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
                    className="group flex w-full items-start gap-3 rounded-xl border border-transparent p-2.5 text-left transition-all hover:border-[#E6CFA8]/[0.1] hover:bg-[#29231D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA8]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6CFA8]/[0.12] bg-[#211C17] text-[#D6B678] transition-colors group-hover:border-[#E6CFA8]/[0.24] group-hover:bg-[#E6CFA8]/[0.08]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-medium text-[#F4ECE0] group-hover:text-white">
                          {item.action}
                        </p>
                        <span className="shrink-0 font-mono text-[9px] text-[#948777]">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-[#C8BDAA]">
                        {item.detail}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-2 h-3 w-3 shrink-0 text-[#948777] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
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
