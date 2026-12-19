import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles, X } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, VellumLogo } from '@/components/ui';
import { getNavCounters } from './navConfig';
import { WorkspaceNavGrid } from './WorkspaceNavGrid';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Centered glass navigation dialog with the same live bento tiles as the desktop dock.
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:hidden"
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
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[calc(100dvh-2rem)] w-full max-w-sm flex-col overflow-hidden rounded-[20px] border border-[#E6CFA8]/[0.14] bg-[#241E17]/[0.92] shadow-[inset_0_1px_0_rgba(230,207,168,0.12),0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#E6CFA8]/[0.12] px-4">
              <VellumLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="cursor-pointer rounded-lg border border-transparent p-1.5 text-[#B9AC98] transition-colors hover:border-[#E6CFA8]/[0.16] hover:bg-[#E6CFA8]/[0.06] hover:text-[#F4ECE0]"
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

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#E6CFA8]/[0.12] p-3">
              <button
                type="button"
                onClick={() => {
                  setSurface('marketing');
                  onClose();
                }}
                className="flex min-h-[72px] cursor-pointer flex-col items-start justify-between rounded-xl border border-[#E6CFA8]/[0.12] bg-[#211C17]/80 p-2.5 text-left text-[#C8BDAA] transition-colors hover:border-[#E6CFA8]/[0.24] hover:bg-[#29231D] hover:text-[#F4ECE0]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E6CFA8]/[0.08] text-[#D8C39D]">
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
                <span className="flex w-full items-center justify-between gap-1 text-[9px] font-semibold">
                  Marketing Site
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-[#948777]" />
                </span>
              </button>
              <div
                aria-label="Studio Sandbox Demo"
                className="flex min-h-[72px] flex-col justify-between rounded-xl border border-[#E6CFA8]/[0.12] bg-[#E6CFA8]/[0.045] p-2.5"
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D6B678]" />
                  <Badge variant="demo" className="px-1.5 text-[8px]">
                    Demo
                  </Badge>
                </div>
                <div>
                  <p className="text-[9px] font-semibold leading-4 text-[#F4ECE0]">Studio Sandbox</p>
                  <p className="text-[8px] leading-3 text-[#948777]">Local workspace</p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
