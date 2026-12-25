import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const TAGLINE = 'Precision Command For Intelligent Work.';

/** Draws the brand tagline as an outlined stroke, then reveals its fill. */
export function AnimatedTagline() {
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    let timeline: gsap.core.Timeline | undefined;
    const play = () => {
      const length = text.getComputedTextLength();
      if (length <= 0 || timeline) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        text.style.strokeDasharray = 'none';
        text.style.fillOpacity = '1';
        return;
      }
      gsap.set(text, { strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0 });
      timeline = gsap.timeline();
      timeline.to(text, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.out' });
      timeline.to(text, { fillOpacity: 1, duration: 0.55, ease: 'power2.out' }, '-=0.2');
    };

    play();
    window.addEventListener('resize', play);
    return () => {
      window.removeEventListener('resize', play);
      timeline?.kill();
    };
  }, []);

  return (
    <span className="hidden min-w-0 items-center border-l border-white/[0.1] pl-4 lg:flex">
      <svg viewBox="0 0 310 20" className="h-5 w-[260px] xl:w-[310px]" role="img" aria-label={TAGLINE}>
        <text
          ref={textRef}
          x="1"
          y="15"
          fill="#AFAEB8"
          stroke="#A296FF"
          strokeWidth="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="font-mono text-[10px] tracking-[0.02em]"
        >
          {TAGLINE}
        </text>
      </svg>
    </span>
  );
}
