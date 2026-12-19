import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Check,
  Copy,
  MessageSquarePlus,
  Send,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Button, Card, Skeleton, useToast } from '@/components/ui';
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
    title: 'New conversation',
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
 * Contextual AI Assistant with multi-thread history, suggested prompts, and copy controls.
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
  const [isReplying, setIsReplying] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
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
      setInputError('Enter a message before sending.');
      return;
    }
    setInputError('');
    setInput('');
    void sendMessage(trimmed, activeThread.id);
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
          ? { ...thr, title: 'New conversation', updatedAt: 'Cleared', messages: [] }
          : thr,
      ),
    );
    pushToast({ title: 'Conversation cleared', tone: 'info' });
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1E2433]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#F8FAFC] font-display">
              AI Assistant
            </h2>
            <Badge variant="demo">Demo Simulation</Badge>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Context-aware studio assistant connected to your local task queue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<MessageSquarePlus className="h-3.5 w-3.5" />}
            onClick={handleNewThread}
          >
            New Thread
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
        {/* Conversation History Sidebar */}
        <Card padding="sm" className="lg:col-span-3 flex flex-col max-h-[600px]">
          <p className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
            Threads ({threads.length})
          </p>
          <div className="flex-1 overflow-y-auto space-y-1 mt-1">
            {threads.map((thread) => {
              const isSelected = thread.id === activeThread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveThreadId(thread.id)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-white border-white text-[#090A0F]'
                      : 'bg-transparent border-transparent text-[#94A3B8] hover:bg-[#151926] hover:text-[#F8FAFC]',
                  )}
                >
                  <p className="text-xs font-medium truncate">{thread.title}</p>
                  <p className="text-[10px] font-mono text-[#64748B] mt-0.5">
                    {thread.messages.length} msgs · {thread.updatedAt}
                  </p>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Main Chat Surface */}
        <Card padding="none" className="lg:col-span-9 flex flex-col h-[600px] overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {activeThread.messages.length === 0 && !isReplying ? (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-8">
                <div className="h-11 w-11 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] mb-4">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[#F8FAFC] font-display">
                  How can Nexa help today?
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                  Ask about your active tasks, draft agendas, or structure next steps.
                  Responses in this preview are simulated locally.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full mt-6">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt, activeThread.id)}
                      className="text-left p-3 rounded-lg bg-[#151926] border border-[#1E2433] hover:border-[#2E374D] hover:bg-[#151926] text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {activeThread.messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={cn('flex gap-3', isUser ? 'justify-end' : 'justify-start')}
                    >
                      {!isUser && (
                        <div className="h-7 w-7 rounded-lg bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] shrink-0 mt-0.5">
                          <Bot className="h-3.5 w-3.5" />
                        </div>
                      )}
                      <div
                        className={cn(
                          'max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed',
                          isUser
                            ? 'bg-[#6366F1]/20 border border-[#6366F1]/35 text-[#F8FAFC]'
                            : 'bg-[#151926] border border-[#1E2433] text-[#CBD5E1]',
                        )}
                      >
                        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                          {msg.content}
                        </pre>
                        <div className="flex items-center justify-between gap-4 mt-2 pt-1.5 border-t border-[#1E2433]">
                          <span className="font-mono text-[10px] text-[#64748B]">
                            {msg.timestamp}
                            {msg.mode === 'demo' && ' · Demo'}
                          </span>
                          {!isUser && (
                            <button
                              type="button"
                              onClick={() => void handleCopyMessage(msg)}
                              className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-3 w-3 text-[#10B981]" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copy
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                      {isUser && (
                        <div className="h-7 w-7 rounded-lg bg-[#151926] border border-[#2E374D] flex items-center justify-center text-[#F8FAFC] shrink-0 mt-0.5">
                          <User className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {isReplying && (
                  <div className="flex gap-3">
                    <div className="h-7 w-7 rounded-lg bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] shrink-0">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="w-64 rounded-xl px-4 py-3 bg-[#151926] border border-[#1E2433] space-y-2">
                      <Skeleton className="h-3 w-4/5" />
                      <Skeleton className="h-3 w-3/5" />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t border-[#1E2433] bg-[#10131C]"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder="Ask Nexa Assistant..."
                aria-label="Message Nexa Assistant"
                className="flex-1 bg-[#090A0F] border border-[#1E2433] rounded-lg px-3.5 py-2 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#6366F1]"
              />
              <Button
                type="submit"
                isLoading={isReplying}
                leftIcon={<Send className="h-3.5 w-3.5" />}
              >
                Send
              </Button>
            </div>
            {inputError && <p className="text-xs text-[#FDA4AF] mt-1.5">{inputError}</p>}
          </form>
        </Card>
      </div>
    </motion.div>
  );
}
