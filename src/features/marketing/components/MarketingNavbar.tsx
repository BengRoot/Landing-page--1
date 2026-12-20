import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button, VellumLogo } from '@/components/ui';

interface MarketingNavbarProps {
  onLaunchApp: () => void;
}

const NAV_LINKS = [
  { label: 'Architecture', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

/**
 * Minimal architectural header for the Nexa marketing experience with scroll-progress telemetry.
 */
export function MarketingNavbar({ onLaunchApp }: MarketingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-[#687482]/25">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <VellumLogo size="sm" />
          <span className="hidden sm:inline-block h-3.5 w-px bg-[#687482]/35" />
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#818C99]">
            Carbon Velocity
          </span>
        </div>

        <nav
          aria-label="Marketing navigation"
          className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.18em] text-[#B8C0CA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 hover:text-[#F0F2F4] transition-colors"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#E8DFC8] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          >
            <Button
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={onLaunchApp}
            >
              Launch Workspace
            </Button>
          </motion.div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#687482]/30 bg-[#0A0A0A] text-[#B8C0CA] hover:text-[#F0F2F4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-progress telemetry hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#E8DFC8] via-[#53C8FF] to-[#B7FF36]"
      />

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-b border-[#687482]/25 bg-[#0A0A0A]/98 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#B8C0CA] hover:bg-[#0E0E0E] hover:text-[#F0F2F4] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
