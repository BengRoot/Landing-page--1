import { cn } from '@/lib/cn';

interface SkeletonProps {
  className?: string;
}

/**
 * Subtle loading placeholder matching Obsidian surface contrast.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-white/[0.06]', className)}
    />
  );
}
