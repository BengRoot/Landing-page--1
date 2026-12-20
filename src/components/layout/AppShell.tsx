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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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
    <div className="app-canvas flex min-h-screen text-[#F5F5F2]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />
        <main
          className={cn(
            'flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8',
            compactDensity ? 'py-4' : 'py-6 sm:py-8',
          )}
        >
          {children}
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
