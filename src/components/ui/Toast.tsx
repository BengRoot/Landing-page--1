import { useCallback, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ToastContext, type ToastItem, type ToastTone } from './useToast';

const toneIcon: Record<ToastTone, ReactNode> = {
  success: <CheckCircle2 className="h-4 w-4 text-[#78B89A] shrink-0" />,
  error: <AlertCircle className="h-4 w-4 text-[#D77C78] shrink-0" />,
  info: <Info className="h-4 w-4 text-[#86B9D5] shrink-0" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => dismiss(id), toast.action ? 5000 : 3600);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 bg-[#12151a] border border-white/[0.1] rounded-xl px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.7)]',
              )}
            >
              <div className="mt-0.5">{toneIcon[toast.tone]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#F5F5F2]">{toast.title}</p>
                {toast.description && (
                  <p className="text-[11px] text-[#8E95A2] mt-0.5 leading-relaxed truncate">
                    {toast.description}
                  </p>
                )}
              </div>
              {toast.action && (
                <button
                  type="button"
                  onClick={() => {
                    toast.action?.onClick();
                    dismiss(toast.id);
                  }}
                  className="shrink-0 rounded-md border border-[#E8DFC8]/30 bg-[#E8DFC8]/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E8DFC8] hover:bg-[#E8DFC8]/20 transition-colors cursor-pointer"
                >
                  {toast.action.label}
                </button>
              )}
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="text-[#646B78] hover:text-[#F5F5F2] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
