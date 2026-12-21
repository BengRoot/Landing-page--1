import { Menu, Search, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { NAV_ITEMS } from './navConfig';
import { NotificationPopover } from './NotificationPopover';
import { ProfileMenu } from './ProfileMenu';

interface TopbarProps {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileNav: () => void;
  onOpenCommandPalette: () => void;
}

/**
 * CARBON VELOCITY sticky top control bar with breadcrumbs, command search, live telemetry badge, notifications, and workspace controls.
 */
export function Topbar({
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileNav,
  onOpenCommandPalette,
}: TopbarProps) {
  const { activeRoute, compactDensity, setCompactDensity } = useWorkspace();
  const currentNav = NAV_ITEMS.find((n) => n.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-11 w-full items-center justify-between gap-3 border-b border-[#747982]/22 bg-[#0A0A0A]/92 px-3 backdrop-blur-xl">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="-ml-1 inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] px-2.5 text-[#D8CCB9] transition-colors hover:border-[#747982]/55 hover:bg-[#0E0E0E] hover:text-[#F5F5F2] lg:hidden"
        >
          <Menu className="h-4 w-4" />
          <span className="hidden text-xs font-medium sm:inline">Menu</span>
        </button>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand workspace navigation' : 'Collapse workspace navigation'}
          title={sidebarCollapsed ? 'Expand workspace navigation' : 'Collapse workspace navigation'}
          className="hidden shrink-0 cursor-pointer rounded-md transition-opacity hover:opacity-80 lg:inline-flex"
        >
          <VellumLogo showWordmark={false} size="md" />
        </button>
        <VellumLogo showWordmark={false} size="md" className="shrink-0 lg:hidden" />
        <span className="ml-6 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7AC] sm:inline">
          VELLUM
        </span>
        <span className="hidden font-mono text-[10px] text-[#747982] sm:inline">//</span>
        <h1 className="min-w-0 truncate font-display text-xs font-bold tracking-tight text-[#F5F5F2] sm:text-sm">
            {currentNav.label}
        </h1>
      </div>

      {/* Right Control Cluster */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-7 cursor-pointer items-center gap-1.5 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] px-2 text-xs text-[#A5A7AC] transition-all hover:border-[#747982]/55 hover:bg-[#0E0E0E] hover:text-[#F5F5F2]"
          aria-label="Open search and command palette"
        >
          <Search className="h-3.5 w-3.5 text-[#A5A7AC]" />
          <span className="hidden lg:inline">Search workspace...</span>
          <kbd className="hidden rounded border border-[#747982]/30 bg-[#0E0E0E] px-1 py-0.5 font-mono text-[9px] text-[#D8CCB9] md:inline">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => setCompactDensity(!compactDensity)}
          title={compactDensity ? 'Switch to standard density' : 'Switch to compact density'}
          aria-label="Toggle workspace density"
          className="hidden h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-lg border border-[#747982]/25 bg-[#0A0A0A] text-[#A5A7AC] transition-colors hover:border-[#747982]/50 hover:bg-[#0E0E0E] hover:text-[#F5F5F2] sm:inline-flex"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>

        <Badge
          variant="demo"
          title="Demo mode"
          className="hidden gap-1 px-[5px] text-[10px] md:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#78B89A]" />
          DEMO MODE
        </Badge>

        <NotificationPopover />
        <ProfileMenu />
      </div>
    </header>
  );
}
