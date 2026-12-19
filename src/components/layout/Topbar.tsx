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
    <header className="sticky top-0 z-30 h-14 bg-[#07080A]/85 backdrop-blur-md border-b border-white/[0.085] px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-2 rounded-lg text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.06] cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C626E] hidden sm:inline">
            Nexa //
          </span>
          <h1 className="text-sm font-semibold text-[#F6F5F1] truncate font-display">
            {currentNav.label}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2.5 h-8 px-2.5 sm:px-3 rounded bg-[#0F1116] border border-white/[0.1] hover:border-white/[0.2] text-xs text-[#9EA3AE] hover:text-[#F6F5F1] transition-colors cursor-pointer"
          aria-label="Open search and command palette"
        >
          <Search className="h-3.5 w-3.5 text-[#5E6478]" />
          <span className="hidden md:inline">Search workspace...</span>
          <kbd className="hidden sm:inline font-mono text-[10px] text-[#5E6478] bg-white/[0.05] px-1.5 py-0.5 rounded">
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
