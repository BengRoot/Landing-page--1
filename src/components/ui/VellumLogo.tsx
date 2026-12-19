import { cn } from '@/lib/cn';

interface VellumLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Original geometric mark and wordmark for Nexa.
 */
export function VellumLogo({ showWordmark = true, size = 'md', className }: VellumLogoProps) {
  const dim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={cn(dim, 'shrink-0')}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#29231D" />
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          rx="7.25"
          stroke="#E6CFA8"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />
        <path
          d="M9 9.5L15.2 22.5H16.8L23 9.5H20.1L16 18.4L11.9 9.5H9Z"
          fill="#F4ECE0"
        />
        <circle cx="22.5" cy="21.5" r="2" fill="#D97706" />
      </svg>
      {showWordmark && (
        <div className="flex items-baseline gap-1.5">
          <span className="font-display font-semibold text-[#F8FAFC] text-base tracking-tight">
            Nexa
          </span>
          <span className="font-mono text-[10px] text-[#64748B] uppercase tracking-widest">
            OS
          </span>
        </div>
      )}
    </div>
  );
}
