import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ExternalLink,
  PanelLeftClose,
  Settings,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { VellumLogo } from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  getNavCounters,
  SIDEBAR_NAV_ITEMS,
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
 * High-precision obsidian shell sidebar (#0d0f12) with compact live status & workspace toggle.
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
      left: Math.max(12, Math.min((dock?.right ?? tile.right) + 10, maxLeft)),
      top: Math.max(12, Math.min(tile.top - 6, window.innerHeight - 148)),
    });
  };

  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-white/[0.08] bg-[#100F18]/65 backdrop-blur-2xl transition-[width] duration-200 ease-out lg:flex',
        collapsed ? 'w-[68px]' : 'w-[244px]',
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          'relative flex h-14 shrink-0 items-center border-b border-white/[0.085]',
          collapsed ? 'justify-center px-2' : 'justify-between px-4',
        )}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => {
              setPeek(null);
              onToggleCollapse();
            }}
            aria-label="Expand Vellum navigation drawer"
            aria-expanded={false}
            title="Vellum OS · Expand sidebar"
            className="flex cursor-pointer items-center justify-center rounded p-1.5 transition-colors hover:bg-[#141821]"
          >
            <VellumLogo showWordmark={false} size="sm" />
          </button>
        ) : (
          <>
            <div className="flex min-w-0 items-center gap-2.5">
              <VellumLogo showWordmark={false} size="sm" />
              <span className="truncate font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F6F5F1]">
                Vellum
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPeek(null);
                onToggleCollapse();
              }}
              aria-label="Collapse navigation drawer"
              aria-expanded={true}
              title="Collapse sidebar"
              className="cursor-pointer rounded p-1.5 text-[#9EA3AE] transition-colors hover:bg-[#141821] hover:text-[#F6F5F1]"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Navigation Modules */}
      <div className={cn('flex-1 overflow-y-auto', collapsed ? 'px-2 py-4' : 'px-3 py-4')}>
        <WorkspaceNavGrid
          activeRoute={activeRoute}
          counters={counters}
          items={SIDEBAR_NAV_ITEMS}
          compact={collapsed}
          peekedItemId={peek?.item.id}
          onSelect={setActiveRoute}
          onPeek={collapsed ? showPeek : undefined}
          onPeekClose={() => setPeek(null)}
        />
      </div>

      {/* Compact Bottom Status & Workspace Toggle */}
      <div className="shrink-0 border-t border-white/[0.085] p-3 space-y-2">
        <div
          role="status"
          aria-label="Core Online, 12 milliseconds"
          title="Core Online · 12ms"
          className={cn(
            'flex items-center rounded-xl bg-white/[0.045] border border-white/[0.08]',
            collapsed ? 'h-8 justify-center gap-1 px-1' : 'justify-between px-3 py-1.5',
          )}
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            </span>
            {!collapsed && (
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#9EA3AE]">
                Core Online
              </span>
            )}
          </div>
          {!collapsed && (
            <span className="font-mono text-[10px] tabular-nums text-[#38BDF8]">12ms</span>
          )}
        </div>

        <div className={cn('flex items-center gap-1.5', collapsed ? 'flex-col' : 'justify-between')}>
          <button
            type="button"
            onClick={() => setActiveRoute('settings')}
            aria-label="Alex Studio account and workspace settings"
            title="Alex Studio · Settings"
            className={cn(
              'flex flex-1 cursor-pointer items-center gap-2.5 rounded p-1.5 text-left transition-colors hover:bg-[#141821]',
              collapsed && 'w-full justify-center',
            )}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#7C5CFF]/40 bg-[#7C5CFF]/15 font-mono text-[11px] font-bold text-[#F6F5F1]">
              AS
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#F6F5F1]">Alex Studio</p>
                <p className="truncate font-mono text-[10px] text-[#5C626E]">STUDIO</p>
              </div>
            )}
            {!collapsed && <Settings className="h-3.5 w-3.5 shrink-0 text-[#5C626E]" />}
          </button>

          <button
            type="button"
            onClick={() => setSurface('marketing')}
            aria-label="Open Marketing Site"
            title="Switch to Landing Page"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] text-[#B4B2BE] transition-colors hover:bg-white/[0.1] hover:text-[#F8F7F4]"
          >
            {collapsed ? <ExternalLink className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Collapsed Sidebar Hover Peek */}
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
              className="pointer-events-none fixed z-[80] w-[248px] rounded border border-white/[0.12] bg-[#0F1116] p-3.5 text-[#F6F5F1] shadow-2xl"
              style={{ left: peek.left, top: peek.top }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/[0.1] bg-[#141821] text-[#7C5CFF]">
                    <PeekIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{peek.item.label}</p>
                    <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-wider text-[#38BDF8] tabular-nums">
                      {peek.counter.value} {peek.counter.label}
                    </p>
                  </div>
                </div>
                <kbd className="shrink-0 rounded border border-white/[0.1] bg-[#07080A] px-1.5 py-0.5 font-mono text-[9px] text-[#9EA3AE]">
                  {peek.item.shortcut}
                </kbd>
              </div>
              <p className="mt-2.5 text-[11px] leading-4 text-[#9EA3AE]">{peek.item.description}</p>
            </motion.aside>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </aside>
  );
}
