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
    <div className="mt-14 border border-white/[0.12] bg-[#0F1116] shadow-[0_30px_90px_rgba(0,0,0,0.65)] rounded-md overflow-hidden">
      {/* Brushed Graphite Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#14171E] border-b border-white/[0.085]">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#7C5CFF]" />
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#9EA3AE]">
            nexa.work // live-preview
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#07080A] border border-white/[0.085] rounded p-0.5">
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
                    ? 'bg-[#191D26] text-[#F6F5F1] border border-white/[0.1]'
                    : 'text-[#9EA3AE] hover:text-[#F6F5F1]',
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
      <div className="bg-[#07080A]">
        {tab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                Priority Queue
              </span>
              <p className="text-3xl font-semibold text-[#F6F5F1] font-display tabular-nums mt-3">
                04 Active
              </p>
              <p className="text-xs text-[#5C626E] mt-1.5">1 urgent deliverable due today</p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                Documents Analyzed
              </span>
              <p className="text-3xl font-semibold text-[#F6F5F1] font-display tabular-nums mt-3">
                12 Briefs
              </p>
              <p className="text-xs text-[#38BDF8] mt-1.5">Demo sample telemetry</p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                Execution Rate
              </span>
              <p className="text-3xl font-semibold text-[#F6F5F1] font-display tabular-nums mt-3">
                80%
              </p>
              <p className="text-xs text-[#10B981] mt-1.5">Synced with Smart Tasks</p>
            </div>
          </div>
        )}

        {tab === 'writer' && (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                  Input Brief
                </span>
                <Badge variant="violet">Proposal · Editorial</Badge>
              </div>
              <p className="text-sm text-[#9EA3AE] leading-relaxed">
                “Q1 design system retainer for Northstar Studio covering token audit,
                component library, and weekly handoff checkpoints.”
              </p>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                  Generated Output
                </span>
                <Badge variant="demo">Demo Preview</Badge>
              </div>
              <p className="text-sm text-[#F6F5F1] leading-relaxed">
                <strong>Phase 1 (Alignment):</strong> Confirm scope baseline and token
                architecture. <strong>Phase 2 (Build):</strong> Ship accessible UI
                primitives with weekly written checkpoints.
              </p>
            </div>
          </div>
        )}

        {tab === 'documents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            <div className="p-6 space-y-2.5">
              <span className="font-mono text-xs text-[#38BDF8]">Discovery_Brief_v2.md</span>
              <p className="text-sm text-[#9EA3AE] leading-relaxed">
                Northstar needs a unified client portal and design system audit before their
                Q1 launch. Current workflow splits briefs across email and spreadsheets.
              </p>
            </div>
            <div className="p-6 space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EA3AE]">
                Extracted Action Items
              </span>
              <ul className="space-y-2 text-xs text-[#F6F5F1]">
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
