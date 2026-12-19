import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, LayoutDashboard, PenLine } from 'lucide-react';
import type { NavRoute } from '@/app/workspaceTypes';
import { Badge, Button } from '@/components/ui';
import { cn } from '@/lib/cn';

interface HeroPreviewProps {
  onLaunchModule: (route: NavRoute) => void;
}

type PreviewTab = 'dashboard' | 'writer' | 'documents';

/**
 * Precision instrument-cluster product preview embedded below the hero fold.
 */
export function HeroPreview({ onLaunchModule }: HeroPreviewProps) {
  const [tab, setTab] = useState<PreviewTab>('dashboard');

  return (
    <div className="mt-14 border border-[#1E2433] bg-[#10131C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] rounded-md overflow-hidden">
      {/* Brushed Graphite Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#151926] border-b border-[#1E2433]">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8]">
            nexa.work // live-preview
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#090A0F] border border-[#1E2433] rounded p-0.5">
          {[
            { id: 'dashboard' as const, label: 'Overview', icon: LayoutDashboard },
            { id: 'writer' as const, label: 'AI Writer', icon: PenLine },
            { id: 'documents' as const, label: 'Doc Intel', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer',
                  tab === item.id
                    ? 'bg-white text-[#090A0F] border border-white'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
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

      {/* Preview Surface */}
      <div className="bg-[#090A0F]">
        {tab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1E2433]">
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Priority Queue
              </span>
              <p className="text-3xl font-semibold text-[#F8FAFC] font-display tabular-nums mt-3">
                04 Active
              </p>
              <p className="text-xs text-[#64748B] mt-1.5">1 urgent deliverable due today</p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Documents Analyzed
              </span>
              <p className="text-3xl font-semibold text-[#F8FAFC] font-display tabular-nums mt-3">
                12 Briefs
              </p>
              <p className="text-xs text-[#22D3EE] mt-1.5">Demo sample telemetry</p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Execution Rate
              </span>
              <p className="text-3xl font-semibold text-[#F8FAFC] font-display tabular-nums mt-3">
                80%
              </p>
              <p className="text-xs text-[#10B981] mt-1.5">Synced with Smart Tasks</p>
            </div>
          </div>
        )}

        {tab === 'writer' && (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1E2433]">
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Input Brief
                </span>
                <Badge variant="violet">Proposal · Editorial</Badge>
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                “Q1 design system retainer for Northstar Studio covering token audit,
                component library, and weekly handoff checkpoints.”
              </p>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Generated Output
                </span>
                <Badge variant="demo">Demo Preview</Badge>
              </div>
              <p className="text-sm text-[#F8FAFC] leading-relaxed">
                <strong>Phase 1 (Alignment):</strong> Confirm scope baseline and token
                architecture. <strong>Phase 2 (Build):</strong> Ship accessible UI
                primitives with weekly written checkpoints.
              </p>
            </div>
          </div>
        )}

        {tab === 'documents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1E2433]">
            <div className="p-6 space-y-2.5">
              <span className="font-mono text-xs text-[#22D3EE]">Discovery_Brief_v2.md</span>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Northstar needs a unified client portal and design system audit before their
                Q1 launch. Current workflow splits briefs across email and spreadsheets.
              </p>
            </div>
            <div className="p-6 space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Extracted Action Items
              </span>
              <ul className="space-y-2 text-xs text-[#F8FAFC]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  Finalize Q1 retainer proposal with 3 milestone phases.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  Schedule architecture review with engineering lead.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
