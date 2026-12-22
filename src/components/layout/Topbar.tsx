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
 * Luminous frosted glass topbar with pill search and circular glass utility controls.
 */
export function Topbar({ onOpenMobileNav, onOpenCommandPalette }: TopbarProps) {
  const { activeRoute, compactDensity, setCompactDensity } = useWorkspace();
  const currentNav = NAV_ITEMS.find((n) => n.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#100F18]/50 px-4 backdrop-blur-2xl sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden -ml-1 inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-3 text-[#F8F7F4] transition-colors hover:bg-white/[0.1]"
        >
          <Menu className="h-4 w-4" />
          <span className="text-xs font-medium">Menu</span>
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#9896A6] sm:inline">
            VELLUM
          </span>
          <span className="hidden font-mono text-[10px] text-[#6E6C7C] sm:inline" aria-hidden="true">
            /
          </span>
          <h1 className="truncate font-display text-sm font-bold tracking-tight text-[#F8F7F4]">
            {currentNav.label}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.05] px-3.5 text-xs text-[#B4B2BE] backdrop-blur-md transition-colors hover:border-white/[0.2] hover:bg-white/[0.09] hover:text-[#F8F7F4] sm:w-64 sm:justify-between"
          aria-label="Open search and command palette"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[#B4B2BE]" />
            <span className="hidden md:inline">Search...</span>
          </span>
          <kbd className="hidden rounded-full border border-white/[0.12] bg-black/30 px-2 py-0.5 font-mono text-[9px] text-[#B4B2BE] sm:inline">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => setCompactDensity(!compactDensity)}
          title={compactDensity ? 'Switch to standard density' : 'Switch to compact density'}
          aria-label="Toggle workspace density"
          className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#B4B2BE] backdrop-blur-md transition-colors hover:bg-white/[0.1] hover:text-[#F8F7F4] xl:inline-flex"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>

        <Badge
          variant="demo"
          title="Simulated local data & AI outputs for portfolio preview"
          className="hidden sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F39C6B]" />
          Demo Mode
        </Badge>

        <NotificationPopover />
        <ProfileMenu />
      </div>
    </header>
  );
}
