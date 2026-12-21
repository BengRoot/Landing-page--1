import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { NavRoute } from '@/app/workspaceTypes';
import { NAV_ITEMS, type NavCounter, type NavCounters, type NavItemConfig } from './navConfig';
import { StarBorder } from '@/components/ui';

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
 * High-precision sidebar navigation with clean hairlines and actionable-only counters.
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
              className="space-y-0.5 border-t border-white/[0.06] pt-1.5 first:border-t-0 first:pt-0"
            >
              {groupItems.map((item) => {
                const Icon = item.icon;
                const counter = counters[item.id];
                const isActive = activeRoute === item.id;
                const showCounter = item.id === 'tasks' && counter.value > 0;

                return (
                  <StarBorder
                    key={item.id}
                    className="w-full"
                    color="#9E87FF"
                    trailColor="#86B9D5"
                    radius={8}
                    clickPulse
                  >
                  <button
                    id={`workspace-nav-${item.id}`}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    onMouseEnter={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onMouseLeave={onPeekClose}
                    onFocus={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onBlur={onPeekClose}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={
                      showCounter
                        ? `${item.label}: ${counter.value} ${counter.label}`
                        : item.label
                    }
                    aria-describedby={
                      peekedItemId === item.id ? `workspace-nav-peek-${item.id}` : undefined
                    }
                    title={`${item.label} · ${item.shortcut}`}
                    className={cn(
                      'group relative flex h-9 w-full cursor-pointer items-center justify-center rounded border border-transparent transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]',
                      isActive
                        ? 'border-white/[0.1] bg-[#141821] text-[#F6F5F1]'
                        : 'border-transparent bg-transparent text-[#9EA3AE] hover:bg-[#141821] hover:text-[#F6F5F1]',
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r bg-[#7C5CFF]"
                      />
                    )}
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive ? 'text-[#9E87FF]' : 'text-[#9EA3AE] group-hover:text-[#F6F5F1]',
                      )}
                      aria-hidden="true"
                    />
                    {showCounter && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                      />
                    )}
                  </button>
                  </StarBorder>
                );
              })}
            </div>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Workspace navigation" className="space-y-5">
      {GROUPS.map((group) => {
        const groupItems = items.filter((item) => item.group === group.id);
        if (groupItems.length === 0) return null;
        return (
          <div key={group.id} className="space-y-1">
            <p className="px-2.5 pb-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#646B78]">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {groupItems.map((item) => {
                const Icon = item.icon;
                const counter = counters[item.id];
                const isActive = activeRoute === item.id;
                const showCounter = item.id === 'tasks' && counter.value > 0;

                return (
                  <StarBorder
                    key={item.id}
                    className="w-full"
                    color="#9E87FF"
                    trailColor="#86B9D5"
                    radius={8}
                    clickPulse
                  >
                  <button
                    id={`workspace-nav-${item.id}`}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    onMouseEnter={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onMouseLeave={onPeekClose}
                    onFocus={(event) => onPeek?.(event.currentTarget, item, counter)}
                    onBlur={onPeekClose}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={
                      showCounter
                        ? `${item.label}: ${counter.value} ${counter.label}`
                        : item.label
                    }
                    aria-describedby={
                      peekedItemId === item.id ? `workspace-nav-peek-${item.id}` : undefined
                    }
                    className={cn(
                      'group relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded border border-transparent px-2.5 py-2 text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]',
                      isActive
                        ? 'border-white/[0.1] bg-[#141821] text-[#F6F5F1]'
                        : 'border-transparent bg-transparent text-[#9EA3AE] hover:bg-[#141821] hover:text-[#F6F5F1]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cv-active-nav-rail"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r bg-[#7C5CFF]"
                      />
                    )}

                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0 transition-colors',
                          isActive ? 'text-[#9E87FF]' : 'text-[#9EA3AE] group-hover:text-[#F6F5F1]',
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          'truncate text-xs font-medium tracking-tight',
                          isActive ? 'text-[#F6F5F1]' : 'text-[#9EA3AE] group-hover:text-[#F6F5F1]',
                        )}
                      >
                        {item.label}
                      </span>
                    </div>

                    {showCounter && (
                      <span
                        className={cn(
                          'rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums',
                          isActive
                            ? 'bg-[#0F1116] text-[#38BDF8]'
                            : 'bg-white/[0.04] text-[#9EA3AE]',
                        )}
                      >
                        {counter.value}
                      </span>
                    )}
                  </button>
                  </StarBorder>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
