import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { FAQ_ITEMS, PRICING_TIERS } from '../data/marketingContent';

interface PricingAndFaqProps {
  onLaunchApp: () => void;
}

/**
 * Architectural concept pricing grid and smooth animated FAQ accordion.
 */
export function PricingAndFaq({ onLaunchApp }: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="py-24 border-t border-[#687482]/22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#818C99]">
              04 // Concept Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F0F2F4] font-display mt-3">
              Built for lean studios. Scaled with clarity.
            </h2>
            <p className="text-sm text-[#B8C0CA] mt-2 max-w-xl">
              Explore every module free in the local Sandbox. Paid tiers illustrate planned
              Phase 7+ cloud infrastructure.
            </p>
          </motion.div>

          <div className="inline-flex items-center gap-1 bg-[#10141A] border border-[#687482]/30 rounded-lg p-1 self-start">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                'relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer',
                !annual ? 'text-[#F0F2F4]' : 'text-[#818C99] hover:text-[#F0F2F4]',
              )}
            >
              {!annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#FF3B30]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                'relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer',
                annual ? 'text-[#F0F2F4]' : 'text-[#818C99] hover:text-[#F0F2F4]',
              )}
            >
              {annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#FF3B30]"
                />
              )}
              <span className="relative z-10">Annual (-20%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#687482]/30 divide-y md:divide-y-0 md:divide-x divide-[#687482]/25 bg-[#10141A] rounded-xl overflow-hidden">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                'p-7 flex flex-col justify-between transition-colors relative',
                tier.highlighted
                  ? 'bg-[#191F27] text-[#F0F2F4]'
                  : 'bg-[#10141A] hover:bg-[#191F27]/45',
              )}
            >
              {tier.highlighted && (
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FF3B30] via-[#53C8FF] to-[#FF3B30]" />
              )}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold font-display text-[#F0F2F4]">
                    {tier.name}
                  </h3>
                  {tier.highlighted && <Badge variant="danger">Recommended</Badge>}
                </div>
                <p className="text-xs mt-2 leading-relaxed text-[#B8C0CA]">
                  {tier.description}
                </p>

                <div className="mt-6 pb-6 flex items-baseline gap-1.5 border-b border-[#687482]/25">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={annual ? `${tier.id}-annual` : `${tier.id}-monthly`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="text-4xl font-bold font-display tabular-nums text-[#F0F2F4]"
                    >
                      {annual ? tier.annualPrice : tier.monthlyPrice}
                    </motion.span>
                  </AnimatePresence>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#818C99]">
                    / mo
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-[#B8C0CA]"
                    >
                      <Check
                        className={cn(
                          'h-3.5 w-3.5 shrink-0 mt-0.5',
                          tier.highlighted ? 'text-[#B7FF36]' : 'text-[#53C8FF]',
                        )}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  className="w-full"
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  onClick={onLaunchApp}
                >
                  {tier.ctaLabel}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 border-t border-[#687482]/22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#818C99]">
              05 // Specifications
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F0F2F4] font-display mt-3">
              Questions & Architecture
            </h2>
            <p className="text-xs text-[#B8C0CA] mt-2 leading-relaxed">
              Clear answers on Demo Mode, client-side privacy, and product scope.
            </p>
          </motion.div>

          <div className="lg:col-span-8 border-t border-[#687482]/25">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="border-b border-[#687482]/25"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span className="text-sm font-medium text-[#F0F2F4] group-hover:text-[#FF3B30] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#818C99] shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#FF3B30]',
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 text-xs text-[#B8C0CA] leading-relaxed max-w-2xl">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
