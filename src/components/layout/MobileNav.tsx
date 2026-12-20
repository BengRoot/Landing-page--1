import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { getNavCounters } from './navConfig';
import { WorkspaceNavGrid } from './WorkspaceNavGrid';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

/**
 * CARBON VELOCITY mobile navigation drawer.
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  const { activeRoute, activities, setActiveRoute, setSurface, stats, tasks } = useWorkspace();
  const counters = getNavCounters(tasks, stats, activities);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101114]/80 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[#747982]/30 bg-[#101114] shadow-2xl"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#747982]/20 px-4">
              <VellumLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="cursor-pointer rounded-lg p-1.5 text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              <WorkspaceNavGrid
                activeRoute={activeRoute}
                counters={counters}
                onSelect={(route) => {
                  setActiveRoute(route);
                  onClose();
                }}
              />
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#747982]/20 p-3">
              <button
                type="button"
                onClick={() => {
                  setSurface('marketing');
                  onClose();
                }}
                className="flex cursor-pointer flex-col justify-between rounded-lg border border-[#747982]/25 bg-[#17191E] p-2.5 text-left text-[#D8CCB9] transition-colors hover:border-[#747982]/45 hover:bg-[#202329] hover:text-[#F5F5F2]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#A5A7AC]" />
                <span className="mt-2 flex items-center justify-between text-[11px] font-semibold">
                  Marketing
                  <ArrowUpRight className="h-3 w-3 text-[#747982]" />
                </span>
              </button>
              <div className="flex flex-col justify-between rounded-lg border border-[#747982]/25 bg-[#17191E] p-2.5">
                <Badge variant="demo" className="w-fit text-[9px]">
                  GT3 Spec
                </Badge>
                <p className="mt-2 text-[11px] font-semibold text-[#F5F5F2]">Alex Studio</p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
