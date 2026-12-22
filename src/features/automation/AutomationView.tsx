import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  FileText,
  Play,
  Plus,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle, Input, Modal, StarBorder, useToast } from '@/components/ui';
import GradientText from '@/components/ui/GradientText';
import { cn } from '@/lib/cn';

interface WorkflowItem {
  id: string;
  name: string;
  trigger: string;
  action: string;
  output: string;
  active: boolean;
  runs: number;
  lastRun: string;
  latency: string;
}

const INITIAL_FLOWS: WorkflowItem[] = [
  {
    id: 'wf-1',
    name: 'Document Intake → Executive Brief',
    trigger: 'File Uploaded (.md / .txt)',
    action: 'Vellum Intelligence Extractor',
    output: 'Queue Candidate Tasks',
    active: true,
    runs: 48,
    lastRun: '12m ago',
    latency: '420ms',
  },
  {
    id: 'wf-2',
    name: 'Urgent Task Escalation',
    trigger: 'Task Priority = Urgent',
    action: 'AI Status Summary',
    output: 'Telemetry Alert Dispatch',
    active: true,
    runs: 19,
    lastRun: '1h ago',
    latency: '210ms',
  },
  {
    id: 'wf-3',
    name: 'Weekly Sprint Telemetry Digest',
    trigger: 'Cron · Friday 16:00',
    action: 'Aggregate Velocity Curve',
    output: 'Compile Markdown Report',
    active: false,
    runs: 12,
    lastRun: '6d ago',
    latency: '680ms',
  },
  {
    id: 'wf-4',
    name: 'Writer Draft → Review Lane',
    trigger: 'Draft Word Count > 300',
    action: 'Tone & Clarity Check',
    output: 'Create Smart Task',
    active: true,
    runs: 31,
    lastRun: '3h ago',
    latency: '310ms',
  },
];

/**
 * CARBON VELOCITY Systems Engineering — visual workflow automation & node control interface.
 */
