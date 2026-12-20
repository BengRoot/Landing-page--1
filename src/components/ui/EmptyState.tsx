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
 * Intentional CARBON VELOCITY empty or standby state.
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center px-6 py-12 border border-dashed border-[#747982]/30 rounded-xl bg-[#17191E]/70',
        className,
      )}
    >
      <div className="h-10 w-10 rounded-lg bg-[#202329] border border-[#747982]/30 flex items-center justify-center text-[#A5A7AC] mb-3">
        {icon}
      </div>
      <h4 className="text-sm font-medium text-[#F5F5F2]">{title}</h4>
      <p className="text-xs text-[#A5A7AC] max-w-sm mt-1 leading-relaxed">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
