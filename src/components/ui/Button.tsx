import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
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
    'bg-[#E6CFA8] text-[#161210] hover:bg-[#F0DDB9] border border-[#E6CFA8] shadow-[0_1px_0_0_rgba(255,255,255,0.32)_inset,0_4px_18px_rgba(230,207,168,0.12)]',
  secondary:
    'bg-[#29231D] text-[#F4ECE0] hover:bg-[#332B23] border border-[#E6CFA8]/[0.12] hover:border-[#E6CFA8]/[0.24]',
  ghost:
    'bg-transparent text-[#B9AC98] hover:text-[#F4ECE0] hover:bg-[#E6CFA8]/[0.06] border border-transparent',
  danger:
    'bg-[#F43F5E]/15 text-[#FDA4AF] hover:bg-[#F43F5E]/25 border border-[#F43F5E]/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-9 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-11 px-6 text-sm gap-2 rounded-xl',
};

/**
 * Primary interactive button primitive with loading and icon support.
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
        'inline-flex select-none cursor-pointer items-center justify-center font-medium transition-all duration-150 active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA8] disabled:pointer-events-none disabled:opacity-50',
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
