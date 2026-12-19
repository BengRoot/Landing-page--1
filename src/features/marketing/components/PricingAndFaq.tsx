import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { FAQ_ITEMS, PRICING_TIERS } from '../data/marketingContent';

interface PricingAndFaqProps {
  onLaunchApp: () => void;
}

/**
 * Architectural concept pricing grid and accessible FAQ accordion.
 */
export function PricingAndFaq({ onLaunchApp }: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="py-24 border-t border-[#1E2433]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#94A3B8]">
              04 // Concept Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] font-display mt-3">
              Built for lean studios. Scaled with clarity.
            </h2>
            <p className="text-sm text-[#94A3B8] mt-2 max-w-xl">
              Explore every module free in the local Sandbox. Paid tiers illustrate planned
              Phase 7+ cloud infrastructure.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 bg-[#10131C] border border-[#1E2433] rounded p-1 self-start">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                'px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer',
                !annual ? 'bg-white text-[#090A0F]' : 'text-[#94A3B8]',
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                'px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer',
                annual ? 'bg-white text-[#090A0F]' : 'text-[#94A3B8]',
              )}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#1E2433] divide-y md:divide-y-0 md:divide-x divide-[#1E2433] bg-[#10131C]">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                'p-7 flex flex-col justify-between transition-colors',
                tier.highlighted && 'bg-white text-[#090A0F] border border-[#E2E8F0] relative',
              )}
            >
              {tier.highlighted && (
                <div className="absolute top-0 inset-x-0 h-0.5 bg-[#6366F1]" />
              )}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className={cn('text-base font-semibold font-display', tier.highlighted ? 'text-[#090A0F]' : 'text-white')}>
                    {tier.name}
                  </h3>
                  {tier.highlighted && <Badge variant="violet">Recommended</Badge>}
                </div>
                <p className={cn('text-xs mt-2 leading-relaxed', tier.highlighted ? 'text-[#475569]' : 'text-[#CBD5E1]')}>
                  {tier.description}
                </p>

                <div className={cn('mt-6 pb-6 flex items-baseline gap-1.5 border-b', tier.highlighted ? 'border-[#E2E8F0]' : 'border-[#1E2433]')}>
                  <span className={cn('text-4xl font-semibold font-display tabular-nums', tier.highlighted ? 'text-[#090A0F]' : 'text-white')}>
                    {annual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  <span className={cn('font-mono text-[11px] uppercase tracking-wider', tier.highlighted ? 'text-[#475569]' : 'text-[#64748B]')}>
                    / mo
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={cn('flex items-start gap-2.5 text-xs', tier.highlighted ? 'text-[#090A0F]' : 'text-[#CBD5E1]')}
                    >
                      <Check className={cn('h-3.5 w-3.5 shrink-0 mt-0.5', tier.highlighted ? 'text-[#6366F1]' : 'text-[#22D3EE]')} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  className={cn(
                    'w-full',
                    tier.highlighted &&
                      'bg-[#090A0F] text-white hover:bg-[#151926] border-[#090A0F]',
                  )}
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  onClick={onLaunchApp}
                >
                  {tier.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 border-t border-[#1E2433]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#94A3B8]">
              05 // Specifications
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F8FAFC] font-display mt-3">
              Questions & Architecture
            </h2>
            <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
              Clear answers on Demo Mode, client-side privacy, and product scope.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#1E2433]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="border-b border-[#1E2433]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span className="text-sm font-medium text-[#F8FAFC] group-hover:text-white transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#94A3B8] shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#F8FAFC]',
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-xs text-[#94A3B8] leading-relaxed max-w-2xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
