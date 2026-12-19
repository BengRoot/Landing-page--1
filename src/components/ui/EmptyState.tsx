import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Clean empty or zero-data state with optional recovery action.
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center px-6 py-12 border border-dashed border-white/[0.1] rounded-xl bg-[#0D0F16]/60',
        className,
      )}
    >
      <div className="h-10 w-10 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#9CA3B8] mb-3">
        {icon}
      </div>
      <h4 className="text-sm font-medium text-[#F4F5F8]">{title}</h4>
      <p className="text-xs text-[#9CA3B8] max-w-sm mt-1 leading-relaxed">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
