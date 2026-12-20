import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText, LayoutDashboard, PenLine } from 'lucide-react';
import type { NavRoute } from '@/app/workspaceTypes';
import { Badge, Button } from '@/components/ui';
import { cn } from '@/lib/cn';

interface HeroPreviewProps {
  onLaunchModule: (route: NavRoute) => void;
}

type PreviewTab = 'dashboard' | 'writer' | 'documents';

/**
 * Precision instrument-cluster product preview with animated tab switching and telemetry motion.
 */
export function HeroPreview({ onLaunchModule }: HeroPreviewProps) {
  const [tab, setTab] = useState<PreviewTab>('dashboard');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mt-14 border border-[#687482]/35 bg-[#10141A] shadow-[0_30px_90px_rgba(0,0,0,0.75)] rounded-xl overflow-hidden">
      {/* Horizontal telemetry sweep across top bezel */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-100%' }}
          animate={{ x: '250%' }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            repeatDelay: 3.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute top-0 left-0 z-10 h-px w-1/3 bg-gradient-to-r from-transparent via-[#53C8FF] to-[#FF3B30]"
        />
      )}

      {/* Brushed Graphite Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#191F27] border-b border-[#687482]/25">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#FF3B30]" />
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B8C0CA]">
            nexa.work // live-preview
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#090B0F] border border-[#687482]/30 rounded-lg p-1">
          {[
            { id: 'dashboard' as const, label: 'Overview', icon: LayoutDashboard },
            { id: 'writer' as const, label: 'AI Writer', icon: PenLine },
            { id: 'documents' as const, label: 'Doc Intel', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  'relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer',
                  active ? 'text-[#F0F2F4]' : 'text-[#818C99] hover:text-[#F0F2F4]',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="hero-preview-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#252D37] border border-[#687482]/40"
                  />
                )}
                <Icon className={cn('relative z-10 h-3.5 w-3.5', active && 'text-[#FF3B30]')} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <Button
          size="sm"
          variant="ghost"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          onClick={() => onLaunchModule(tab)}
        >
          Open Module
        </Button>
      </div>

      {/* Animated Preview Surface */}
      <div className="bg-[#090B0F] min-h-[156px]">
        <AnimatePresence mode="wait">
          {tab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#687482]/22"
            >
              <div className="p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                  Priority Queue
                </span>
                <p className="text-3xl font-bold text-[#F0F2F4] font-display tabular-nums mt-3">
                  04 Active
                </p>
                <p className="text-xs text-[#FF3B30] mt-1.5 font-mono">1 urgent deliverable due</p>
                <div className="mt-3 h-1 w-full rounded-full bg-[#191F27] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-3/4 origin-left rounded-full bg-[#FF3B30]"
                  />
                </div>
              </div>
              <div className="p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                  Documents Analyzed
                </span>
                <p className="text-3xl font-bold text-[#F0F2F4] font-display tabular-nums mt-3">
                  12 Briefs
                </p>
                <p className="text-xs text-[#53C8FF] mt-1.5 font-mono">Live telemetry active</p>
                <div className="mt-3 h-1 w-full rounded-full bg-[#191F27] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-5/6 origin-left rounded-full bg-[#53C8FF]"
                  />
                </div>
              </div>
              <div className="p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                  Execution Rate
                </span>
                <p className="text-3xl font-bold text-[#F0F2F4] font-display tabular-nums mt-3">
                  80%
                </p>
                <p className="text-xs text-[#B7FF36] mt-1.5 font-mono">Synced with Smart Tasks</p>
                <div className="mt-3 h-1 w-full rounded-full bg-[#191F27] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-4/5 origin-left rounded-full bg-[#B7FF36]"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'writer' && (
            <motion.div
              key="writer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#687482]/22"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                    Input Brief
                  </span>
                  <Badge variant="violet">Proposal · Editorial</Badge>
                </div>
                <p className="text-sm text-[#B8C0CA] leading-relaxed">
                  “Q1 design system retainer for Northstar Studio covering token audit,
                  component library, and weekly handoff checkpoints.”
                </p>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                    Generated Output
                  </span>
                  <Badge variant="success">Compiled</Badge>
                </div>
                <p className="text-sm text-[#F0F2F4] leading-relaxed">
                  <strong>Phase 1 (Alignment):</strong> Confirm scope baseline and token
                  architecture. <strong>Phase 2 (Build):</strong> Ship accessible UI
                  primitives with weekly written checkpoints.
                </p>
              </div>
            </motion.div>
          )}

          {tab === 'documents' && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#687482]/22"
            >
              <div className="p-6 space-y-2.5">
                <span className="font-mono text-xs text-[#53C8FF]">Discovery_Brief_v2.md</span>
                <p className="text-sm text-[#B8C0CA] leading-relaxed">
                  Northstar needs a unified client portal and design system audit before their
                  Q1 launch. Current workflow splits briefs across email and spreadsheets.
                </p>
              </div>
              <div className="p-6 space-y-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
                  Extracted Action Items
                </span>
                <ul className="space-y-2 text-xs text-[#F0F2F4]">
                  <motion.li
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#B7FF36] shrink-0" />
                    Finalize Q1 retainer proposal with 3 milestone phases.
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: 0.14 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#B7FF36] shrink-0" />
                    Schedule architecture review with engineering lead.
                  </motion.li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
