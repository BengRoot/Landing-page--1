import { Menu, Search, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge } from '@/components/ui';
import { NAV_ITEMS } from './navConfig';
import { NotificationPopover } from './NotificationPopover';
import { ProfileMenu } from './ProfileMenu';
import './Topbar.css';

interface TopbarProps {
  onOpenMobileNav: () => void;
  onOpenCommandPalette: () => void;
}

/**
 * CARBON VELOCITY sticky top control bar with breadcrumbs, command search, live telemetry badge, notifications, and workspace controls.
 */
export function Topbar({ onOpenMobileNav, onOpenCommandPalette }: TopbarProps) {
  const { activeRoute, compactDensity, setCompactDensity } = useWorkspace();
  const currentNav = NAV_ITEMS.find((n) => n.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[#747982]/22 bg-[#0A0A0A]/92 px-4 backdrop-blur-xl sm:px-6">
      <div className="topbar-frame flex h-10 w-full min-w-0 items-center justify-between gap-2 px-2.5 sm:px-3">
        <span className="topbar-frame__detail topbar-frame__detail--left" aria-hidden="true" />
        <span className="topbar-frame__detail topbar-frame__detail--right" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="lg:hidden -ml-1 inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] px-3 text-[#D8CCB9] transition-colors hover:border-[#747982]/55 hover:bg-[#0E0E0E] hover:text-[#F5F5F2]"
          >
            <Menu className="h-4 w-4" />
            <span className="text-xs font-medium">Menu</span>
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#747982] sm:inline">
              NEXA
            </span>
            <span className="hidden font-mono text-[10px] text-[#747982] sm:inline" aria-hidden="true">
              //
            </span>
            <h1 className="truncate font-display text-sm font-bold tracking-tight text-[#F5F5F2]">
              {currentNav.id === 'dashboard' ? 'Dashboard' : currentNav.label}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex h-9 cursor-pointer items-center gap-2.5 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] px-2.5 text-xs text-[#A5A7AC] transition-all hover:border-[#747982]/55 hover:bg-[#0E0E0E] hover:text-[#F5F5F2] sm:px-3"
            aria-label="Open search and command palette"
          >
            <Search className="h-3.5 w-3.5 text-[#A5A7AC]" />
            <span className="hidden md:inline">Search workspace...</span>
            <kbd className="hidden rounded border border-[#747982]/30 bg-[#0E0E0E] px-1.5 py-0.5 font-mono text-[9px] text-[#D8CCB9] sm:inline">
              Ctrl + K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setCompactDensity(!compactDensity)}
            title={compactDensity ? 'Switch to standard density' : 'Switch to compact density'}
            aria-label="Toggle workspace density"
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#747982]/25 bg-[#0A0A0A] text-[#A5A7AC] transition-colors hover:border-[#747982]/50 hover:bg-[#0E0E0E] hover:text-[#F5F5F2] xl:inline-flex"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>

          <Badge
            variant="demo"
            title="Simulated local data & AI outputs for portfolio preview"
            className="hidden sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#78B89A]" />
            DEMO MODE
          </Badge>

          <NotificationPopover />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
