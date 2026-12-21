import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Download,
  LoaderCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Button, Card, FormattedText, useToast } from '@/components/ui';
import { createId } from '@/lib/createId';
import { generateAssistantReply, type AssistantReplyResult } from '@/services/aiClient';

const STARTER_PROMPTS = [
  'Summarize urgent tasks',
  'Draft a kickoff agenda',
  'What should I focus on next?',
];

interface AssistantTurn extends AssistantReplyResult {
  id: string;
  prompt: string;
}

interface StreamingTurn {
  prompt: string;
  content: string;
}

/**
 * CARBON VELOCITY inline AI command bar with simulated streaming thread panel.
 */
export function AssistantEntryCard() {
  const {
    tasks,
    launchAssistantWithPrompt,
    recordAssistantInteraction,
  } = useWorkspace();
  const { pushToast } = useToast();
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState('');
  const [threadOpen, setThreadOpen] = useState(false);
  const [preferLive, setPreferLive] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingTurn, setStreamingTurn] = useState<StreamingTurn | null>(null);
  const [turns, setTurns] = useState<AssistantTurn[]>([]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const latestTurn = turns[turns.length - 1];

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [turns.length, streamingTurn?.content]);

  const sendPrompt = async (value: string) => {
    const trimmed = value.trim();
    if (trimmed.length < 3) {
      setError('Enter at least 3 characters to start a response.');
      return;
    }

    setError('');
    setPrompt('');
    setThreadOpen(true);
    setIsGenerating(true);
    setStreamingTurn({ prompt: trimmed, content: '' });

    try {
      const openTasks = tasks.filter((task) => task.status !== 'done');
      const urgentTaskTitles = openTasks
        .filter((task) => task.priority === 'urgent')
        .map((task) => task.title);
      const result = await generateAssistantReply(
        trimmed,
        { pendingTaskCount: openTasks.length, urgentTaskTitles },
        { useLive: preferLive },
      );

      for (let index = 0; index < result.content.length; index += 14) {
        setStreamingTurn({
          prompt: trimmed,
          content: result.content.slice(0, index + 14),
        });
        await new Promise((resolve) => window.setTimeout(resolve, 12));
      }

      setTurns((current) => [
        ...current,
        { id: createId('reply'), prompt: trimmed, ...result },
      ].slice(-8));
      setStreamingTurn(null);
      recordAssistantInteraction(trimmed.slice(0, 50), result.mode);

      if (preferLive && result.mode === 'demo') {
        pushToast({
          title: 'Showing a demo response',
          description: 'Live AI is not configured on this server yet.',
          tone: 'info',
        });
      }
    } catch {
      setStreamingTurn(null);
      pushToast({
        title: 'Assistant unavailable',
        description: 'The response could not be generated. Try again.',
        tone: 'error',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendPrompt(prompt);
  };

  const handleCopy = async () => {
    if (!latestTurn) return;
    try {
      await navigator.clipboard.writeText(latestTurn.content);
      setCopied(true);
      pushToast({ title: 'Response copied', tone: 'success' });
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      pushToast({
        title: 'Clipboard unavailable',
        description: 'Select and copy the response manually.',
        tone: 'error',
      });
    }
  };

  const handleExport = () => {
    if (turns.length === 0) return;
    const markdown = turns
      .map((turn) => `## ${turn.prompt}\n\n${turn.content}`)
      .join('\n\n---\n\n');
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nexa-assistant-thread.md';
    link.click();
    URL.revokeObjectURL(url);
    pushToast({ title: 'Thread exported', description: 'Markdown file downloaded.', tone: 'success' });
  };

  return (
    <Card
      padding="lg"
      className="relative bg-[#0F1116] border-white/[0.1] border-t-2 border-t-[#7C5CFF]"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-[#7C5CFF]/40 bg-[#7C5CFF]/12 text-[#9E87FF]">
            <Bot className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-[#F6F5F1]">
              Vellum Intelligence Command
            </h3>
            <p className="text-[11px] text-[#9EA3AE]">
              Query active tasks, generate executive briefs, or launch the full cockpit.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#9EA3AE]">
            {preferLive ? 'Live route' : 'Demo'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={preferLive}
            aria-label="Toggle live AI mode"
            onClick={() => setPreferLive((value) => !value)}
            className={`relative h-5 w-9 cursor-pointer rounded-full border transition-colors ${
              preferLive
                ? 'border-[#38BDF8] bg-[#38BDF8]/30'
                : 'border-white/[0.16] bg-[#07080A]'
            }`}
          >
            <span
              className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-[#F6F5F1] shadow transition-transform ${
                preferLive ? 'translate-x-[17px]' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            ref={inputRef}
            type="text"
            value={prompt}
            onChange={(event) => {
              setPrompt(event.target.value);
              if (error) setError('');
            }}
            placeholder="Issue an AI command: priorities, plans, or client updates…"
            aria-label="Prompt for Vellum Assistant"
            aria-invalid={Boolean(error)}
            className="h-10 min-w-0 flex-1 rounded border border-white/[0.1] bg-[#07080A] px-3.5 text-sm text-[#F6F5F1] outline-none transition-all placeholder:text-[#5C626E] hover:border-white/[0.2] focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]/35"
          />
          <Button
            type="submit"
            isLoading={isGenerating}
            leftIcon={<Send className="h-3.5 w-3.5" />}
            className="h-10 px-5"
          >
            Execute
          </Button>
          {turns.length > 0 && (
            <Button
              variant="secondary"
              type="button"
              className="h-10"
              onClick={() => setThreadOpen((open) => !open)}
              aria-expanded={threadOpen}
            >
              {threadOpen ? 'Hide thread' : 'View thread'}
            </Button>
          )}
        </div>
        {error && <p className="text-xs text-[#FCA5A5]">{error}</p>}
      </form>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C626E]">
          Presets
        </span>
        {STARTER_PROMPTS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setPrompt(item);
              inputRef.current?.focus();
            }}
            className="cursor-pointer rounded border border-white/[0.085] bg-[#07080A] px-2.5 py-1 text-[11px] text-[#9EA3AE] transition-colors hover:border-[#7C5CFF]/45 hover:text-[#F6F5F1]"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Expandable Downward Telemetry Console */}
      <AnimatePresence initial={false}>
        {threadOpen && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Vellum Assistant thread"
            className="overflow-hidden"
          >
            <div className="mt-5 flex max-h-[420px] flex-col overflow-hidden rounded border border-white/[0.1] bg-[#07080A]">
              <header className="flex items-center justify-between gap-3 border-b border-white/[0.085] bg-[#141821] px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6F5F1]">
                    Command Output
                  </p>
                  <Badge variant={latestTurn?.mode === 'live' ? 'success' : 'cyan'}>
                    {latestTurn?.mode === 'live' ? 'Live' : 'Demo'}
                  </Badge>
                  <span className="hidden truncate font-mono text-[10px] text-[#5C626E] sm:inline">
                    {preferLive
                      ? 'Live route selected · server key required'
                      : 'Workspace telemetry context'}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      launchAssistantWithPrompt(
                        prompt.trim() ||
                          latestTurn?.prompt ||
                          'Help me prioritize my workspace',
                      )
                    }
                    title="Open full Intelligence Cockpit"
                    aria-label="Open full Assistant module"
                    className="cursor-pointer rounded p-1.5 text-[#9EA3AE] transition-colors hover:bg-[#0F1116] hover:text-[#F6F5F1]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setThreadOpen(false)}
                    aria-label="Close assistant thread"
                    className="cursor-pointer rounded p-1.5 text-[#9EA3AE] transition-colors hover:bg-[#0F1116] hover:text-[#F6F5F1]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </header>

              <div ref={threadRef} className="min-h-36 flex-1 space-y-4 overflow-y-auto p-4">
                {turns.length === 0 && !streamingTurn && (
                  <div className="flex h-full min-h-28 flex-col items-center justify-center text-center">
                    <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                    <p className="mt-2 text-xs font-medium text-[#F6F5F1]">
                      Ready for operational commands.
                    </p>
                    <p className="mt-1 max-w-xs text-[11px] leading-5 text-[#9EA3AE]">
                      Ask about priorities, draft a client update, or plan your next sprint.
                    </p>
                  </div>
                )}
                {turns.map((turn) => (
                  <div key={turn.id} className="space-y-2.5">
                    <p className="ml-auto w-fit max-w-[88%] rounded border border-[#7C5CFF]/35 bg-[#7C5CFF]/15 px-3 py-2 text-xs leading-5 text-[#F6F5F1]">
                      {turn.prompt}
                    </p>
                    <div className="rounded border border-white/[0.085] bg-[#0F1116] px-3.5 py-3">
                      <FormattedText content={turn.content} size="xs" />
                      <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-[#38BDF8]">
                        {turn.mode === 'live' ? 'Live response' : 'Demo response'}
                      </p>
                    </div>
                  </div>
                ))}
                {streamingTurn && (
                  <div className="space-y-2.5">
                    <p className="ml-auto w-fit max-w-[88%] rounded border border-[#7C5CFF]/35 bg-[#7C5CFF]/15 px-3 py-2 text-xs leading-5 text-[#F6F5F1]">
                      {streamingTurn.prompt}
                    </p>
                    <div className="rounded border border-[#38BDF8]/30 bg-[#0F1116] px-3.5 py-3">
                      {streamingTurn.content.length > 0 && (
                        <FormattedText content={streamingTurn.content} size="xs" />
                      )}
                      {isGenerating && streamingTurn.content.length > 0 && (
                        <span className="mt-1 inline-block h-3 w-1 animate-pulse bg-[#38BDF8]" />
                      )}
                      {streamingTurn.content.length === 0 && (
                        <span className="inline-flex items-center gap-2 text-[11px] text-[#38BDF8]">
                          <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                          Processing workspace telemetry…
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <footer className="flex items-center justify-between border-t border-white/[0.085] bg-[#0F1116] px-4 py-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] tabular-nums text-[#9EA3AE]">
                  Context · {tasks.filter((task) => task.status !== 'done').length} open tasks
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    disabled={!latestTurn}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-[10px] text-[#9EA3AE] transition-colors hover:bg-[#141821] hover:text-[#F6F5F1] disabled:opacity-40"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 text-[#10B981]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handleExport}
                    disabled={turns.length === 0}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-[10px] text-[#9EA3AE] transition-colors hover:bg-[#141821] hover:text-[#F6F5F1] disabled:opacity-40"
                  >
                    <Download className="h-3 w-3" />
                    Export .md
                  </button>
                </div>
              </footer>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </Card>
  );
}
