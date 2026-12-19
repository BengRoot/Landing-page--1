import { cn } from '@/lib/cn';
import type { NavRoute } from '@/app/workspaceTypes';
import { NAV_ITEMS, type NavCounter, type NavCounters, type NavItemConfig } from './navConfig';

interface WorkspaceNavGridProps {
  activeRoute: NavRoute;
  counters: NavCounters;
  compact?: boolean;
  peekedItemId?: NavRoute | null;
  onSelect: (route: NavRoute) => void;
  onPeek?: (element: HTMLButtonElement, item: NavItemConfig, counter: NavCounter) => void;
  onPeekClose?: () => void;
}

/**
 * Shared bento navigation tiles for the desktop dock and mobile navigation dialog.
 */
export function WorkspaceNavGrid({
  activeRoute,
  counters,
  compact = false,
  peekedItemId,
  onSelect,
  onPeek,
  onPeekClose,
}: WorkspaceNavGridProps) {
  return (
    <nav
      aria-label="Workspace navigation"
      className={cn('grid', compact ? 'grid-cols-1 gap-1.5' : 'grid-cols-2 gap-2')}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const counter = counters[item.id];
        const isActive = activeRoute === item.id;
        const isFeatureTile = item.id === 'dashboard' || item.id === 'assistant';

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
            aria-describedby={peekedItemId === item.id ? `workspace-nav-peek-${item.id}` : undefined}
            title={compact ? `${item.label} · ${item.shortcut}` : undefined}
            className={cn(
              'group relative flex cursor-pointer overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA8]',
              compact
                ? 'h-[56px] w-full flex-col items-center justify-center gap-1 border px-1'
                : cn(
                    'items-stretch p-2.5',
                    isFeatureTile ? 'col-span-2 min-h-[74px]' : 'min-h-[82px]',
                  ),
              isActive
                ? 'border-[#E6CFA8] bg-[#E6CFA8] text-[#161210] shadow-[0_8px_24px_rgba(230,207,168,0.12),inset_0_1px_0_rgba(255,255,255,0.35)]'
                : 'border-[#E6CFA8]/[0.12] bg-[#211C17]/80 text-[#F4ECE0] hover:-translate-y-0.5 hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D] hover:shadow-[0_10px_24px_rgba(0,0,0,0.2)]',
            )}
          >
            {compact ? (
              <>
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-colors',
                    isActive ? 'text-[#161210]' : 'text-[#C8BDAA] group-hover:text-[#E6CFA8]',
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    'font-mono text-[8px] tabular-nums',
                    isActive ? 'text-[#594A36]' : 'text-[#948777]',
                  )}
                  aria-hidden="true"
                >
                  {counter.value}
                </span>
              </>
            ) : (
              <div className="flex min-w-0 flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors',
                      isActive
                        ? 'border-[#161210]/[0.08] bg-[#161210]/[0.08] text-[#161210]'
                        : 'border-[#E6CFA8]/[0.1] bg-[#E6CFA8]/[0.045] text-[#D8C39D] group-hover:bg-[#E6CFA8]/[0.09]',
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 font-mono text-[8px] tabular-nums',
                      isActive
                        ? 'border-[#161210]/[0.1] bg-[#161210]/[0.07] text-[#594A36]'
                        : 'border-[#E6CFA8]/[0.12] bg-[#161210]/50 text-[#C8B99F]',
                    )}
                    title={`${counter.value} ${counter.label}`}
                  >
                    {counter.value}
                    <span className={cn('hidden xl:inline', isFeatureTile && 'lg:inline')}>
                      {counter.label}
                    </span>
                  </span>
                </div>
                <div className="flex min-w-0 items-center justify-between gap-1.5">
                  <span
                    className={cn(
                      'min-w-0 truncate text-[10px] font-semibold leading-4 sm:text-[11px]',
                      isActive ? 'text-[#161210]' : 'text-[#F4ECE0]',
                    )}
                  >
                    {item.label}
                  </span>
                  <kbd
                    className={cn(
                      'shrink-0 rounded border px-1 py-0.5 font-mono text-[8px] leading-none',
                      isActive
                        ? 'border-[#161210]/[0.1] bg-[#161210]/[0.06] text-[#594A36]'
                        : 'border-[#E6CFA8]/[0.12] bg-[#161210]/45 text-[#AFA28D]',
                    )}
                    aria-hidden="true"
                  >
                    {item.shortcut}
                  </kbd>
                </div>
                {isFeatureTile && (
                  <p
                    className={cn(
                      'truncate text-[9px] leading-3',
                      isActive ? 'text-[#594A36]' : 'text-[#948777]',
                    )}
                  >
                    {item.description}
                  </p>
                )}
              </div>
            )}
          </button>
        );
      })}
    </nav>
  );
}
