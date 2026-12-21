import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

export type CountUpEasing = 'linear' | 'easeOut' | 'easeInOut';
export type CountUpFormat = 'standard' | 'compact';

export interface CountUpProps {
  from?: number;
  to: number;
  mode?: 'count';
  easing?: CountUpEasing;
  format?: CountUpFormat;
  separator?: string;
  prefix?: string;
  suffix?: string;
  direction?: 'up' | 'down';
  duration?: number;
  delay?: number;
  trigger?: 'view' | 'mount';
  replayOnHover?: boolean;
  padStart?: number;
  className?: string;
  style?: CSSProperties;
}

function applyEasing(t: number, easing: CountUpEasing): number {
  if (easing === 'linear') return t;
  if (easing === 'easeInOut') {
    return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  }
  return 1 - (1 - t) ** 3;
}

function formatNumber(
  value: number,
  format: CountUpFormat,
  separator: string,
  padStart?: number,
): string {
  const rounded = Math.round(value);
  if (format === 'compact') {
    return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(rounded);
  }
  const base =
    padStart && padStart > 0
      ? String(rounded).padStart(padStart, '0')
      : String(rounded);
  if (!separator) return base;
  return base.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/**
 * Precision animated numeric counter with viewport trigger and optional hover replay.
 */
export default function CountUp({
  from = 0,
  to,
  easing = 'easeOut',
  format = 'standard',
  separator = ',',
  prefix = '',
  suffix = '',
  direction = 'up',
  duration = 1,
  delay = 0,
  trigger = 'view',
  replayOnHover = false,
  padStart,
  className,
  style,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const startVal = direction === 'down' ? to : from;
  const endVal = direction === 'down' ? from : to;

  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion ? endVal : startVal,
  );
  const [replayNonce, setReplayNonce] = useState(0);
  const rafRef = useRef<number>(0);

  const runAnimation = useCallback(() => {
    if (prefersReducedMotion || duration <= 0) {
      setDisplayValue(endVal);
      return;
    }

    cancelAnimationFrame(rafRef.current);
    const durationMs = duration * 1000;
    const delayMs = delay * 1000;
    let startTime = 0;

    const step = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime - delayMs;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = applyEasing(progress, easing);
      setDisplayValue(startVal + (endVal - startVal) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    setDisplayValue(startVal);
    rafRef.current = requestAnimationFrame(step);
  }, [delay, duration, easing, endVal, prefersReducedMotion, startVal]);

  useEffect(() => {
    if (trigger === 'mount' || inView) {
      const id = requestAnimationFrame(() => runAnimation());
      return () => {
        cancelAnimationFrame(id);
        cancelAnimationFrame(rafRef.current);
      };
    }
    return undefined;
  }, [inView, trigger, replayNonce, runAnimation]);

  const formatted = `${prefix}${formatNumber(displayValue, format, separator, padStart)}${suffix}`;

  return (
    <span
      ref={ref}
      onMouseEnter={
        replayOnHover ? () => setReplayNonce((n) => n + 1) : undefined
      }
      className={cn('inline-block tabular-nums', className)}
      style={style}
    >
      {formatted}
    </span>
  );
}
