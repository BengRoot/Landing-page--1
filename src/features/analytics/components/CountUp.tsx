import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
}

/** Counts a metric up when it first enters the viewport. */
export function CountUp({ value, suffix = '', className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className} aria-label={`${value.toLocaleString()}${suffix}`}>
      {current.toLocaleString()}{suffix}
    </span>
  );
}
