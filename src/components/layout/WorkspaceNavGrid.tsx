import { cn } from '@/lib/cn';
import type { NavRoute } from '@/app/workspaceTypes';
import { NAV_ITEMS, type NavCounter, type NavCounters, type NavItemConfig } from './navConfig';
import { StarBorder } from '@/components/ui';
import LineSidebar from './LineSidebar';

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
                      'group relative flex h-9 w-full cursor-pointer items-center justify-center rounded-xl border transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C6CF6]',
                      isActive
                        ? 'border-white/20 bg-gradient-to-r from-[#7C6CF6] to-[#F39C6B] text-white shadow-[0_6px_18px_rgba(124,108,246,0.35)]'
                        : 'border-transparent bg-transparent text-[#9896A6] hover:bg-white/[0.07] hover:text-[#F8F7F4]',
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive ? 'text-white' : 'text-[#9896A6] group-hover:text-[#F8F7F4]',
                      )}
                      aria-hidden="true"
                    />
                    {showCounter && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#F39C6B]"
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
    <LineSidebar
      items={items.map((item) => item.label)}
      accentColor="#A855F7"
      textColor="#9896A6"
      markerColor="#7C5CFF"
      showIndex
      showMarker
      proximityRadius={72}
      maxShift={18}
      falloff="smooth"
      markerLength={34}
      itemGap={14}
      fontSize={1.1}
      smoothing={100}
      defaultActive={items.findIndex((item) => item.id === activeRoute)}
      onItemClick={(index) => onSelect(items[index].id)}
      className="px-1"
    />
  );
}
