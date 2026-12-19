import { ArrowRight } from 'lucide-react';
import { Button, VellumLogo } from '@/components/ui';

interface MarketingNavbarProps {
  onLaunchApp: () => void;
}

/**
 * Minimal architectural header for the Nexa marketing experience.
 */
export function MarketingNavbar({ onLaunchApp }: MarketingNavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#10131C]/95 backdrop-blur-md border-b border-[#1E2433]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <VellumLogo size="sm" />
          <span className="hidden sm:inline-block h-3.5 w-px bg-[#1E2433]" />
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
            Portfolio Concept
          </span>
        </div>

        <nav
          aria-label="Marketing navigation"
          className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.18em] text-[#94A3B8]"
        >
          <a href="#features" className="hover:text-[#F8FAFC] transition-colors">
            Architecture
          </a>
          <a href="#workflow" className="hover:text-[#F8FAFC] transition-colors">
            Workflow
          </a>
          <a href="#pricing" className="hover:text-[#F8FAFC] transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-[#F8FAFC] transition-colors">
            FAQ
          </a>
        </nav>

        <Button
          size="sm"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          onClick={onLaunchApp}
        >
          Launch Workspace
        </Button>
      </div>
    </header>
  );
}
