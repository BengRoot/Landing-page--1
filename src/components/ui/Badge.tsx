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
  default: 'bg-[#29231D] text-[#B9AC98] border-[#E6CFA8]/[0.12]',
  violet: 'bg-[#E6CFA8]/[0.12] text-[#E6CFA8] border-[#E6CFA8]/[0.24]',
  cyan: 'bg-[#D97706]/[0.12] text-[#E7A64F] border-[#D97706]/[0.25]',
  success: 'bg-[#10B981]/14 text-[#10B981] border-[#10B981]/25',
  warning: 'bg-[#F59E0B]/14 text-[#F59E0B] border-[#F59E0B]/25',
  danger: 'bg-[#F43F5E]/14 text-[#F43F5E] border-[#F43F5E]/25',
  demo: 'bg-[#E6CFA8]/[0.1] text-[#E6CFA8] border-[#E6CFA8]/[0.24] font-mono uppercase tracking-wider',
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
