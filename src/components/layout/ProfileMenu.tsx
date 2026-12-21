import { useEffect, useRef, useState } from 'react';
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
      <div ref={menuRef} className="relative sm:ml-0.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Workspace profile menu"
          aria-expanded={open}
          className="flex h-7 items-center gap-1.5 rounded-lg border border-[#747982]/30 bg-[#0A0A0A] pl-0.5 pr-1 hover:bg-[#0E0E0E] hover:border-[#747982]/55 transition-colors cursor-pointer"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-[#E8DFC8]/40 bg-[#E8DFC8]/15 font-mono text-[10px] font-bold text-[#F5F5F2]">
            AS
          </span>
          <span className="hidden text-[11px] font-medium text-[#F5F5F2] sm:inline">
            Alex Studio
          </span>
        </button>

        {open && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-64 bg-[#0A0A0A] border border-[#747982]/35 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] z-40 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[#747982]/20">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#F5F5F2]">Alex Studio</p>
                <Badge variant="demo">GT3-PRO</Badge>
              </div>
              <p className="text-[11px] font-mono text-[#A5A7AC] mt-0.5">Carbon Velocity Workspace</p>
            </div>

            <div className="p-1.5 space-y-0.5">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setActiveRoute('settings');
                  setOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#D8CCB9] hover:text-[#F5F5F2] hover:bg-[#0E0E0E] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Settings className="h-3.5 w-3.5" />
                  Workspace Settings
                </span>
                <span className="font-mono text-[10px] text-[#747982]">G S</span>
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#D8CCB9] hover:text-[#F5F5F2] hover:bg-[#0E0E0E] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Compact layout
                </span>
                <span className="font-mono text-[10px] text-[#86B9D5]">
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
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#D8CCB9] hover:text-[#F5F5F2] hover:bg-[#0E0E0E] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5" />
                  Keyboard shortcuts
                </span>
                <kbd className="font-mono text-[10px] text-[#A5A7AC]">Ctrl K</kbd>
              </button>

              <div className="my-1 border-t border-[#747982]/20" />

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
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#D77C78] hover:bg-[#E8DFC8]/12 transition-colors cursor-pointer"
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
        description="Operate Nexa Carbon Velocity without leaving your keyboard."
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
