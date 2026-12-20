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
import { Badge, Button, Card, useToast } from '@/components/ui';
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
    <Card padding="lg" carbon className="relative">
      <AnimatePresence>
        {threadOpen && (
          <motion.section
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            aria-label="Nexa Assistant thread"
            className="absolute bottom-[calc(100%+12px)] right-0 z-40 flex max-h-[min(68vh,560px)] w-full flex-col overflow-hidden rounded-2xl border border-[#747982]/40 bg-[#17191E]/98 shadow-[0_24px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:w-[min(560px,calc(100vw-2rem))]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-[#747982]/25 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#86B9D5]/40 bg-[#86B9D5]/12 text-[#86B9D5]">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F5F5F2]">Intelligence Cockpit</p>
                  <p className="mt-0.5 truncate text-[10px] text-[#A5A7AC]">
                    {preferLive
                      ? 'Live route selected · server key required'
                      : 'Workspace telemetry context'}
                  </p>
                </div>
                <Badge variant={latestTurn?.mode === 'live' ? 'success' : 'cyan'}>
                  {latestTurn?.mode === 'live' ? 'Live' : 'Demo'}
                </Badge>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => launchAssistantWithPrompt(prompt.trim() || latestTurn?.prompt || 'Help me prioritize my workspace')}
                  title="Open full Intelligence Cockpit"
                  aria-label="Open full Assistant module"
                  className="rounded-lg p-2 text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setThreadOpen(false)}
                  aria-label="Close assistant thread"
                  className="rounded-lg p-2 text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div ref={threadRef} className="min-h-36 flex-1 space-y-4 overflow-y-auto p-4">
              {turns.length === 0 && !streamingTurn && (
                <div className="flex h-full min-h-32 flex-col items-center justify-center text-center">
                  <Sparkles className="h-5 w-5 text-[#86B9D5]" />
                  <p className="mt-2 text-xs font-medium text-[#F5F5F2]">
                    Ready for operational commands.
                  </p>
                  <p className="mt-1 max-w-xs text-[11px] leading-5 text-[#A5A7AC]">
                    Ask about priorities, draft a client update, or plan your next sprint.
                  </p>
                </div>
              )}
              {turns.map((turn) => (
                <div key={turn.id} className="space-y-2.5">
                  <p className="ml-auto w-fit max-w-[88%] rounded-xl border border-[#C5B9A5]/35 bg-[#C5B9A5]/12 px-3 py-2 text-xs leading-5 text-[#F5F5F2]">
                    {turn.prompt}
                  </p>
                  <div className="rounded-xl border border-[#747982]/25 bg-[#202329] px-3.5 py-3">
                    <p className="whitespace-pre-wrap text-xs leading-6 text-[#D8CCB9]">
                      {turn.content}
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-[#86B9D5]">
                      {turn.mode === 'live' ? 'Live response' : 'Demo response'}
                    </p>
                  </div>
                </div>
              ))}
              {streamingTurn && (
                <div className="space-y-2.5">
                  <p className="ml-auto w-fit max-w-[88%] rounded-xl border border-[#C5B9A5]/35 bg-[#C5B9A5]/12 px-3 py-2 text-xs leading-5 text-[#F5F5F2]">
                    {streamingTurn.prompt}
                  </p>
                  <div className="rounded-xl border border-[#86B9D5]/30 bg-[#202329] px-3.5 py-3">
                    <p className="whitespace-pre-wrap text-xs leading-6 text-[#D8CCB9]">
                      {streamingTurn.content}
                      {isGenerating && (
                        <span className="ml-1 inline-block h-3 w-1 animate-pulse bg-[#86B9D5] align-middle" />
                      )}
                    </p>
                    {streamingTurn.content.length === 0 && (
                      <span className="inline-flex items-center gap-2 text-[11px] text-[#86B9D5]">
                        <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                        Processing workspace telemetry…
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <footer className="flex items-center justify-between border-t border-[#747982]/25 px-4 py-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A5A7AC]">
                Context · {tasks.filter((task) => task.status !== 'done').length} open tasks
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  disabled={!latestTurn}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2] disabled:opacity-40"
                >
                  {copied ? <Check className="h-3 w-3 text-[#78B89A]" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleExport}
                  disabled={turns.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] text-[#A5A7AC] transition-colors hover:bg-[#202329] hover:text-[#F5F5F2] disabled:opacity-40"
                >
                  <Download className="h-3 w-3" />
                  Export .md
                </button>
              </div>
            </footer>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#86B9D5]/40 bg-[#86B9D5]/12 text-[#86B9D5]">
            <Bot className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-[#F5F5F2]">
              Nexa Intelligence Command
            </h3>
            <p className="text-[11px] text-[#A5A7AC]">
              Query active tasks, generate executive briefs, or launch the full cockpit.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC]">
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
                ? 'border-[#86B9D5] bg-[#86B9D5]/30'
                : 'border-[#747982]/40 bg-[#202329]'
            }`}
          >
            <span
              className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-[#F5F5F2] shadow transition-transform ${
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
            aria-label="Prompt for Nexa Assistant"
            aria-invalid={Boolean(error)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-[#747982]/30 bg-[#101114] px-4 text-sm text-[#F5F5F2] outline-none transition-all placeholder:text-[#747982] hover:border-[#747982]/55 focus:border-[#86B9D5] focus:ring-1 focus:ring-[#86B9D5]/40"
          />
          <Button
            type="submit"
            isLoading={isGenerating}
            leftIcon={<Send className="h-3.5 w-3.5" />}
            className="h-11 rounded-xl px-5"
          >
            Execute
          </Button>
          {turns.length > 0 && (
            <Button
              variant="secondary"
              type="button"
              className="h-11 rounded-xl"
              onClick={() => setThreadOpen((open) => !open)}
              aria-expanded={threadOpen}
            >
              {threadOpen ? 'Hide thread' : 'View thread'}
            </Button>
          )}
        </div>
        {error && <p className="text-xs text-[#D77C78]">{error}</p>}
      </form>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#747982]">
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
            className="cursor-pointer rounded-md border border-[#747982]/25 bg-[#202329] px-2.5 py-1 text-[11px] text-[#D8CCB9] transition-colors hover:border-[#86B9D5]/45 hover:text-[#F5F5F2]"
          >
            {item}
          </button>
        ))}
      </div>
    </Card>
  );
}
