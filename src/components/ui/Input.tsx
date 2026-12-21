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
  'w-full bg-[#07080A] border border-white/[0.1] rounded px-3 py-2 text-sm text-[#F6F5F1] placeholder:text-[#5C626E] transition-colors duration-150 focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]/35 disabled:opacity-50';

/**
 * Precision input field with titanium border and racing-red focus state.
 */
export function Input({ label, error, hint, id, className, ...props }: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={fieldId} className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
          {label}
        </label>
      )}
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(
          fieldBaseClass,
          error && 'border-[#E8DFC8]/70 focus:border-[#E8DFC8] focus:ring-[#E8DFC8]/35',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-xs text-[#D77C78]">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${fieldId}-hint`} className="text-xs text-[#747982]">
          {hint}
        </p>
      )}
    </div>
  );
}

/**
 * Precision multi-line textarea with titanium border and racing-red focus state.
 */
export function Textarea({ label, error, hint, id, className, ...props }: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={fieldId} className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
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
          error && 'border-[#E8DFC8]/70 focus:border-[#E8DFC8] focus:ring-[#E8DFC8]/35',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-xs text-[#D77C78]">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${fieldId}-hint`} className="text-xs text-[#747982]">
          {hint}
        </p>
      )}
    </div>
  );
}
