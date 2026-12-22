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
    'bg-gradient-to-r from-[#7C6CF6] via-[#A974E8] to-[#F39C6B] text-white hover:brightness-110 border border-white/20 font-semibold shadow-[0_6px_22px_rgba(124,108,246,0.32),inset_0_1px_0_rgba(255,255,255,0.28)]',
  secondary:
    'bg-white/[0.06] text-[#F8F7F4] hover:bg-white/[0.11] border border-white/[0.12] hover:border-white/[0.22] backdrop-blur-md',
  ghost:
    'bg-transparent text-[#B4B2BE] hover:text-[#F8F7F4] hover:bg-white/[0.07] border border-transparent',
  danger:
    'bg-[#FB7185]/14 text-[#FDA4AF] hover:bg-[#FB7185]/22 border border-[#FB7185]/30',
  telemetry:
    'bg-[#F39C6B]/14 text-[#FDBA74] hover:bg-[#F39C6B]/22 border border-[#F39C6B]/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-xs gap-1.5 rounded-xl',
  md: 'h-9 px-4 text-xs sm:text-sm gap-2 rounded-xl',
  lg: 'h-10 px-5 text-sm gap-2 rounded-xl',
};

/**
 * Luminous dusk interactive button with gradient primary CTA and glass secondary states.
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
        'inline-flex select-none cursor-pointer items-center justify-center font-medium tracking-tight transition-all duration-150 active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C6CF6] disabled:pointer-events-none disabled:opacity-45',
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
