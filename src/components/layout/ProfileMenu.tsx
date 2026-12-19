import { useEffect, useRef, useState } from 'react';
import { Keyboard, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Modal, useToast } from '@/components/ui';

/**
 * Workspace profile menu with density preference, shortcuts guide, and demo reset.
 */
export function ProfileMenu() {
  const { compactDensity, setCompactDensity, resetDemoWorkspace } = useWorkspace();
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
          className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-white/[0.08] bg-[#11131C] hover:bg-[#151824] hover:border-white/[0.15] transition-colors cursor-pointer"
        >
          <span className="h-6 w-6 rounded-md bg-[#7C5CFF]/20 border border-[#7C5CFF]/40 text-[#B4A2FF] text-xs font-semibold flex items-center justify-center">
            AS
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#F4F5F8]">
            Alex Studio
          </span>
        </button>

        {open && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-64 bg-[#11131C] border border-white/[0.12] rounded-xl shadow-2xl z-40 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/[0.08]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#F4F5F8]">Alex Studio</p>
                <Badge variant="demo">Demo</Badge>
              </div>
              <p className="text-[11px] text-[#9CA3B8] mt-0.5">Local Portfolio Workspace</p>
            </div>

            <div className="p-1.5 space-y-0.5">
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Compact layout
                </span>
                <span className="font-mono text-[10px] text-[#9E87FF]">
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#9CA3B8] hover:text-[#F4F5F8] hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5" />
                  Keyboard shortcuts
                </span>
                <kbd className="font-mono text-[10px] text-[#5E6478]">Ctrl K</kbd>
              </button>

              <div className="my-1 border-t border-white/[0.06]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  resetDemoWorkspace();
                  setOpen(false);
                  pushToast({
                    title: 'Demo workspace reset',
                    description: 'Tasks, notifications, and activity restored to defaults.',
                    tone: 'success',
                  });
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#FCA5A5] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset demo data
              </button>
            </div>
          </div>
        )}
      </div>

      <Modal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        title="Keyboard Shortcuts"
        description="Navigate Nexa without leaving your keyboard."
        maxWidth="sm"
      >
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Open Command Palette', keys: 'Ctrl + K / ⌘ + K' },
            { label: 'Close Modal or Palette', keys: 'Esc' },
            { label: 'Submit AI Prompt', keys: 'Enter' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#0D0F16] border border-white/[0.06]"
            >
              <span className="text-[#9CA3B8]">{item.label}</span>
              <kbd className="font-mono text-[11px] text-[#F4F5F8] bg-white/[0.06] px-2 py-0.5 rounded">
                {item.keys}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
