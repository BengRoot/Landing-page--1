import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant =
  | 'default'
  | 'violet'
  | 'cyan'
  | 'success'
  | 'warning'
  | 'danger'
  | 'demo';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeClasses: Record<BadgeVariant, string> = {
  default: 'bg-[#141821] text-[#9EA3AE] border-white/[0.1]',
  violet: 'bg-[#7C5CFF]/14 text-[#B4A2FF] border-[#7C5CFF]/35',
  cyan: 'bg-[#38BDF8]/12 text-[#7DD3FC] border-[#38BDF8]/30',
  success: 'bg-[#10B981]/12 text-[#6EE7B7] border-[#10B981]/30',
  warning: 'bg-[#F59E0B]/14 text-[#FCD34D] border-[#F59E0B]/30',
  danger: 'bg-[#EF4444]/14 text-[#FCA5A5] border-[#EF4444]/30',
  demo: 'bg-[#0F1116] text-[#7DD3FC] border-[#38BDF8]/30 font-mono uppercase tracking-wider',
};

/**
 * Precision status & telemetry badge with 4px architectural corners.
 */
export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-medium rounded border leading-4 whitespace-nowrap tabular-nums',
        badgeClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
