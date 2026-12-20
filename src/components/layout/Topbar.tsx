import { Menu, Search, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge } from '@/components/ui';
import { NAV_ITEMS } from './navConfig';
import { NotificationPopover } from './NotificationPopover';
import { ProfileMenu } from './ProfileMenu';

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
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 inset-y-1 z-0">
        <svg
          focusable="false"
          className="h-full w-full"
          viewBox="0 0 1000 48"
          preserveAspectRatio="none"
        >
          <path
            d="M12 0H988L1000 12V36L988 48H12L0 36V12L12 0Z"
            fill="none"
            stroke="#747982"
            strokeOpacity="0.65"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M15 2H985L998 15V33L985 46H15L2 33V15L15 2Z"
            fill="none"
            stroke="#747982"
            strokeOpacity="0.3"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M4 17L13 8M987 8L996 17M4 31L13 40M987 40L996 31"
            fill="none"
            stroke="#747982"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="relative z-10 flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden -ml-1 inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] px-3 text-[#D8CCB9] transition-colors hover:border-[#747982]/55 hover:bg-[#0E0E0E] hover:text-[#F5F5F2]"
        >
          <Menu className="h-4 w-4" />
          <span className="text-xs font-medium">Menu</span>
        </button>

        {/* Breadcrumbs & Context-Aware Page Title */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#747982]">
            NEXA
          </span>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] text-[#747982]">
            //
          </span>
          <h1 className="text-sm font-bold text-[#F5F5F2] truncate font-display tracking-tight">
            {activeRoute === 'dashboard' ? 'Dashboard' : currentNav.label}
          </h1>
        </div>
      </div>

      {/* Right Control Cluster */}
      <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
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
          className="hidden xl:inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#747982]/25 bg-[#0A0A0A] text-[#A5A7AC] transition-colors hover:border-[#747982]/50 hover:bg-[#0E0E0E] hover:text-[#F5F5F2]"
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
    </header>
  );
}
