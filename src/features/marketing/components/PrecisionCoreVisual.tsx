import { motion } from 'framer-motion';

/**
 * Custom architectural vector sculpture representing calibrated AI operations.
 */
export function PrecisionCoreVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[420px] aspect-square mx-auto flex items-center justify-center select-none"
    >
      {/* Subtle architectural crosshair grid */}
      <div className="absolute inset-0 border border-[#1E2433] rounded-sm" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-[#1E2433]" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-[#1E2433]" />

      {/* Outer calibrated ring */}
      <motion.svg
        viewBox="0 0 360 360"
        className="w-[88%] h-[88%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="180"
          cy="180"
          r="164"
          fill="none"
          stroke="#2E374D"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <circle
          cx="180"
          cy="180"
          r="140"
          fill="none"
          stroke="#1E2433"
          strokeWidth="1"
        />
        <path
          d="M180 16 A164 164 0 0 1 322 98"
          fill="none"
          stroke="#6366F1"
          strokeWidth="1.5"
        />
        <path
          d="M180 344 A164 164 0 0 1 38 262"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      </motion.svg>

      {/* Counter-rotating inner precision ring */}
      <motion.svg
        viewBox="0 0 260 260"
        className="absolute w-[62%] h-[62%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="130"
          cy="130"
          r="112"
          fill="none"
          stroke="#2E374D"
          strokeWidth="1"
          strokeDasharray="24 12 4 12"
        />
        <polygon
          points="130,36 211,177 49,177"
          fill="rgba(99,102,241,0.04)"
          stroke="#2E374D"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Center Core Node */}
      <div className="relative z-10 h-20 w-20 rounded-full bg-[#10131C] border border-[#2E374D] shadow-[0_0_40px_rgba(99,102,241,0.18)] flex flex-col items-center justify-center">
        <span className="font-mono text-[9px] tracking-[0.22em] text-[#94A3B8] uppercase">
          Core
        </span>
        <span className="font-display text-sm font-semibold text-[#F8FAFC] mt-0.5">
          V-01
        </span>
      </div>

      {/* Corner Telemetry Readouts */}
      <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.16em] text-[#64748B] uppercase">
        SYS // OPS
      </div>
      <div className="absolute bottom-3 right-3 font-mono text-[10px] tracking-[0.16em] text-[#22D3EE]/80 uppercase">
        SYNC READY
      </div>
    </div>
  );
}
