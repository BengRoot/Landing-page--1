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
          className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-[#1E2433] bg-[#10131C] hover:bg-[#151926] hover:border-[#2E374D] transition-colors cursor-pointer"
        >
          <span className="h-6 w-6 rounded-md bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#A5B4FC] text-xs font-semibold flex items-center justify-center">
            AS
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#F8FAFC]">
            Alex Studio
          </span>
        </button>

        {open && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-64 bg-[#10131C] border border-[#2E374D] rounded-xl shadow-2xl z-40 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[#1E2433]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#F8FAFC]">Alex Studio</p>
                <Badge variant="demo">Demo</Badge>
              </div>
              <p className="text-[11px] text-[#94A3B8] mt-0.5">Local Portfolio Workspace</p>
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#151926] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Compact layout
                </span>
                <span className="font-mono text-[10px] text-[#818CF8]">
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#151926] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5" />
                  Keyboard shortcuts
                </span>
                <kbd className="font-mono text-[10px] text-[#64748B]">Ctrl K</kbd>
              </button>

              <div className="my-1 border-t border-[#1E2433]" />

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
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#FDA4AF] hover:bg-[#F43F5E]/10 transition-colors cursor-pointer"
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
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#151926] border border-[#1E2433]"
            >
              <span className="text-[#94A3B8]">{item.label}</span>
              <kbd className="font-mono text-[11px] text-[#F8FAFC] bg-[#10131C] px-2 py-0.5 rounded">
                {item.keys}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
