import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { cn } from '@/lib/cn';
import { NAV_ITEMS } from './navConfig';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Responsive slide-over navigation drawer for mobile and tablet viewports.
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  const { activeRoute, setActiveRoute, setSurface } = useWorkspace();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-72 max-w-[82vw] h-full bg-[#0D0F16] border-r border-white/[0.1] flex flex-col"
          >
            <div className="h-14 flex items-center justify-between px-4 border-b border-white/[0.08]">
              <VellumLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="p-1.5 rounded-lg text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveRoute(item.id);
                      onClose();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[#7C5CFF]/15 text-[#F4F5F8] border border-[#7C5CFF]/30'
                        : 'text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.04]',
                    )}
                  >
                    <Icon
                      className={cn('h-4 w-4 shrink-0', isActive ? 'text-[#9E87FF]' : 'text-[#9CA3B8]')}
                      aria-hidden="true"
                    />
                    <span className="flex-1 text-left">{item.label}</span>
                    {!item.phaseReady && (
                      <span className="font-mono text-[10px] text-[#5E6478]">Next</span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-3 border-t border-white/[0.08] space-y-2">
              <button
                type="button"
                onClick={() => {
                  setSurface('marketing');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.05] border border-white/[0.08] cursor-pointer"
              >
                <span>Marketing Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <div className="rounded-lg bg-[#11131C] border border-white/[0.08] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#F4F5F8]">Studio Sandbox</span>
                  <Badge variant="demo">Demo</Badge>
                </div>
                <p className="text-[11px] text-[#9CA3B8] mt-1">
                  Simulated data stored locally in browser.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
