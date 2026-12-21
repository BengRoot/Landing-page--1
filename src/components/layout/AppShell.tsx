import { useEffect, useState, type ReactNode } from 'react';
import { useWorkspace } from '@/app/useWorkspace';
import { cn } from '@/lib/cn';
import { CommandPalette } from './CommandPalette';
import { MobileNav } from './MobileNav';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

/**
 * CARBON VELOCITY primary application shell combining obsidian sidebar, mobile drawer, topbar, and Ctrl/Cmd+K.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { compactDensity } = useWorkspace();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app-canvas flex min-h-screen flex-col text-[#F5F5F2]">
      <Topbar
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed((collapsed) => !collapsed)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <div className="flex min-h-[calc(100vh-2.75rem)] flex-1">
        <Sidebar collapsed={sidebarCollapsed} />
        <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

        <main
          className={cn(
            'mx-auto flex w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:pl-[21px] lg:pr-[14px]',
            compactDensity ? 'pt-4 pb-3' : 'pt-7 pb-4',
          )}
        >
          {children}
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
