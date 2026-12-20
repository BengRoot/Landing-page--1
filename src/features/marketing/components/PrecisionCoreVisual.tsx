import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const STEPS = [
  {
    badge: '01',
    title: 'Client Brief',
    detail: '4 action items extracted',
    status: 'Ready',
    accent: '#E8DFC8',
  },
  {
    badge: '02',
    title: 'AI Writer',
    detail: 'Proposal draft generated',
    status: 'Draft',
    accent: '#E8DFC8',
  },
  {
    badge: '03',
    title: 'Smart Tasks',
    detail: '3 high-priority items queued',
    status: 'Synced',
    accent: '#E8DFC8',
  },
];

/**
 * Signature CARBON VELOCITY interactive visual:
 * 3D depth tilt + luminous telemetry sweep connecting intelligent modules.
 */
export function PrecisionCoreVisual() {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 7);
    rawRotateY.set(px * 9);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      className="relative flex w-full items-center justify-center py-4"
      style={{ perspective: 1100 }}
    >
      {/* Controlled dual-tone ambient illumination */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.45, 0.75, 0.45], scale: [0.98, 1.02, 0.98] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(232,223,200,0.16),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(232,223,200,0.14),transparent_55%)] blur-2xl"
      />

      {/* Main Carbon Velocity 3D card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DFC8]/25 bg-[#0E0E0E]/90 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(240,242,244,0.08)]"
      >
        {/* Signature Luminous Line Sweep across top edge */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              repeatDelay: 2.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-[#E8DFC8] to-[#E8DFC8]"
          />
        )}

        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-[#687482]/25 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DFC8]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#687482]/45" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#687482]/45" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#818C99]">
              Nexa Workspace
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8DFC8]">
            <span className="relative flex h-1.5 w-1.5">
              {!shouldReduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8DFC8] opacity-75" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E8DFC8]" />
            </span>
            Live Sync
          </span>
        </div>

        {/* Mock keyboard-first command bar */}
        <div className="mb-4 flex items-center justify-between rounded-lg border border-[#687482]/25 bg-[#0E0E0E]/80 px-3 py-2">
          <span className="text-xs text-[#818C99]">
            Search briefs, drafts, or tasks…
          </span>
          <kbd className="rounded border border-[#687482]/35 bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] text-[#F0F2F4]">
            ⌘K
          </kbd>
        </div>

        {/* 3-step live workflow rows with connected vertical telemetry rail */}
        <div className="relative space-y-2.5">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.badge}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.25 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { x: 3 }}
              className="group relative flex items-center justify-between rounded-xl border border-[#687482]/22 bg-[#0E0E0E]/65 px-3.5 py-3 transition-colors hover:border-[#687482]/50 hover:bg-[#0E0E0E]"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md border font-mono text-[10px] font-semibold"
                  style={{
                    borderColor: `${step.accent}44`,
                    backgroundColor: `${step.accent}18`,
                    color: step.accent,
                  }}
                >
                  {step.badge}
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F0F2F4]">
                    {step.title}
                  </p>
                  <p className="text-xs text-[#818C99]">{step.detail}</p>
                </div>
              </div>
              <span className="rounded-full border border-[#687482]/30 bg-[#0A0A0A] px-2.5 py-0.5 font-mono text-[10px] text-[#B8C0CA]">
                {step.status}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Subtle bottom footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#687482]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#818C99]">
          <span>3 MODULES CONNECTED</span>
          <span className="text-[#E8DFC8]">GT3-SPEC · DEMO</span>
        </div>
      </motion.div>
    </div>
  );
}
