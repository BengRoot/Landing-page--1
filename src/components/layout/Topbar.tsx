import { Menu, Search } from 'lucide-react';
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
 * Sticky top utility bar with search trigger, demo status badge, notifications, and profile menu.
 */
export function Topbar({ onOpenMobileNav, onOpenCommandPalette }: TopbarProps) {
  const { activeRoute } = useWorkspace();
  const currentNav = NAV_ITEMS.find((n) => n.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[#E6CFA8]/[0.1] bg-[#1D1814]/95 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden -ml-2 inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#E6CFA8]/[0.14] bg-[#E6CFA8]/[0.045] px-3 text-[#C8BDAA] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#E6CFA8]/[0.24] hover:bg-[#E6CFA8]/[0.08] hover:text-[#F4ECE0]"
        >
          <Menu className="h-4 w-4" />
          <span className="text-xs font-medium">Menu</span>
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B] hidden sm:inline">
            Nexa //
          </span>
          <h1 className="text-sm font-semibold text-[#F4ECE0] truncate font-display">
            {currentNav.label}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-9 cursor-pointer items-center gap-2.5 rounded-xl border border-[#E6CFA8]/[0.12] bg-[#241E17] px-2.5 text-xs text-[#B9AC98] shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] transition-all hover:border-[#E6CFA8]/[0.24] hover:bg-[#2D251D] hover:text-[#F4ECE0] sm:px-3"
          aria-label="Open search and command palette"
        >
          <Search className="h-3.5 w-3.5 text-[#948777]" />
          <span className="hidden md:inline">Search workspace...</span>
          <kbd className="hidden rounded border border-[#E6CFA8]/[0.12] bg-[#2D251D] px-1.5 py-0.5 font-mono text-[9px] text-[#948777] sm:inline">
            Ctrl K
          </kbd>
        </button>

        <Badge
          variant="demo"
          title="Simulated local data & AI outputs for portfolio preview"
          className="hidden sm:inline-flex"
        >
          Demo Mode
        </Badge>

        <NotificationPopover />
        <ProfileMenu />
      </div>
    </header>
  );
}
