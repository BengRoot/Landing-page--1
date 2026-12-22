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
  default: 'bg-white/[0.06] text-[#B4B2BE] border-white/[0.1]',
  violet: 'bg-[#7C6CF6]/18 text-[#C4B5FD] border-[#7C6CF6]/35',
  cyan: 'bg-[#F39C6B]/16 text-[#FDBA74] border-[#F39C6B]/35',
  success: 'bg-[#34D399]/14 text-[#6EE7B7] border-[#34D399]/30',
  warning: 'bg-[#FBBF24]/15 text-[#FDE68A] border-[#FBBF24]/30',
  danger: 'bg-[#FB7185]/16 text-[#FDA4AF] border-[#FB7185]/35',
  demo: 'bg-white/[0.06] text-[#FDBA74] border-[#F39C6B]/35 font-mono uppercase tracking-wider',
};

/**
 * Frosted glass status & telemetry pill badge.
 */
export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-medium rounded-full border leading-4 whitespace-nowrap tabular-nums backdrop-blur-md',
        badgeClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
