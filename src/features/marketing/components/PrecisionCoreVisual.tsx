import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const STEPS = [
  {
    badge: '01',
    title: 'Client Brief',
    detail: '4 action items extracted',
    status: 'Ready',
    accent: '#E8DFC8',
    preview: 'Extracted Q1 milestones, token audit scope, and Friday review deadline.',
  },
  {
    badge: '02',
    title: 'AI Writer',
    detail: 'Proposal draft generated',
    status: 'Draft',
    accent: '#86B9D5',
    preview: 'Compiled 420-word executive proposal aligned with Northstar Studio brief.',
  },
  {
    badge: '03',
    title: 'Smart Tasks',
    detail: '3 high-priority items queued',
    status: 'Synced',
    accent: '#78B89A',
    preview: 'Synced 3 prioritized deliverables directly to the Execution Queue.',
  },
] as const;

/**
 * Interactive Hero Workspace Preview reacting on hover/click of Client Brief, AI Writer, and Smart Tasks.
 */
export function PrecisionCoreVisual() {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 6);
    rawRotateY.set(px * 8);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const activeStep = STEPS[activeIndex];

  return (
    <div
      className="relative flex w-full items-center justify-center py-4"
      style={{ perspective: 1100 }}
    >
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.4, 0.7, 0.4], scale: [0.98, 1.02, 0.98] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(232,223,200,0.14),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(134,185,213,0.12),transparent_55%)] blur-2xl"
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#12151a]/95 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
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
            className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-[#E8DFC8] to-[#86B9D5]"
          />
        )}

        <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DFC8]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E95A2]">
              Nexa Workspace
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#78B89A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78B89A]" />
            Live Sync
          </span>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0d0f12] px-3 py-2">
          <span className="text-xs text-[#8E95A2]">
            Search briefs, drafts, or tasks…
          </span>
          <kbd className="rounded border border-white/[0.08] bg-[#08090a] px-1.5 py-0.5 font-mono text-[10px] text-[#F5F5F2]">
            ⌘K
          </kbd>
        </div>

        <div className="space-y-2">
          {STEPS.map((step, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                key={step.badge}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group relative flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-white/[0.14] bg-[#181c23]'
                    : 'border-white/[0.06] bg-[#0d0f12] hover:border-white/[0.1] hover:bg-[#181c23]/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-[10px] font-semibold tabular-nums"
                    style={{
                      borderColor: `${step.accent}44`,
                      backgroundColor: `${step.accent}18`,
                      color: step.accent,
                    }}
                  >
                    {step.badge}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5F5F2] truncate">
                      {step.title}
                    </p>
                    <p className="text-xs text-[#8E95A2] truncate">{step.detail}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#08090a] px-2.5 py-0.5 font-mono text-[10px] text-[#D8CCB9]">
                  {step.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive live readout reacting to hovered/clicked module */}
        <div className="mt-3 rounded-lg border border-white/[0.06] bg-[#08090a] px-3 py-2.5 min-h-[54px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.badge}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: activeStep.accent }}>
                {activeStep.badge} · {activeStep.title}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#D8CCB9]">
                {activeStep.preview}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#646B78]">
          <span>3 MODULES CONNECTED</span>
          <span className="text-[#86B9D5]">DEMO MODE</span>
        </div>
      </motion.div>
    </div>
  );
}