export function AutomationView() {
  const { pushToast } = useToast();
  const [flows, setFlows] = useState<WorkflowItem[]>(INITIAL_FLOWS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_FLOWS[0].id);
  const [runningId, setRunningId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTrigger, setNewTrigger] = useState('Webhook Event');
  const [newAction, setNewAction] = useState('Nexa AI Transform');

  const selectedFlow = flows.find((f) => f.id === selectedId) ?? flows[0];

  const toggleFlow = (id: string) => {
    setFlows((prev) =>
      prev.map((f) => (f.id === id ? { ...f, active: !f.active } : f)),
    );
    const target = flows.find((f) => f.id === id);
    pushToast({
      title: target?.active ? 'Workflow paused' : 'Workflow activated',
      description: target?.name,
      tone: 'info',
    });
  };

  const runTest = async (flow: WorkflowItem) => {
    setRunningId(flow.id);
    await new Promise((r) => window.setTimeout(r, 600));
    setFlows((prev) =>
      prev.map((f) =>
        f.id === flow.id ? { ...f, runs: f.runs + 1, lastRun: 'Just now' } : f,
      ),
    );
    setRunningId(null);
    pushToast({
      title: 'Workflow executed',
      description: `${flow.name} completed in ${flow.latency}.`,
      tone: 'success',
    });
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim().length < 3) return;
    const created: WorkflowItem = {
      id: `wf-${Date.now()}`,
      name: newName.trim(),
      trigger: newTrigger,
      action: newAction,
      output: 'Workspace Log',
      active: true,
      runs: 0,
      lastRun: 'Never',
      latency: '180ms',
    };
    setFlows((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewName('');
    setCreateOpen(false);
    pushToast({ title: 'Workflow created', description: created.name, tone: 'success' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#747982]/22">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#78B89A]" />
            <h2 className="text-2xl font-bold text-[#F5F5F2] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F5F5F2']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Systems Engineering
              </GradientText>
            </h2>
            <Badge variant="success">{flows.filter((f) => f.active).length} Active</Badge>
          </div>
          <p className="text-xs text-[#A5A7AC] mt-1">
            Orchestrate event triggers, AI transforms, and automated workspace routing.
          </p>
        </div>

        <Button
          size="sm"
          leftIcon={<Plus className="h-3.5 w-3.5" />}
          onClick={() => setCreateOpen(true)}
        >
          New Workflow
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Workflow Selector List */}
        <Card padding="sm" className="xl:col-span-4 space-y-1.5">
          <p className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC]">
            Configured Flows ({flows.length})
          </p>
          {flows.map((flow) => {
            const isSelected = flow.id === selectedFlow.id;
            return (
              <StarBorder
                color="#E8DFC8"
                trailColor="#86B9D5"
                radius={12}
                className="w-full"
                clickPulse
              >
              <div
                key={flow.id}
                onClick={() => setSelectedId(flow.id)}
                className={cn(
                  'cursor-pointer rounded-xl border p-3 transition-colors',
                  isSelected
                    ? 'border-[#E8DFC8]/55 bg-[#0E0E0E]'
                    : 'border-[#747982]/20 bg-[#0A0A0A] hover:border-[#747982]/45',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F5F5F2] truncate">
                    {flow.name}
                  </span>
                  <span
                    className={cn(
                      'h-2 w-2 rounded-full shrink-0',
                      flow.active ? 'bg-[#78B89A]' : 'bg-[#747982]',
                    )}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#A5A7AC]">
                  <span>{flow.runs} runs</span>
                  <span>{flow.lastRun} · {flow.latency}</span>
                </div>
              </div>
              </StarBorder>
            );
          })}
        </Card>

        {/* Visual Node Canvas & Controls */}
        <Card padding="lg" carbon className="xl:col-span-8 space-y-6">
          <CardHeader className="pb-4 border-b border-[#747982]/20 mb-0">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle>{selectedFlow.name}</CardTitle>
                <Badge variant={selectedFlow.active ? 'success' : 'default'}>
                  {selectedFlow.active ? 'Armed' : 'Standby'}
                </Badge>
              </div>
              <CardDescription>
                {selectedFlow.runs} total executions · Last run {selectedFlow.lastRun}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => toggleFlow(selectedFlow.id)}
              >
                {selectedFlow.active ? 'Pause Flow' : 'Activate'}
              </Button>
              <Button
                size="sm"
                isLoading={runningId === selectedFlow.id}
                leftIcon={<Play className="h-3.5 w-3.5" />}
                onClick={() => void runTest(selectedFlow)}
              >
                Run Test
              </Button>
            </div>
          </CardHeader>

          {/* Node Pipeline */}
          <div className="rounded-xl border border-[#747982]/25 bg-[#0A0A0A] p-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
              {/* Trigger Node */}
              <div className="rounded-xl border border-[#E8DFC8]/40 bg-[#0A0A0A] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#E8DFC8]">
                    01 · Trigger
                  </span>
                  <Webhook className="h-3.5 w-3.5 text-[#E8DFC8]" />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#F5F5F2]">
                  {selectedFlow.trigger}
                </p>
              </div>

              <ArrowRight className="hidden md:block h-4 w-4 text-[#747982]" />

              {/* AI Node */}
              <div className="rounded-xl border border-[#86B9D5]/45 bg-[#0A0A0A] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#86B9D5]">
                    02 · Engine
                  </span>
                  <Bot className="h-3.5 w-3.5 text-[#86B9D5]" />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#F5F5F2]">
                  {selectedFlow.action}
                </p>
              </div>

              <ArrowRight className="hidden md:block h-4 w-4 text-[#747982]" />

              {/* Output Node */}
              <div className="rounded-xl border border-[#78B89A]/40 bg-[#0A0A0A] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#78B89A]">
                    03 · Dispatch
                  </span>
                  <Zap className="h-3.5 w-3.5 text-[#78B89A]" />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#F5F5F2]">
                  {selectedFlow.output}
                </p>
              </div>
            </div>
          </div>

          {/* Execution Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#747982]/20 bg-[#0E0E0E]/70 p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC]">
                <Activity className="h-3.5 w-3.5 text-[#86B9D5]" />
                Avg Latency
              </div>
              <p className="mt-1.5 font-mono text-lg font-bold text-[#F5F5F2]">
                {selectedFlow.latency}
              </p>
            </div>
            <div className="rounded-lg border border-[#747982]/20 bg-[#0E0E0E]/70 p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#78B89A]" />
                Success Rate
              </div>
              <p className="mt-1.5 font-mono text-lg font-bold text-[#F5F5F2]">99.4%</p>
            </div>
            <div className="rounded-lg border border-[#747982]/20 bg-[#0E0E0E]/70 p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC]">
                <FileText className="h-3.5 w-3.5 text-[#E8DFC8]" />
                Total Runs
              </div>
              <p className="mt-1.5 font-mono text-lg font-bold text-[#F5F5F2]">
                {selectedFlow.runs}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Automation Flow"
        description="Define a trigger and AI action pipeline."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Workflow Name"
            placeholder="e.g., Client Brief → Task Queue"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
          <Input
            label="Trigger Event"
            value={newTrigger}
            onChange={(e) => setNewTrigger(e.target.value)}
          />
          <Input
            label="AI Action"
            value={newAction}
            onChange={(e) => setNewAction(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" leftIcon={<Workflow className="h-3.5 w-3.5" />}>
              Deploy Flow
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
