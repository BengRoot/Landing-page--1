import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Keyboard, RotateCcw, Settings, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Modal, useToast } from '@/components/ui';

/**
 * CARBON VELOCITY profile menu with density control, settings jump, shortcuts, and demo reset.
 */
export function ProfileMenu() {
  const { compactDensity, setCompactDensity, resetDemoWorkspace, setActiveRoute } = useWorkspace();
  const { pushToast } = useToast();
  const [open, setOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <>
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Workspace profile menu"
          aria-expanded={open}
          className="flex h-9 items-center gap-2 pl-1.5 pr-3 rounded-full border border-white/[0.1] bg-white/[0.05] backdrop-blur-md hover:bg-white/[0.1] hover:border-white/[0.2] transition-colors cursor-pointer"
        >
          <span className="h-6 w-6 rounded-full bg-gradient-to-tr from-[#7C6CF6] to-[#F39C6B] text-white font-mono text-[10px] font-bold flex items-center justify-center">
            AS
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#F6F5F1]">
            Alex Studio
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="absolute right-0 mt-2 w-64 bg-[#14131D]/92 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] z-40 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-white/[0.085]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#F6F5F1]">Alex Studio</p>
                  <Badge variant="demo">Demo</Badge>
                </div>
                <p className="text-[11px] font-mono text-[#9EA3AE] mt-0.5">Vellum Studio Workspace</p>
              </div>

              <div className="p-1.5 space-y-0.5">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setActiveRoute('settings');
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded text-xs text-[#9EA3AE] hover:text-[#F6F5F1] hover:bg-[#141821] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Settings className="h-3.5 w-3.5" />
                    Workspace Settings
                  </span>
                  <span className="font-mono text-[10px] text-[#5C626E]">G S</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setCompactDensity(!compactDensity);
                    pushToast({
                      title: !compactDensity ? 'Compact density enabled' : 'Standard density restored',
                      tone: 'info',
                    });
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded text-xs text-[#9EA3AE] hover:text-[#F6F5F1] hover:bg-[#141821] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Compact layout
                  </span>
                  <span className="font-mono text-[10px] text-[#38BDF8]">
                    {compactDensity ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    setShortcutsOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded text-xs text-[#9EA3AE] hover:text-[#F6F5F1] hover:bg-[#141821] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Keyboard className="h-3.5 w-3.5" />
                    Keyboard shortcuts
                  </span>
                  <kbd className="font-mono text-[10px] text-[#5C626E]">Ctrl K</kbd>
                </button>

                <div className="my-1 border-t border-white/[0.08]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    resetDemoWorkspace();
                    setOpen(false);
                    pushToast({
                      title: 'Workspace telemetry reset',
                      description: 'Tasks, notifications, and activity restored to defaults.',
                      tone: 'success',
                    });
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded text-xs text-[#FCA5A5] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset demo data
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        title="Keyboard Shortcuts"
        description="Operate Vellum without leaving your keyboard."
        maxWidth="sm"
      >
        <div className="space-y-2 text-xs">
          {[
            { label: 'Open Command Palette', keys: 'Ctrl + K / ⌘ + K' },
            { label: 'Close Modal or Palette', keys: 'Esc' },
            { label: 'Submit AI Prompt', keys: 'Enter' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-[#0E0E0E] border border-[#747982]/25"
            >
              <span className="text-[#D8CCB9]">{item.label}</span>
              <kbd className="font-mono text-[11px] text-[#F5F5F2] bg-[#0A0A0A] border border-[#747982]/30 px-2 py-0.5 rounded">
                {item.keys}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
