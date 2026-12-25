import { Menu, Search, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { NotificationPopover } from './NotificationPopover';
import { ProfileMenu } from './ProfileMenu';
import { AnimatedTagline } from './AnimatedTagline';

interface TopbarProps {
  onOpenMobileNav: () => void;
  onOpenCommandPalette: () => void;
}

/**
 * Luminous frosted glass topbar with pill search and circular glass utility controls.
 */
export function Topbar({ onOpenMobileNav, onOpenCommandPalette }: TopbarProps) {
  const { compactDensity, setCompactDensity } = useWorkspace();

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-center px-3 sm:px-6">
      <div className="flex w-full max-w-[1440px] items-center justify-between gap-3 rounded-full border border-white/[0.08] bg-[#111114]/90 px-2 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-3">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 text-[#F8F7F4] transition-colors hover:bg-white/[0.08]"
        >
          <Menu className="h-4 w-4" />
          <span className="text-xs font-medium">Menu</span>
        </button>

        <VellumLogo showWordmark={false} size="sm" />
        <span className="font-display text-sm font-bold tracking-[0.08em] text-[#F8F7F4]">NEXA</span>
        <AnimatedTagline />
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-9 cursor-pointer items-center gap-2.5 rounded-full px-2.5 text-xs text-[#85858D] transition-colors hover:bg-white/[0.08] hover:text-[#F8F7F4] sm:w-auto sm:justify-center"
          aria-label="Open search and command palette"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[#B4B2BE]" />
            <span className="hidden xl:inline">Search</span>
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
          className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#85858D] transition-colors hover:bg-white/[0.08] hover:text-[#F8F7F4] xl:inline-flex"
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
      </div>
    </header>
  );
}
