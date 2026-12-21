import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Adds the supplied scroll linked reveal treatment to page copy across Vellum. */
export function ScrollRevealScope({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const animations = new Map<HTMLElement, gsap.core.Tween>();
      const revealNewCopy = () => {
        scope.querySelectorAll<HTMLElement>(
          'main h1, main h2, main h3, main p, main li, footer p',
        ).forEach((target) => {
          if (animations.has(target)) return;
          animations.set(target, gsap.fromTo(
            target,
            { autoAlpha: 0.12, y: 12, filter: 'blur(4px)' },
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: target,
                start: 'top bottom-=12%',
                end: 'bottom bottom',
                scrub: 0.5,
              },
            },
          ));
        });
        ScrollTrigger.refresh();
      };

      revealNewCopy();
      const observer = new MutationObserver(revealNewCopy);
      observer.observe(scope, { childList: true, subtree: true });
      return () => {
        observer.disconnect();
        animations.forEach((animation) => animation.kill());
        animations.clear();
      };
    });

    return () => mm.revert();
  }, []);

  return <div ref={scopeRef} className="scroll-reveal-scope">{children}</div>;
}
