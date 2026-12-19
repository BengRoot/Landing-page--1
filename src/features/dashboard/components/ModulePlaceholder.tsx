import { ArrowLeft, Layers } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import type { NavRoute } from '@/app/workspaceTypes';
import { NAV_ITEMS } from '@/components/layout';
import { Badge, Button, Card } from '@/components/ui';

const phaseMap: Record<Exclude<NavRoute, 'dashboard'>, string> = {
  writer: 'Phase 3',
  assistant: 'Phase 3',
  documents: 'Phase 4',
  tasks: 'Phase 4',
  analytics: 'Phase 5',
};

/**
 * Honest module placeholder for routes scheduled in upcoming phases.
 */
export function ModulePlaceholder({ route }: { route: Exclude<NavRoute, 'dashboard'> }) {
  const { setActiveRoute, pendingAssistantPrompt, clearPendingAssistantPrompt } =
    useWorkspace();
  const nav = NAV_ITEMS.find((item) => item.id === route);

  return (
    <Card padding="lg" className="max-w-2xl mx-auto mt-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/30 flex items-center justify-center text-[#B4A2FF]">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#F4F5F8] font-display">
              {nav?.label ?? route}
            </h2>
            <p className="text-xs text-[#9CA3B8] mt-0.5">{nav?.description}</p>
          </div>
        </div>
        <Badge variant="violet">{phaseMap[route]}</Badge>
      </div>

      {route === 'assistant' && pendingAssistantPrompt && (
        <div className="mt-4 p-3 rounded-lg bg-[#090A0F] border border-[#22D3EE]/30 text-xs text-[#9CA3B8]">
          <span className="font-mono text-[#67E8F9] block mb-1">Queued prompt:</span>
          “{pendingAssistantPrompt}”
        </div>
      )}

      <p className="text-sm text-[#9CA3B8] mt-4 leading-relaxed">
        This module is scheduled for <strong className="text-[#F4F5F8]">{phaseMap[route]}</strong>{' '}
        of the build roadmap. Rather than faking functionality, it is clearly marked as upcoming
        until its full interface and state are implemented.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
          onClick={() => {
            if (pendingAssistantPrompt) clearPendingAssistantPrompt();
            setActiveRoute('dashboard');
          }}
        >
          Back to Dashboard
        </Button>
      </div>
    </Card>
  );
}
