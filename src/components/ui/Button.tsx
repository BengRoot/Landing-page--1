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
    'bg-[#F6F5F1] text-[#07080A] hover:bg-white border border-white/20 font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.35)_inset]',
  secondary:
    'bg-[#141821] text-[#F6F5F1] hover:bg-[#191E2A] border border-white/[0.1] hover:border-white/[0.2]',
  ghost:
    'bg-transparent text-[#9EA3AE] hover:text-[#F6F5F1] hover:bg-[#141821] border border-transparent',
  danger:
    'bg-[#EF4444]/12 text-[#FCA5A5] hover:bg-[#EF4444]/20 border border-[#EF4444]/30',
  telemetry:
    'bg-[#38BDF8]/12 text-[#7DD3FC] hover:bg-[#38BDF8]/20 border border-[#38BDF8]/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded',
  md: 'h-9 px-4 text-xs sm:text-sm gap-2 rounded',
  lg: 'h-10 px-5 text-sm gap-2 rounded',
};

/**
 * Precision interactive button with 4px architectural corners and tactile press feedback.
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
        'inline-flex select-none cursor-pointer items-center justify-center font-medium tracking-tight transition-all duration-150 active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF] disabled:pointer-events-none disabled:opacity-45',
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
