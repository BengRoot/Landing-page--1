import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'telemetry';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#E8DFC8] text-[#0A0A0A] hover:bg-[#D5BD96] border border-[#E8DFC8] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_18px_rgba(232,223,200,0.18)]',
  secondary:
    'bg-[#0E0E0E] text-[#F5F5F2] hover:bg-[#191D26] border border-[#747982]/35 hover:border-[#747982]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]',
  ghost:
    'bg-transparent text-[#D8CCB9] hover:text-[#F5F5F2] hover:bg-[#191D26]/60 border border-transparent',
  danger:
    'bg-[#E8DFC8]/12 text-[#D77C78] hover:bg-[#E8DFC8]/22 border border-[#E8DFC8]/35',
  telemetry:
    'bg-[#86B9D5]/12 text-[#86B9D5] hover:bg-[#86B9D5]/20 border border-[#86B9D5]/35',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-9 px-4 text-xs sm:text-sm gap-2 rounded-lg',
  lg: 'h-11 px-6 text-sm gap-2 rounded-xl',
};

/**
 * CARBON VELOCITY interactive button primitive with machined bevels and racing-red primary action.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex select-none cursor-pointer items-center justify-center font-medium tracking-tight transition-all duration-150 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8DFC8] disabled:pointer-events-none disabled:opacity-45',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
