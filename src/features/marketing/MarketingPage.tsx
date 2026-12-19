import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { NavRoute } from '@/app/workspaceTypes';
import { Button, VellumLogo } from '@/components/ui';
import { HeroPreview } from './components/HeroPreview';
import { MarketingNavbar } from './components/MarketingNavbar';
import { PrecisionCoreVisual } from './components/PrecisionCoreVisual';
import { PricingAndFaq } from './components/PricingAndFaq';
import {
  FEATURES_LIST,
  USE_CASES,
  WORKFLOW_STEPS,
} from './data/marketingContent';

interface MarketingPageProps {
  onLaunchApp: (route?: NavRoute) => void;
}

/**
 * Luxury performance marketing experience for Nexa.
 */
export function MarketingPage({ onLaunchApp }: MarketingPageProps) {
  return (
    <div className="min-h-screen bg-[#07080A] text-[#F6F5F1]">
      <MarketingNavbar onLaunchApp={() => onLaunchApp('dashboard')} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Asymmetric Cinematic Hero */}
        <section className="pt-14 sm:pt-20 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="lg:col-span-7 space-y-7"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#7C5CFF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9EA3AE]">
                  Nexa // Operations Architecture
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold text-[#F6F5F1] font-display tracking-[-0.03em] leading-[1.03]">
                Engineered for clarity.{' '}
                <span className="text-[#9EA3AE]">Built for execution.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#9EA3AE] max-w-xl leading-relaxed">
                A precision-crafted AI operations workspace for studios, founders, and
                consultants. Briefs inform tasks, tasks inform writing, and every action
                feeds live operational telemetry.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => onLaunchApp('dashboard')}
                >
                  Explore Live Workspace
                </Button>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded bg-[#0F1116] text-[#F6F5F1] hover:bg-[#191D26] border border-white/[0.12] transition-colors"
                >
                  System Architecture
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
              className="lg:col-span-5"
            >
              <PrecisionCoreVisual />
            </motion.div>
          </div>

          {/* Minimal Scroll Indicator */}
          <div className="mt-14 flex flex-col items-center gap-2 select-none">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#5C626E]">
              Scroll
            </span>
            <motion.div
              className="w-px h-8 bg-gradient-to-b from-[#7C5CFF] to-transparent"
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Elevated Product Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <HeroPreview onLaunchModule={(route) => onLaunchApp(route)} />
          </motion.div>
        </section>

        {/* Architecture / Features Matrix (Hairline-divided, not rounded cards) */}
        <section id="features" className="py-24 border-t border-white/[0.085]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EA3AE]">
                01 // System Modules
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F6F5F1] font-display mt-3 leading-tight">
                Six instruments. One unified chassis.
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-sm text-[#9EA3AE] max-w-xl leading-relaxed">
                Every module shares workspace state so extracted document insights become
                tracked tasks, and active tasks inform your next client update.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/[0.085] divide-y md:divide-x md:divide-y divide-white/[0.085] bg-[#0F1116]"
          >
            {FEATURES_LIST.map((feat, idx) => (
              <div
                key={feat.title}
                className="p-7 hover:bg-[#14171E] transition-colors duration-200 space-y-3"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C626E]">
                  MOD // 0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-[#F6F5F1] font-display">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#F6F5F1]/85 leading-relaxed">{feat.benefit}</p>
                <p className="text-[11px] text-[#5C626E] leading-relaxed">{feat.detail}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* How It Works */}
        <section id="workflow" className="py-24 border-t border-white/[0.085]">
          <div className="mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
              02 // Execution Sequence
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F6F5F1] font-display mt-3">
              From raw brief to verified delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-6 border-t border-white/[0.16] space-y-3"
              >
                <span className="font-mono text-xs text-[#7C5CFF]">{item.step}</span>
                <h3 className="text-lg font-semibold text-[#F6F5F1] font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-[#9EA3AE] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 border-t border-white/[0.085]">
          <div className="mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EA3AE]">
              03 // Built For
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F6F5F1] font-display mt-3">
              Precision tooling for focused teams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_CASES.map((uc) => (
              <div
                key={uc.audience}
                className="p-6 bg-[#0F1116] border border-white/[0.085] rounded-md space-y-3"
              >
                <h3 className="text-sm font-semibold text-[#F6F5F1] font-display">
                  {uc.audience}
                </h3>
                <p className="text-xs text-[#9EA3AE] leading-relaxed">
                  <strong className="text-[#F6F5F1]">Friction:</strong> {uc.problem}
                </p>
                <p className="text-xs text-[#9EA3AE] leading-relaxed">
                  <strong className="text-[#38BDF8]">Nexa:</strong> {uc.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <PricingAndFaq onLaunchApp={() => onLaunchApp('dashboard')} />

        {/* Final Conversion CTA */}
        <section className="py-20 border-t border-white/[0.085]">
          <div className="p-8 sm:p-14 bg-[#0F1116] border border-white/[0.12] rounded-md flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C5CFF]">
                Interactive Sandbox
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#F6F5F1] font-display mt-2">
                Test the full workspace in seconds.
              </h2>
              <p className="text-sm text-[#9EA3AE] mt-3 leading-relaxed">
                Launch Nexa in Demo Mode to experience AI Writer, Document Intelligence,
                Smart Tasks, Analytics, and the Assistant directly in your browser.
              </p>
            </div>
            <Button
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => onLaunchApp('dashboard')}
              className="shrink-0"
            >
              Launch Nexa Workspace
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.085] py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C626E]">
          <div className="flex items-center gap-3">
            <VellumLogo size="sm" />
            <span>· Fictional portfolio concept</span>
          </div>
          <p className="max-w-md sm:text-right leading-relaxed">
            Local Demo Mode stores workspace state in your browser only. No personal data is
            transmitted externally.
          </p>
        </div>
      </footer>
    </div>
  );
}
