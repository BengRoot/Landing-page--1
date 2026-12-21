import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  PenLine,
  Workflow,
} from 'lucide-react';
import type { NavRoute } from '@/app/workspaceTypes';
import { Button, VellumLogo } from '@/components/ui';
import AnimatedList, { type AnimatedListItem } from '@/components/ui/AnimatedList';
import CursorGrid from '@/components/ui/CursorGrid';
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

const HEADLINE_PRIMARY = ['Engineered', 'for', 'clarity.'];
const HEADLINE_SECONDARY = ['Built', 'for', 'execution.'];

interface ServiceListItem extends AnimatedListItem {
  route: NavRoute;
}

const COMPANY_SERVICES: ServiceListItem[] = [
  {
    id: 'svc-writer',
    route: 'writer',
    icon: <PenLine className="h-4 w-4 text-[#7C5CFF]" />,
    title: 'AI Content Studio',
    description: 'Proposals, executive briefs, and specs with tone calibration',
    meta: 'WRITER',
  },
  {
    id: 'svc-docs',
    route: 'documents',
    icon: <FileText className="h-4 w-4 text-[#38BDF8]" />,
    title: 'Document Intelligence',
    description: 'Extract summaries, key insights, and tracked action items',
    meta: 'INTEL',
  },
  {
    id: 'svc-tasks',
    route: 'tasks',
    icon: <CheckSquare className="h-4 w-4 text-[#10B981]" />,
    title: 'Smart Task Routing',
    description: 'Priority queues, deadlines, and List/Board execution views',
    meta: 'TASKS',
  },
  {
    id: 'svc-analytics',
    route: 'analytics',
    icon: <BarChart3 className="h-4 w-4 text-[#F59E0B]" />,
    title: 'Operational Telemetry',
    description: 'Velocity curves, completion rates, and CSV exports',
    meta: 'METRICS',
  },
  {
    id: 'svc-assistant',
    route: 'assistant',
    icon: <Bot className="h-4 w-4 text-[#7C5CFF]" />,
    title: 'Contextual AI Assistant',
    description: 'Workspace-aware threads connected to your active queue',
    meta: 'COPILOT',
  },
  {
    id: 'svc-flows',
    route: 'automation',
    icon: <Workflow className="h-4 w-4 text-[#38BDF8]" />,
    title: 'Workflow Automation',
    description: 'Automated triggers from document intake to task review',
    meta: 'FLOWS',
  },
];

/**
 * Luxury performance marketing experience for Vellum with full-hero CursorGrid and AnimatedList.
 */
