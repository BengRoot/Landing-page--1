import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface StarBorderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  color?: string;
  trailColor?: string;
  duration?: number;
  direction?: 'clockwise' | 'counterclockwise';
  stars?: number;
  trailLength?: number;
  thickness?: number;
  radius?: number;
  glow?: number;
  hover?: 'lap' | 'none';
  sparkle?: boolean;
  clickPulse?: boolean;
  theme?: 'dark' | 'light';
}

export function StarBorder({
  children,
  color = '#ffffff',
  trailColor = '#ffffff',
  duration = 4,
  direction = 'clockwise',
  stars = 1,
  trailLength = 0.3,
  thickness = 1,
  radius = 12,
  glow = 0.6,
  hover = 'lap',
  sparkle = false,
  clickPulse = false,
  theme = 'dark',
  className,
  style,
  ...props
}: StarBorderProps) {
  return (
    <div
      className={cn(
        'star-border group relative isolate',
        hover === 'lap' && 'star-border-hover-lap',
        clickPulse && 'star-border-click-pulse',
        sparkle && 'star-border-sparkle',
        className,
      )}
      style={
        {
          '--star-color': color,
          '--star-trail-color': trailColor,
          '--star-duration': `${duration}s`,
          '--star-direction': direction === 'clockwise' ? 'normal' : 'reverse',
          '--star-count': stars,
          '--star-trail-length': trailLength,
          '--star-thickness': `${thickness}px`,
          '--star-radius': `${radius}px`,
          '--star-glow': glow,
          '--star-surface': theme === 'dark' ? '#0f1116' : '#ffffff',
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="star-border-content">{children}</span>
    </div>
  );
}
