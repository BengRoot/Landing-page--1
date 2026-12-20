import { cn } from '@/lib/cn';

interface VellumLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * CARBON VELOCITY precision geometric mark and wordmark for Nexa.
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
        <rect width="32" height="32" rx="8" fill="#0A0A0A" />
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          rx="7.25"
          stroke="#747982"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M9 9.5L15.2 22.5H16.8L23 9.5H20.1L16 18.4L11.9 9.5H9Z"
          fill="#F5F5F2"
        />
        <rect x="21" y="20" width="3.5" height="3.5" rx="0.75" fill="#E8DFC8" />
      </svg>
      {showWordmark && (
        <div className="flex items-baseline gap-1.5">
          <span className="font-display font-bold text-[#F5F5F2] text-base tracking-tight">
            NEXA
          </span>
          <span className="font-mono text-[9px] text-[#E8DFC8] uppercase tracking-[0.2em] font-semibold">
            GT3
          </span>
        </div>
      )}
    </div>
  );
}
