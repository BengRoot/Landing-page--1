import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface BaseFieldProps {
  label?: string;
  error?: string;
  hint?: string;
}

type InputProps = BaseFieldProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

const fieldBaseClass =
  'w-full bg-[#0D0F16] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-[#F4F5F8] placeholder:text-[#5E6478] transition-colors duration-150 focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]/40 disabled:opacity-50';

/**
 * Accessible text input with label, hint, and validation error messaging.
 */
export function Input({ label, error, hint, id, className, ...props }: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={fieldId} className="block text-xs font-medium text-[#9CA3B8]">
          {label}
        </label>
      )}
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(
          fieldBaseClass,
          error && 'border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/30',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-xs text-[#FCA5A5]">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${fieldId}-hint`} className="text-xs text-[#5E6478]">
          {hint}
        </p>
      )}
    </div>
  );
}

/**
 * Accessible multi-line textarea with label, hint, and validation error messaging.
 */
export function Textarea({ label, error, hint, id, className, ...props }: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={fieldId} className="block text-xs font-medium text-[#9CA3B8]">
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(
          fieldBaseClass,
          'resize-y min-h-[96px]',
          error && 'border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/30',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-xs text-[#FCA5A5]">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${fieldId}-hint`} className="text-xs text-[#5E6478]">
          {hint}
        </p>
      )}
    </div>
  );
}
