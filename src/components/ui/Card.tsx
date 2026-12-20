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
 * CARBON VELOCITY layered graphite surface card with fine titanium borders.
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
        'rounded-xl border border-[#747982]/25 bg-[#17191E] shadow-[inset_0_1px_0_rgba(240,242,244,0.04),0_12px_32px_rgba(0,0,0,0.35)]',
        carbon && 'carbon-weave',
        interactive &&
          'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#747982]/50 hover:bg-[#202329] hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]',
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
    <h3 className={cn('text-sm font-semibold text-[#F5F5F2] tracking-tight', className)}>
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
  return <p className={cn('text-xs text-[#A5A7AC] mt-0.5', className)}>{children}</p>;
}
