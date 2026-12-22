import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  carbon?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

/**
 * Luminous frosted glass card with specular top-edge highlight and soft ambient depth.
 */
export function Card({
  interactive = false,
  carbon = false,
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/[0.1] bg-white/[0.045] backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_18px_45px_rgba(0,0,0,0.4)]',
        carbon && 'bg-white/[0.06]',
        interactive &&
          'transition-all duration-200 hover:border-white/[0.18] hover:bg-white/[0.075]',
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-start justify-between gap-4 mb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h3 className={cn('font-display text-sm font-bold text-[#F8F7F4] tracking-tight', className)}>
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <p className={cn('text-xs text-[#B4B2BE] mt-0.5', className)}>{children}</p>;
}
