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
  default: 'bg-[#0E0E0E] text-[#D8CCB9] border-[#747982]/30',
  violet: 'bg-[#86B9D5]/12 text-[#86B9D5] border-[#86B9D5]/30',
  cyan: 'bg-[#86B9D5]/12 text-[#86B9D5] border-[#86B9D5]/30',
  success: 'bg-[#78B89A]/12 text-[#78B89A] border-[#78B89A]/30',
  warning: 'bg-[#D9A96C]/14 text-[#D9A96C] border-[#D9A96C]/30',
  danger: 'bg-[#E8DFC8]/14 text-[#D77C78] border-[#E8DFC8]/35',
  demo: 'bg-[#0E0E0E] text-[#78B89A] border-[#78B89A]/30 font-mono uppercase tracking-wider',
};

/**
 * Precision status & telemetry badge.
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
