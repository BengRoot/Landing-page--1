import { motion } from 'framer-motion';
import { ExternalLink, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { cn } from '@/lib/cn';
import { NAV_ITEMS } from './navConfig';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

/**
 * Collapsible desktop navigation rail with active route indicator.
 */
export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const { activeRoute, setActiveRoute, setSurface } = useWorkspace();

  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'hidden lg:flex flex-col shrink-0 h-screen sticky top-0 bg-[#08090D] border-r border-white/[0.085] transition-[width] duration-200 ease-out',
        collapsed ? 'w-[68px]' : 'w-[244px]',
      )}
    >
      <div
        className={cn(
          'h-14 flex items-center border-b border-white/[0.08] px-3.5',
          collapsed ? 'justify-center' : 'justify-between',
        )}
      >
        <VellumLogo showWordmark={!collapsed} size="sm" />
        {!collapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="p-1.5 rounded-md text-[#5E6478] hover:text-[#F4F5F8] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="px-2.5 pb-1.5 text-[10px] font-mono uppercase tracking-widest text-[#5E6478]">
            Workspace
          </p>
        )}
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveRoute(item.id)}
              title={collapsed ? item.label : undefined}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative w-full flex items-center gap-3 px-2.5 py-2 rounded text-xs font-medium transition-colors duration-150 cursor-pointer group',
                collapsed && 'justify-center px-0',
                isActive
                  ? 'text-[#F6F5F1]'
                  : 'text-[#9EA3AE] hover:text-[#F6F5F1] hover:bg-white/[0.04]',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="vellum-sidebar-active"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded bg-[#14171E] border border-white/[0.1] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-[#7C5CFF] before:rounded-full"
                  aria-hidden="true"
                />
              )}
              <Icon
                className={cn(
                  'relative z-10 h-4 w-4 shrink-0 transition-colors',
                  isActive ? 'text-[#9E87FF]' : 'text-[#9CA3B8] group-hover:text-[#F4F5F8]',
                )}
                aria-hidden="true"
              />
              {!collapsed && (
                <span className="relative z-10 flex-1 text-left truncate">{item.label}</span>
              )}
              {!collapsed && !item.phaseReady && (
                <span className="relative z-10 font-mono text-[10px] text-[#5E6478]">
                  Next
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-2.5 border-t border-white/[0.08] space-y-2">
        {collapsed ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="w-full flex items-center justify-center p-2 rounded-lg text-[#5E6478] hover:text-[#F4F5F8] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setSurface('marketing')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.05] border border-white/[0.08] transition-colors cursor-pointer"
            >
              <span>Marketing Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
            <div className="rounded-lg bg-[#11131C] border border-white/[0.08] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#F4F5F8]">Studio Sandbox</span>
                <Badge variant="demo">Demo</Badge>
              </div>
              <p className="text-[11px] text-[#9CA3B8] mt-1.5 leading-relaxed">
                Local simulated workspace. No external AI keys required yet.
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