export function MarketingPage({ onLaunchApp }: MarketingPageProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#08090a] text-[#F5F5F2]">
      {/* Controlled ambient telemetry light */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.85, 0.55], y: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none fixed inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_65%_50%_at_22%_0%,rgba(232,223,200,0.09),transparent_65%),radial-gradient(ellipse_55%_45%_at_80%_5%,rgba(83,200,255,0.07),transparent_60%)]"
        />
      )}

      <MarketingNavbar onLaunchApp={() => onLaunchApp('dashboard')} />

      <main className="relative z-10">
        {/* Full Hero Wrapper with CursorGrid */}
        <CursorGrid
          color="#7C5CFF"
          gridColor="#5C626E"
          cellSize={64}
          radius={160}
          lineWidth={1}
          maxOpacity={0.26}
          gridOpacity={0.035}
          fillOpacity={0.02}
          spotlight={0.22}
          edgeFade={0.25}
          clickPulse
        >
          {/* Hero 1: Company & Services Introduction */}
          <section
            aria-label="Company introduction and services"
            className="relative border-b border-white/[0.085]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-8 bg-[#7C5CFF]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EA3AE]">
                      About Vellum // AI Operations Studio
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#F6F5F1] font-display tracking-[-0.03em] leading-[1.05]">
                    One intelligent platform for modern teams &amp; studios.
                  </h1>

                  <p className="text-base text-[#9EA3AE] max-w-xl leading-relaxed">
                    Vellum is an AI-native productivity studio built for startups,
                    freelancers, and boutique agencies. We unify content generation,
                    document analysis, task orchestration, and operational analytics
                    into a single calm command center.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      size="lg"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                      onClick={() => onLaunchApp('dashboard')}
                    >
                      Launch Control Center
                    </Button>
                    <a
                      href="#engineered-hero"
                      className="inline-flex items-center justify-center h-10 px-5 text-sm font-medium rounded bg-[#0F1116] text-[#F6F5F1] hover:bg-[#141821] border border-white/[0.12] transition-colors"
                    >
                      Explore Architecture
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col items-stretch lg:items-end">
                  <div className="w-full max-w-[460px] space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                        Services &amp; Capabilities
                      </span>
                      <span className="font-mono text-[10px] text-[#38BDF8]">
                        Click to open module
                      </span>
                    </div>
                    <AnimatedList
                      items={COMPANY_SERVICES}
                      width="100%"
                      maxHeight={360}
                      animation="pop"
                      accentColor="#7C5CFF"
                      onItemSelect={(item) => onLaunchApp(item.route)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Hero 2: Asymmetric Cinematic Hero */}
          <section id="engineered-hero" className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[2px] w-8 origin-left bg-[#E8DFC8]"
                />
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 }}
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8C0CA]"
                >
                  Nexa // Operations Architecture
                </motion.span>
              </div>

              {/* Word-by-word masked headline reveal */}
              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold text-[#F0F2F4] font-display tracking-[-0.03em] leading-[1.03]">
                <span className="inline-flex flex-wrap gap-x-[0.26em]">
                  {HEADLINE_PRIMARY.map((word, idx) => (
                    <span key={word} className="inline-block overflow-hidden">
                      <motion.span
                        initial={{ y: '105%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.08 + idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>{' '}
                <span className="inline-flex flex-wrap gap-x-[0.26em] text-[#818C99]">
                  {HEADLINE_SECONDARY.map((word, idx) => (
                    <span key={word} className="inline-block overflow-hidden">
                      <motion.span
                        initial={{ y: '105%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.28 + idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg text-[#B8C0CA] max-w-xl leading-relaxed"
              >
                A precision-crafted AI operations workspace for studios, founders, and
                consultants. Briefs inform tasks, tasks inform writing, and every action
                feeds live operational telemetry.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                >
                  <Button
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={() => onLaunchApp('dashboard')}
                  >
                    Explore Live Workspace
                  </Button>
                </motion.div>
                <motion.a
                  href="#features"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded-xl bg-[#0A0A0A] text-[#F0F2F4] hover:bg-[#0E0E0E] border border-[#687482]/35 hover:border-[#687482]/60 transition-colors"
                >
                  System Architecture
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <PrecisionCoreVisual />
            </motion.div>
          </div>

          {/* Sophisticated Scroll Indicator */}
          <div className="mt-14 flex flex-col items-center gap-2 select-none">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#818C99]">
              Scroll
            </span>
            <div className="relative h-9 w-px overflow-hidden bg-[#687482]/25">
              {!shouldReduceMotion && (
                <motion.div
                  className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#E8DFC8] to-[#53C8FF]"
                  animate={{ y: ['-100%', '225%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </div>
          </div>

          {/* Elevated Product Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroPreview onLaunchModule={(route) => onLaunchApp(route)} />
          </motion.div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Animated Section Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="h-px origin-left bg-gradient-to-r from-[#E8DFC8]/60 via-[#687482]/35 to-transparent"
        />

        {/* Architecture / Features Matrix */}
        <section id="features" className="py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8DFC8]">
                01 // System Modules
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F0F2F4] font-display mt-3 leading-tight">
                Six instruments. One unified chassis.
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 flex items-end"
            >
              <p className="text-sm text-[#B8C0CA] max-w-xl leading-relaxed">
                Every module shares workspace state so extracted document insights become
                tracked tasks, and active tasks inform your next client update.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#687482]/30 divide-y md:divide-x md:divide-y divide-[#687482]/25 bg-[#0A0A0A] rounded-xl overflow-hidden">
            {FEATURES_LIST.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative p-7 hover:bg-[#0E0E0E] transition-colors duration-200 space-y-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] origin-left scale-x-0 bg-[#E8DFC8] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#818C99] group-hover:text-[#53C8FF] transition-colors">
                  MOD // 0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-[#F0F2F4] font-display">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#F0F2F4]/85 leading-relaxed">{feat.benefit}</p>
                <p className="text-[11px] text-[#818C99] leading-relaxed">{feat.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="workflow" className="py-24 border-t border-[#687482]/22">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#53C8FF]">
              02 // Execution Sequence
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F0F2F4] font-display mt-3">
              From raw brief to verified delivery
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative pt-6 border-t border-[#687482]/35 space-y-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[2px] w-12 bg-[#E8DFC8] transition-all duration-300 group-hover:w-full"
                />
                <span className="font-mono text-xs text-[#E8DFC8]">{item.step}</span>
                <h3 className="text-lg font-semibold text-[#F0F2F4] font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-[#B8C0CA] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 border-t border-[#687482]/22">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#818C99]">
              03 // Built For
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F0F2F4] font-display mt-3">
              Precision tooling for focused teams
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_CASES.map((uc, idx) => (
              <motion.div
                key={uc.audience}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="p-6 bg-[#0A0A0A] border border-[#687482]/30 hover:border-[#687482]/55 rounded-xl space-y-3 transition-colors"
              >
                <h3 className="text-sm font-semibold text-[#F0F2F4] font-display">
                  {uc.audience}
                </h3>
                <p className="text-xs text-[#B8C0CA] leading-relaxed">
                  <strong className="text-[#F0F2F4]">Friction:</strong> {uc.problem}
                </p>
                <p className="text-xs text-[#B8C0CA] leading-relaxed">
                  <strong className="text-[#53C8FF]">Nexa:</strong> {uc.solution}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <PricingAndFaq onLaunchApp={() => onLaunchApp('dashboard')} />

        {/* Final Conversion CTA */}
        <section className="py-20 border-t border-[#687482]/22">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden p-8 sm:p-14 bg-[#0A0A0A] border border-[#687482]/35 rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E8DFC8] via-[#53C8FF] to-[#B7FF36]" />
            <div className="max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B7FF36]">
                Interactive Sandbox
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#F0F2F4] font-display mt-2">
                Test the full workspace in seconds.
              </h2>
              <p className="text-sm text-[#B8C0CA] mt-3 leading-relaxed">
                Launch Nexa in Demo Mode to experience AI Writer, Document Intelligence,
                Smart Tasks, Analytics, and the Assistant directly in your browser.
              </p>
            </div>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="shrink-0"
            >
              <Button
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onLaunchApp('dashboard')}
              >
                Launch Nexa Workspace
              </Button>
            </motion.div>
          </motion.div>
        </section>
        </div>
        </CursorGrid>
      </main>

      <footer className="border-t border-[#687482]/22 py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#818C99]">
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
