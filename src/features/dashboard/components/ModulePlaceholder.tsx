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
  automation: 'Phase 6',
  settings: 'Phase 6',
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
          <div className="h-10 w-10 rounded-lg bg-[#E8DFC8]/15 border border-[#E8DFC8]/30 flex items-center justify-center text-[#E8DFC8]">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#F5F5F2] font-display">
              {nav?.label ?? route}
            </h2>
            <p className="text-xs text-[#A5A7AC] mt-0.5">{nav?.description}</p>
          </div>
        </div>
        <Badge variant="violet">{phaseMap[route]}</Badge>
      </div>

      {route === 'assistant' && pendingAssistantPrompt && (
        <div className="mt-4 p-3 rounded-lg bg-[#0A0A0A] border border-[#86B9D5]/30 text-xs text-[#A5A7AC]">
          <span className="font-mono text-[#67E8F9] block mb-1">Queued prompt:</span>
          “{pendingAssistantPrompt}”
        </div>
      )}

      <p className="text-sm text-[#A5A7AC] mt-4 leading-relaxed">
        This module is scheduled for <strong className="text-[#F5F5F2]">{phaseMap[route]}</strong>{' '}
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
