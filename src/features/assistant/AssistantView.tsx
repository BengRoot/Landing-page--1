import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Check,
  Copy,
  Cpu,
  MessageSquarePlus,
  Paperclip,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Button, Card, FormattedText, Skeleton, useToast } from '@/components/ui';
import GradientText from '@/components/ui/GradientText';
import { cn } from '@/lib/cn';
import { createId } from '@/lib/createId';
import { generateAssistantReply } from '@/services/aiClient';
import type { AssistantThread, ChatMessage } from './types';

const THREADS_KEY = 'vellum.assistant.threads.v1';

const SUGGESTED_PROMPTS = [
  'Summarize my urgent tasks into a client status update',
  'Draft a 30-minute sprint kickoff agenda',
  'How should I prioritize today’s studio backlog?',
  'Outline a clean handoff checklist for a client deliverable',
];

function createEmptyThread(): AssistantThread {
  return {
    id: createId('thr'),
    title: 'New session',
    updatedAt: 'Just now',
    messages: [],
  };
}

function loadThreads(): AssistantThread[] {
  try {
    const raw = window.localStorage.getItem(THREADS_KEY);
    if (!raw) return [createEmptyThread()];
    const parsed = JSON.parse(raw) as AssistantThread[];
    if (!Array.isArray(parsed) || parsed.length === 0) return [createEmptyThread()];

    const seenIds = new Set<string>();
    return parsed.map((thread) => {
      const id =
        typeof thread.id === 'string' && !seenIds.has(thread.id)
          ? thread.id
          : createId('thr');
      seenIds.add(id);
      return { ...thread, id };
    });
  } catch {
    return [createEmptyThread()];
  }
}

/**
 * CARBON VELOCITY Intelligence Cockpit — contextual AI Assistant with multi-thread history,
 * regenerate/copy controls, file context attachment, and telemetry processing visualization.
 */
