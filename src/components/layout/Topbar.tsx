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
 * High-precision obsidian shell topbar (#0A0C10) with 1px hairline separation.
 */
export function Topbar({ onOpenMobileNav, onOpenCommandPalette }: TopbarProps) {
  const { activeRoute, compactDensity, setCompactDensity } = useWorkspace();
  const currentNav = NAV_ITEMS.find((n) => n.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-white/[0.085] bg-[#0A0C10]/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden -ml-1 inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded border border-white/[0.1] bg-[#0F1116] px-2.5 text-[#F6F5F1] transition-colors hover:bg-[#141821]"
        >
          <Menu className="h-4 w-4" />
          <span className="text-xs font-medium">Menu</span>
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C626E] sm:inline">
            VELLUM
          </span>
          <span className="hidden font-mono text-[10px] text-[#5C626E] sm:inline" aria-hidden="true">
            //
          </span>
          <h1 className="truncate font-display text-sm font-semibold tracking-tight text-[#F6F5F1]">
            {currentNav.label}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-8 cursor-pointer items-center gap-2.5 rounded border border-white/[0.1] bg-[#0F1116] px-2.5 text-xs text-[#9EA3AE] transition-colors hover:border-white/[0.18] hover:bg-[#141821] hover:text-[#F6F5F1] sm:px-3"
          aria-label="Open search and command palette"
        >
          <Search className="h-3.5 w-3.5 text-[#9EA3AE]" />
          <span className="hidden md:inline">Search workspace...</span>
          <kbd className="hidden rounded border border-white/[0.1] bg-[#07080A] px-1.5 py-0.5 font-mono text-[9px] text-[#9EA3AE] sm:inline">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => setCompactDensity(!compactDensity)}
          title={compactDensity ? 'Switch to standard density' : 'Switch to compact density'}
          aria-label="Toggle workspace density"
          className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/[0.085] bg-[#0F1116] text-[#9EA3AE] transition-colors hover:bg-[#141821] hover:text-[#F6F5F1] xl:inline-flex"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>

        <Badge
          variant="demo"
          title="Simulated local data & AI outputs for portfolio preview"
          className="hidden sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
          Demo Mode
        </Badge>

        <NotificationPopover />
        <ProfileMenu />
      </div>
    </header>
  );
}
