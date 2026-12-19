import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ExternalLink, PanelLeftClose, PanelLeftOpen, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  getNavCounters,
  NAV_ITEMS,
  type NavCounter,
  type NavItemConfig,
} from './navConfig';
import { WorkspaceNavGrid } from './WorkspaceNavGrid';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavPeek {
  item: NavItemConfig;
  counter: NavCounter;
  left: number;
  top: number;
}

/**
 * Floating bento workspace dock with live route counters and contextual hover previews.
 */
export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const { activeRoute, activities, setActiveRoute, setSurface, stats, tasks } = useWorkspace();
  const [peek, setPeek] = useState<NavPeek | null>(null);
  const counters = getNavCounters(tasks, stats, activities);
  const PeekIcon = peek?.item.icon;

  const showPeek = (
    element: HTMLButtonElement,
    item: NavItemConfig,
    counter: NavCounter,
  ) => {
    const tile = element.getBoundingClientRect();
    const dock = element.closest('aside')?.getBoundingClientRect();
    const width = 248;
    const maxLeft = window.innerWidth - width - 16;
    setPeek({
      item,
      counter,
      left: Math.max(12, Math.min((dock?.right ?? tile.right) + 12, maxLeft)),
      top: Math.max(12, Math.min(tile.top - 8, window.innerHeight - 152)),
    });
  };

  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'sticky top-4 my-4 ml-4 hidden h-[calc(100vh-2rem)] shrink-0 flex-col overflow-visible rounded-[20px] border border-[#E6CFA8]/[0.14] bg-[#241E17]/[0.82] shadow-[inset_0_1px_0_rgba(230,207,168,0.12),0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-[width] duration-200 ease-out lg:flex',
        collapsed ? 'w-[72px]' : 'w-[280px]',
      )}
    >
      <div
        className={cn(
          'relative flex h-14 shrink-0 items-center border-b border-[#E6CFA8]/[0.12]',
          collapsed ? 'justify-between px-1' : 'justify-between px-3',
        )}
      >
        <VellumLogo showWordmark={!collapsed} size="sm" />
        <button
          type="button"
          onClick={() => {
            setPeek(null);
            onToggleCollapse();
          }}
          aria-label={collapsed ? 'Expand navigation dock' : 'Compact navigation dock'}
          title={collapsed ? 'Expand navigation dock' : 'Compact navigation dock'}
          className={cn(
            'z-20 cursor-pointer rounded-lg border border-transparent p-1.5 text-[#B9AC98] transition-colors hover:border-[#E6CFA8]/[0.16] hover:bg-[#E6CFA8]/[0.06] hover:text-[#F4ECE0]',
            collapsed && 'p-1',
          )}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <div className={cn('flex-1 overflow-y-auto', collapsed ? 'px-1.5 py-3' : 'px-3 py-4')}>
        {!collapsed && (
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#948777]">
              Workspace
            </p>
            <span className="font-mono text-[8px] uppercase tracking-wider text-[#746958]">
              {NAV_ITEMS.length} modules
            </span>
          </div>
        )}
        <WorkspaceNavGrid
          activeRoute={activeRoute}
          counters={counters}
          compact={collapsed}
          peekedItemId={peek?.item.id}
          onSelect={setActiveRoute}
          onPeek={showPeek}
          onPeekClose={() => setPeek(null)}
        />
      </div>

      <div
        className={cn(
          'grid shrink-0 border-t border-[#E6CFA8]/[0.12]',
          collapsed ? 'grid-cols-2 gap-1 p-1.5' : 'grid-cols-2 gap-2 p-2.5',
        )}
      >
        <button
          type="button"
          onClick={() => setSurface('marketing')}
          aria-label="Open Marketing Site"
          title="Marketing Site"
          className={cn(
            'flex cursor-pointer items-center rounded-xl border border-[#E6CFA8]/[0.12] bg-[#211C17]/80 text-[#C8BDAA] transition-all hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D] hover:text-[#F4ECE0]',
            collapsed
              ? 'justify-center p-1.5'
              : 'min-h-[72px] flex-col items-start justify-between p-2.5 text-left',
          )}
        >
          {collapsed ? (
            <ExternalLink className="h-4 w-4" />
          ) : (
            <>
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E6CFA8]/[0.08] text-[#D8C39D]">
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
              <span className="flex w-full items-center justify-between gap-1 text-[9px] font-semibold">
                Marketing Site
                <ArrowUpRight className="h-3 w-3 shrink-0 text-[#948777]" />
              </span>
            </>
          )}
        </button>

        <div
          aria-label="Studio Sandbox Demo"
          title="Studio Sandbox - Demo"
          className={cn(
            'flex rounded-xl border border-[#E6CFA8]/[0.12] bg-[#E6CFA8]/[0.045] text-[#D8C39D]',
            collapsed ? 'items-center justify-center p-1.5' : 'min-h-[72px] flex-col justify-between p-2.5',
          )}
        >
          {collapsed ? (
            <Sparkles className="h-4 w-4" />
          ) : (
            <>
              <div className="flex w-full items-center justify-between gap-1">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D6B678]" />
                <Badge variant="demo" className="px-1.5 text-[8px]">
                  Demo
                </Badge>
              </div>
              <div>
                <p className="text-[9px] font-semibold leading-4 text-[#F4ECE0]">Studio Sandbox</p>
                <p className="text-[8px] leading-3 text-[#948777]">Local workspace</p>
              </div>
            </>
          )}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {peek && PeekIcon && (
            <motion.aside
              id={`workspace-nav-peek-${peek.item.id}`}
              role="tooltip"
              initial={{ opacity: 0, x: -6, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.98 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="pointer-events-none fixed z-[80] w-[248px] rounded-2xl border border-[#E6CFA8]/[0.16] bg-[#241E17]/[0.97] p-3.5 text-[#F4ECE0] shadow-[0_20px_56px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(230,207,168,0.08)] backdrop-blur-xl"
              style={{ left: peek.left, top: peek.top }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6CFA8]/[0.14] bg-[#E6CFA8]/[0.07] text-[#D8C39D]">
                    <PeekIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{peek.item.label}</p>
                    <p className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-wider text-[#948777]">
                      {peek.counter.value} {peek.counter.label}
                    </p>
                  </div>
                </div>
                <kbd className="shrink-0 rounded-md border border-[#E6CFA8]/[0.12] bg-[#161210] px-1.5 py-1 font-mono text-[8px] text-[#C8BDAA]">
                  {peek.item.shortcut}
                </kbd>
              </div>
              <p className="mt-3 text-[10px] leading-4 text-[#B9AC98]">{peek.item.description}</p>
              <div className="mt-3 border-t border-[#E6CFA8]/[0.1] pt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#8F826F]">
                Workspace module
              </div>
            </motion.aside>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </aside>
  );
}