export function AssistantView() {
  const {
    tasks,
    pendingAssistantPrompt,
    clearPendingAssistantPrompt,
    recordAssistantInteraction,
  } = useWorkspace();
  const { pushToast } = useToast();

  const [threads, setThreads] = useState<AssistantThread[]>(() => {
    const existing = loadThreads();
    if (pendingAssistantPrompt) {
      const fresh = createEmptyThread();
      return [fresh, ...existing];
    }
    return existing;
  });
  const [activeThreadId, setActiveThreadId] = useState<string>(() => threads[0].id);
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [attachedName, setAttachedName] = useState<string | null>(null);
  const [isReplying, setIsReplying] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const consumedPromptRef = useRef(false);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? threads[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(THREADS_KEY, JSON.stringify(threads));
    } catch {
      // Ignore storage errors
    }
  }, [threads]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeThread?.messages.length, isReplying]);

  const sendMessage = useCallback(
    async (text: string, targetThreadId: string) => {
      const trimmed = text.trim();
      if (trimmed.length < 2) return;

      const userMsg: ChatMessage = {
        id: createId('msg'),
        role: 'user',
        content: trimmed,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setThreads((prev) =>
        prev.map((thr) => {
          if (thr.id !== targetThreadId) return thr;
          const isFirst = thr.messages.length === 0;
          return {
            ...thr,
            title: isFirst ? trimmed.slice(0, 38) + (trimmed.length > 38 ? '…' : '') : thr.title,
            updatedAt: 'Just now',
            messages: [...thr.messages, userMsg],
          };
        }),
      );

      setIsReplying(true);
      try {
        const pendingTasks = tasks.filter((t) => t.status !== 'done');
        const urgentTaskTitles = pendingTasks
          .filter((t) => t.priority === 'urgent')
          .map((t) => t.title);

        const reply = await generateAssistantReply(trimmed, {
          pendingTaskCount: pendingTasks.length,
          urgentTaskTitles,
        });

        const assistantMsg: ChatMessage = {
          id: createId('msg'),
          role: 'assistant',
          content: reply.content,
          mode: reply.mode,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        setThreads((prev) =>
          prev.map((thr) =>
            thr.id === targetThreadId
              ? {
                  ...thr,
                  updatedAt: 'Just now',
                  messages: [...thr.messages, assistantMsg],
                }
              : thr,
          ),
        );
        recordAssistantInteraction(trimmed.slice(0, 50), reply.mode);
      } catch {
        pushToast({
          title: 'Assistant unavailable',
          description: 'Failed to generate a response.',
          tone: 'error',
        });
      } finally {
        setIsReplying(false);
      }
    },
    [tasks, recordAssistantInteraction, pushToast],
  );

  // Consume prompt queued from Dashboard or Command Palette once on mount
  useEffect(() => {
    if (!pendingAssistantPrompt || consumedPromptRef.current) return;
    consumedPromptRef.current = true;
    const queued = pendingAssistantPrompt;
    const targetId = activeThreadId;
    const timer = window.setTimeout(() => {
      clearPendingAssistantPrompt();
      void sendMessage(queued, targetId);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pendingAssistantPrompt, activeThreadId, clearPendingAssistantPrompt, sendMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed.length < 2) {
      setInputError('Enter a command or message before sending.');
      return;
    }
    const finalPrompt = attachedName ? `[Context: ${attachedName}] ${trimmed}` : trimmed;
    setInputError('');
    setInput('');
    setAttachedName(null);
    void sendMessage(finalPrompt, activeThread.id);
  };

  const handleNewThread = () => {
    const fresh = createEmptyThread();
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(fresh.id);
    setInput('');
    setInputError('');
  };

  const handleClearActiveThread = () => {
    setThreads((prev) =>
      prev.map((thr) =>
        thr.id === activeThread.id
          ? { ...thr, title: 'New session', updatedAt: 'Cleared', messages: [] }
          : thr,
      ),
    );
    pushToast({ title: 'Session cleared', tone: 'info' });
  };

  const handleCopyMessage = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      pushToast({ title: 'Response copied', tone: 'success' });
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      pushToast({ title: 'Clipboard unavailable', tone: 'error' });
    }
  };

  const handleRegenerateLast = () => {
    const lastUserMsg = [...activeThread.messages].reverse().find((m) => m.role === 'user');
    if (lastUserMsg && !isReplying) {
      void sendMessage(lastUserMsg.content, activeThread.id);
    }
  };

  const openTaskCount = tasks.filter((t) => t.status !== 'done').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-5"
    >
      {/* Cockpit Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#747982]/22">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#86B9D5] shadow-[0_0_10px_#86B9D5]" />
            <h2 className="text-2xl font-bold text-[#F5F5F2] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F5F5F2']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Intelligence Cockpit
              </GradientText>
            </h2>
            <Badge variant="cyan">Context Linked</Badge>
          </div>
          <p className="text-xs text-[#A5A7AC] mt-1">
            Workspace-aware AI command interface synced with {openTaskCount} active tasks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<MessageSquarePlus className="h-3.5 w-3.5" />}
            onClick={handleNewThread}
          >
            New Session
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={activeThread.messages.length === 0}
            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
            onClick={handleClearActiveThread}
          >
            Clear
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Conversation Navigation Sidebar */}
        <Card padding="sm" className="lg:col-span-3 flex flex-col max-h-[640px]">
          <div className="flex items-center justify-between px-2 py-1.5 border-b border-[#747982]/20 mb-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7AC]">
              Sessions ({threads.length})
            </p>
            <Cpu className="h-3.5 w-3.5 text-[#86B9D5]" />
          </div>
          <div className="flex-1 overflow-y-auto space-y-1">
            {threads.map((thread) => {
              const isSelected = thread.id === activeThread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveThreadId(thread.id)}
                  className={cn(
                    'relative w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-[#0E0E0E] border-[#E8DFC8]/50 text-[#F5F5F2]'
                      : 'bg-transparent border-transparent text-[#A5A7AC] hover:bg-[#0E0E0E]/60 hover:text-[#F5F5F2]',
                  )}
                >
                  {isSelected && (
                    <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-[#E8DFC8]" />
                  )}
                  <p className="text-xs font-medium truncate">{thread.title}</p>
                  <p className="text-[10px] font-mono text-[#747982] mt-0.5">
                    {thread.messages.length} msgs · {thread.updatedAt}
                  </p>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Central Intelligence Surface */}
        <Card padding="none" className="lg:col-span-9 flex flex-col h-[640px] overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {activeThread.messages.length === 0 && !isReplying ? (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-8">
                <div className="h-12 w-12 rounded-xl bg-[#86B9D5]/12 border border-[#86B9D5]/35 flex items-center justify-center text-[#86B9D5] mb-4">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#F5F5F2] font-display">
                  Nexa Intelligence Ready
                </h3>
                <p className="text-xs text-[#A5A7AC] mt-1.5 leading-relaxed">
                  Query active deliverables, synthesize client briefs, or map execution sequences.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mt-6">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt, activeThread.id)}
                      className="text-left p-3.5 rounded-xl bg-[#0E0E0E] border border-[#747982]/25 hover:border-[#86B9D5]/50 text-xs text-[#D8CCB9] hover:text-[#F5F5F2] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {activeThread.messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isLastAssistant =
                    !isUser && idx === activeThread.messages.length - 1;
                  return (
                    <div
                      key={msg.id}
                      className={cn('flex gap-3', isUser ? 'justify-end' : 'justify-start')}
                    >
                      {!isUser && (
                        <div className="h-7 w-7 rounded-lg bg-[#86B9D5]/12 border border-[#86B9D5]/35 flex items-center justify-center text-[#86B9D5] shrink-0 mt-0.5">
                          <Bot className="h-3.5 w-3.5" />
                        </div>
                      )}
                      <div
                        className={cn(
                          'max-w-[82%] rounded px-4 py-3 text-sm leading-relaxed',
                          isUser
                            ? 'bg-[#7C5CFF]/15 border border-[#7C5CFF]/35 text-[#F6F5F1]'
                            : 'bg-[#07080A] border border-white/[0.085] text-[#D1D5DB]',
                        )}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap text-sm leading-relaxed">
                            {msg.content}
                          </p>
                        ) : (
                          <FormattedText content={msg.content} size="sm" />
                        )}
                        <div className="flex items-center justify-between gap-4 mt-2.5 pt-2 border-t border-[#747982]/20">
                          <span className="font-mono text-[10px] text-[#747982]">
                            {msg.timestamp}
                            {msg.mode === 'demo' && ' · Telemetry Sim'}
                          </span>
                          {!isUser && (
                            <div className="flex items-center gap-3">
                              {isLastAssistant && (
                                <button
                                  type="button"
                                  onClick={handleRegenerateLast}
                                  disabled={isReplying}
                                  className="inline-flex items-center gap-1 text-[11px] text-[#A5A7AC] hover:text-[#86B9D5] cursor-pointer disabled:opacity-40"
                                >
                                  <RefreshCw className="h-3 w-3" />
                                  Regenerate
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => void handleCopyMessage(msg)}
                                className="inline-flex items-center gap-1 text-[11px] text-[#A5A7AC] hover:text-[#F5F5F2] cursor-pointer"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-[#78B89A]" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      {isUser && (
                        <div className="h-7 w-7 rounded-lg bg-[#0E0E0E] border border-[#747982]/35 flex items-center justify-center text-[#F5F5F2] shrink-0 mt-0.5">
                          <User className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {isReplying && (
                  <div className="flex gap-3">
                    <div className="h-7 w-7 rounded-lg bg-[#86B9D5]/15 border border-[#86B9D5]/40 flex items-center justify-center text-[#86B9D5] shrink-0">
                      <Bot className="h-3.5 w-3.5 animate-pulse" />
                    </div>
                    <div className="w-72 rounded-xl px-4 py-3 bg-[#0E0E0E] border border-[#86B9D5]/30 space-y-2">
                      <div className="flex items-center gap-2 font-mono text-[10px] text-[#86B9D5]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#86B9D5] animate-ping" />
                        Synthesizing telemetry...
                      </div>
                      <Skeleton className="h-3 w-4/5" />
                      <Skeleton className="h-3 w-3/5" />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Prompt Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t border-[#747982]/22 bg-[#0A0A0A]"
          >
            {attachedName && (
              <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-[#86B9D5]/35 bg-[#86B9D5]/10 px-2.5 py-1 font-mono text-[11px] text-[#86B9D5]">
                <Paperclip className="h-3 w-3" />
                <span>{attachedName}</span>
                <button
                  type="button"
                  onClick={() => setAttachedName(null)}
                  className="text-[#A5A7AC] hover:text-[#F5F5F2] cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAttachedName(file.name);
                    pushToast({ title: 'Context attached', description: file.name, tone: 'info' });
                  }
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Attach file context"
                aria-label="Attach file"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#747982]/30 bg-[#0A0A0A] text-[#A5A7AC] transition-colors hover:border-[#86B9D5]/50 hover:text-[#F5F5F2]"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder="Enter command or query for Nexa Intelligence..."
                aria-label="Message Nexa Assistant"
                className="flex-1 h-10 bg-[#0A0A0A] border border-[#747982]/30 rounded-lg px-3.5 text-sm text-[#F5F5F2] placeholder:text-[#747982] focus:outline-none focus:border-[#86B9D5]"
              />
              <Button
                type="submit"
                isLoading={isReplying}
                leftIcon={<Send className="h-3.5 w-3.5" />}
                className="h-10"
              >
                Send
              </Button>
            </div>
            {inputError && <p className="text-xs text-[#D77C78] mt-1.5">{inputError}</p>}
          </form>
        </Card>
      </div>
    </motion.div>
  );
}
