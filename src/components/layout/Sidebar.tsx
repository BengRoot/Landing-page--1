import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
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
 * CARBON VELOCITY obsidian-black performance sidebar with racing-red active illumination.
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
    const width = 256;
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
        'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#747982]/22 bg-[#0A0A0A] transition-[width] duration-200 ease-out lg:flex',
        collapsed ? 'w-[70px]' : 'w-[256px]',
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          'relative flex h-14 shrink-0 items-center border-b border-[#747982]/20',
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
            aria-label="Expand Nexa OS navigation drawer"
            aria-expanded={false}
            title="V. Nexa OS · Expand navigation drawer"
            className="flex cursor-pointer flex-col items-center gap-0.5 rounded-lg border border-transparent p-1.5 transition-colors hover:border-[#747982]/30 hover:bg-[#191D26]"
          >
            <VellumLogo showWordmark={false} size="sm" />
            <span className="font-mono text-[7px] font-semibold uppercase leading-[8px] tracking-[0.08em] text-[#A5A7AC]">
              Nexa OS
            </span>
          </button>
        ) : (
          <>
            <div className="flex min-w-0 items-center gap-2.5">
              <VellumLogo showWordmark={false} size="sm" />
              <span className="truncate font-display text-xs font-bold uppercase tracking-[0.12em] text-[#F5F5F2]">
                Nexa OS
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
              title="Collapse navigation drawer"
              className="cursor-pointer rounded-lg border border-transparent p-1.5 text-[#A5A7AC] transition-colors hover:border-[#747982]/30 hover:bg-[#191D26] hover:text-[#F5F5F2]"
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

      {/* Telemetry Status & Account Footer */}
      <div className="shrink-0 border-t border-[#747982]/20 p-3 space-y-2">
        <div
          role="status"
          aria-label="Core Online, 12 milliseconds"
          title="CORE ONLINE · 12ms"
          className={cn(
            'carbon-weave flex items-center rounded-lg border border-[#747982]/25 bg-[#0A0A0A]',
            collapsed ? 'h-8 justify-center gap-1.5 px-1' : 'justify-between px-3 py-2',
          )}
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#78B89A] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#78B89A]" />
            </span>
            {!collapsed && (
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#D8CCB9]">
                Core Online
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] text-[#86B9D5]">12ms</span>
        </div>

        <div className={cn('flex items-center gap-2', collapsed ? 'flex-col' : 'justify-between')}>
          <button
            type="button"
            onClick={() => setActiveRoute('settings')}
            aria-label="Alex Studio account and workspace settings"
            title="Alex Studio · Account & Workspace Settings"
            className={cn(
              'flex flex-1 cursor-pointer items-center gap-2.5 rounded-lg border border-[#747982]/20 bg-[#0A0A0A] p-2 text-left transition-colors hover:border-[#747982]/45 hover:bg-[#0E0E0E]',
              collapsed && 'w-full justify-center',
            )}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E8DFC8]/40 bg-[#E8DFC8]/15 font-mono text-[11px] font-bold text-[#F5F5F2]">
              AS
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#F5F5F2]">Alex Studio</p>
                <p className="truncate font-mono text-[10px] text-[#A5A7AC]">PRO · GT3-SPEC</p>
              </div>
            )}
            {!collapsed && <Settings className="h-3.5 w-3.5 shrink-0 text-[#747982]" />}
          </button>

          <button
            type="button"
            onClick={() => setSurface('marketing')}
            aria-label="Back to Marketing Site"
            title="Back to Marketing Site"
            className={cn(
              'flex h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#747982]/20 bg-[#0A0A0A] text-[#A5A7AC] transition-colors hover:border-[#747982]/45 hover:bg-[#0E0E0E] hover:text-[#F5F5F2]',
              collapsed ? 'w-[42px]' : 'px-3',
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            {!collapsed && <span className="text-xs font-medium">Back to Marketing</span>}
          </button>
        </div>
      </div>

      {/* Tooltip / Telemetry Peek */}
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
              className="pointer-events-none fixed z-[80] w-[256px] rounded-xl border border-[#747982]/35 bg-[#0A0A0A]/98 p-3.5 text-[#F5F5F2] shadow-[0_20px_56px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(240,242,244,0.06)] backdrop-blur-md"
              style={{ left: peek.left, top: peek.top }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8DFC8]/35 bg-[#E8DFC8]/12 text-[#E8DFC8]">
                    <PeekIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{peek.item.label}</p>
                    <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-wider text-[#86B9D5]">
                      {peek.counter.value} {peek.counter.label}
                    </p>
                  </div>
                </div>
                <kbd className="shrink-0 rounded border border-[#747982]/30 bg-[#0E0E0E] px-1.5 py-0.5 font-mono text-[9px] text-[#D8CCB9]">
                  {peek.item.shortcut}
                </kbd>
              </div>
              <p className="mt-2.5 text-[11px] leading-4 text-[#A5A7AC]">{peek.item.description}</p>
            </motion.aside>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </aside>
  );
}
