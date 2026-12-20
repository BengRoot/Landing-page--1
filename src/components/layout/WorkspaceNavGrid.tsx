import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { NavRoute } from '@/app/workspaceTypes';
import { NAV_ITEMS, type NavCounter, type NavCounters, type NavItemConfig } from './navConfig';

interface WorkspaceNavGridProps {
  activeRoute: NavRoute;
  counters: NavCounters;
  items?: NavItemConfig[];
  compact?: boolean;
  peekedItemId?: NavRoute | null;
  onSelect: (route: NavRoute) => void;
  onPeek?: (element: HTMLButtonElement, item: NavItemConfig, counter: NavCounter) => void;
  onPeekClose?: () => void;
}

const GROUPS: Array<{ id: NavItemConfig['group']; label: string }> = [
  { id: 'command', label: 'Command' },
  { id: 'intelligence', label: 'Intelligence' },
  { id: 'operations', label: 'Operations' },
];

/**
 * CARBON VELOCITY precision-aligned navigation list with racing-red active illumination.
 */
export function WorkspaceNavGrid({
  activeRoute,
  counters,
  items = NAV_ITEMS,
  compact = false,
  peekedItemId,
  onSelect,
  onPeek,
  onPeekClose,
}: WorkspaceNavGridProps) {
  if (compact) {
    return (
      <nav aria-label="Workspace navigation" className="flex flex-col gap-1.5">
        {GROUPS.map((group) => {
          const groupItems = items.filter((item) => item.group === group.id);
          if (groupItems.length === 0) return null;
          return (
            <div
              key={group.id}
              className="space-y-0.5 border-t border-[#747982]/20 pt-1.5 first:border-t-0 first:pt-0"
            >
              {groupItems.map((item) => {
                const Icon = item.icon;
                const counter = counters[item.id];
                const isActive = activeRoute === item.id;

                return (
                  <button
                    key={item.id}
                    id={`workspace-nav-${item.id}`}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    onMouseEnter={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onMouseLeave={onPeekClose}
                    onFocus={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onBlur={onPeekClose}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={`${item.label}: ${counter.value} ${counter.label}`}
                    aria-describedby={
                      peekedItemId === item.id ? `workspace-nav-peek-${item.id}` : undefined
                    }
                    title={`${item.label} · ${item.shortcut}`}
                    className={cn(
                      'group relative flex h-9 w-full cursor-pointer items-center justify-between gap-1 rounded-lg border px-1.5 text-left transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8DFC8]',
                      isActive
                        ? 'border-[#E8DFC8]/55 bg-[#0E0E0E] text-[#F5F5F2] shadow-[0_0_20px_rgba(232,223,200,0.16)]'
                        : 'border-transparent bg-transparent text-[#A5A7AC] hover:border-[#747982]/25 hover:bg-[#0A0A0A] hover:text-[#F5F5F2]',
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#E8DFC8] shadow-[0_0_10px_#E8DFC8]"
                      />
                    )}
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive ? 'text-[#E8DFC8]' : 'text-[#A5A7AC] group-hover:text-[#F5F5F2]',
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'min-w-[14px] shrink-0 rounded px-0.5 text-right font-mono text-[9px] leading-4 tabular-nums',
                        isActive
                          ? 'bg-[#191D26] text-[#F5F5F2]'
                          : 'text-[#747982] group-hover:text-[#A5A7AC]',
                      )}
                    >
                      {counter.value}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Workspace navigation" className="space-y-4">
      {GROUPS.map((group) => {
        const groupItems = items.filter((item) => item.group === group.id);
        if (groupItems.length === 0) return null;
        return (
          <div key={group.id} className="space-y-1">
            <p className="px-2.5 pb-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#747982]">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {groupItems.map((item) => {
                const Icon = item.icon;
                const counter = counters[item.id];
                const isActive = activeRoute === item.id;

                return (
                  <button
                    key={item.id}
                    id={`workspace-nav-${item.id}`}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    onMouseEnter={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onMouseLeave={onPeekClose}
                    onFocus={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onBlur={onPeekClose}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={`${item.label}: ${counter.value} ${counter.label}`}
                    aria-describedby={
                      peekedItemId === item.id ? `workspace-nav-peek-${item.id}` : undefined
                    }
                    className={cn(
                      'group relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8DFC8]',
                      isActive
                        ? 'border-[#747982]/35 bg-[#0E0E0E] text-[#F5F5F2] shadow-[inset_0_1px_0_rgba(240,242,244,0.06),0_6px_20px_rgba(0,0,0,0.4)]'
                        : 'border-transparent bg-transparent text-[#D8CCB9] hover:border-[#747982]/20 hover:bg-[#0A0A0A] hover:text-[#F5F5F2]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cv-active-nav-rail"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-[#E8DFC8] shadow-[0_0_12px_rgba(232,223,200,0.8)]"
                      />
                    )}

                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors',
                          isActive
                            ? 'border-[#E8DFC8]/40 bg-[#E8DFC8]/15 text-[#E8DFC8]'
                            : 'border-[#747982]/20 bg-[#0A0A0A] text-[#A5A7AC] group-hover:border-[#747982]/40 group-hover:text-[#F5F5F2]',
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={cn(
                            'block truncate text-xs font-semibold tracking-tight',
                            isActive ? 'text-[#F5F5F2]' : 'text-[#D8CCB9] group-hover:text-[#F5F5F2]',
                          )}
                        >
                          {item.label}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={cn(
                          'rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums',
                          isActive
                            ? 'bg-[#191D26] text-[#F5F5F2]'
                            : 'text-[#747982] group-hover:text-[#A5A7AC]',
                        )}
                      >
                        {counter.value}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
