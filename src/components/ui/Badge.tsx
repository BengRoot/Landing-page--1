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
  default: 'bg-white/[0.06] text-[#9CA3B8] border-white/[0.08]',
  violet: 'bg-[#7C5CFF]/15 text-[#B4A2FF] border-[#7C5CFF]/30',
  cyan: 'bg-[#22D3EE]/12 text-[#67E8F9] border-[#22D3EE]/25',
  success: 'bg-[#10B981]/14 text-[#6EE7B7] border-[#10B981]/25',
  warning: 'bg-[#F59E0B]/14 text-[#FCD34D] border-[#F59E0B]/25',
  danger: 'bg-[#EF4444]/14 text-[#FCA5A5] border-[#EF4444]/25',
  demo: 'bg-[#22D3EE]/10 text-[#67E8F9] border-[#22D3EE]/25 font-mono uppercase tracking-wider',
};

/**
 * Compact status or metadata badge.
 */
export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-md border leading-4 whitespace-nowrap',
        badgeClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
