import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckSquare,
  Copy,
  History,
  PenLine,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
  Textarea,
  useToast,
} from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  generateWriterDraft,
  type ContentType,
  type WritingLength,
  type WritingTone,
} from '@/services/aiClient';
import type { WriterHistoryItem } from './types';

const HISTORY_KEY = 'vellum.writer.history.v1';

const CONTENT_TYPES: { id: ContentType; label: string }[] = [
  { id: 'proposal', label: 'Proposal' },
  { id: 'executive_brief', label: 'Executive Brief' },
  { id: 'client_email', label: 'Client Email' },
  { id: 'product_spec', label: 'Product Spec' },
  { id: 'release_note', label: 'Release Note' },
];

const TONES: { id: WritingTone; label: string }[] = [
  { id: 'editorial', label: 'Editorial' },
  { id: 'direct', label: 'Direct' },
  { id: 'persuasive', label: 'Persuasive' },
  { id: 'technical', label: 'Technical' },
];

const LENGTHS: { id: WritingLength; label: string }[] = [
  { id: 'concise', label: 'Concise' },
  { id: 'standard', label: 'Standard' },
  { id: 'detailed', label: 'Detailed' },
];

function loadHistory(): WriterHistoryItem[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * AI Writer workspace with structured controls, output preview, and generation history.
 */
export function WriterView() {
  const { recordWriterGeneration, addTask } = useWorkspace();
  const { pushToast } = useToast();

  const [prompt, setPrompt] = useState('');
  const [promptError, setPromptError] = useState('');
  const [contentType, setContentType] = useState<ContentType>('proposal');
  const [tone, setTone] = useState<WritingTone>('editorial');
  const [length, setLength] = useState<WritingLength>('standard');

  const [isGenerating, setIsGenerating] = useState(false);
  const [activeDraft, setActiveDraft] = useState<WriterHistoryItem | null>(null);
  const [history, setHistory] = useState<WriterHistoryItem[]>(loadHistory);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const runGeneration = async (targetPrompt: string) => {
    setIsGenerating(true);
    try {
      const result = await generateWriterDraft({
        prompt: targetPrompt,
        contentType,
        tone,
        length,
      });

      const entry: WriterHistoryItem = {
        id: `drf-${Date.now()}`,
        title: result.title,
        prompt: targetPrompt,
        contentType,
        tone,
        length,
        content: result.content,
        wordCount: result.wordCount,
        createdAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setActiveDraft(entry);
      setHistory((prev) => [entry, ...prev.slice(0, 14)]);
      recordWriterGeneration(result.wordCount, result.title);
      pushToast({
        title: 'Draft generated (Demo)',
        description: `${result.wordCount} words ready in the preview canvas.`,
        tone: 'success',
      });
    } catch {
      pushToast({
        title: 'Generation failed',
        description: 'Could not generate draft. Please try again.',
        tone: 'error',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 8) {
      setPromptError('Describe what you want to write (at least 8 characters).');
      return;
    }
    setPromptError('');
    void runGeneration(trimmed);
  };

  const handleCopy = async () => {
    if (!activeDraft) return;
    try {
      await navigator.clipboard.writeText(activeDraft.content);
      setCopied(true);
      pushToast({ title: 'Copied draft to clipboard', tone: 'success' });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast({
        title: 'Clipboard unavailable',
        description: 'Select and copy the text manually.',
        tone: 'error',
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#1E2433]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#F8FAFC] font-display">AI Writer</h2>
            <Badge variant="demo">Demo Simulation</Badge>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Compose structured briefs, client proposals, and specifications with tone control.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Configuration & Prompt */}
        <Card padding="lg" className="xl:col-span-5 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="block text-xs font-medium text-[#94A3B8] mb-2">
                Content Type
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CONTENT_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentType(item.id)}
                    className={cn(
                      'px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                      contentType === item.id
                        ? 'bg-white text-[#090A0F] border-white'
                        : 'bg-[#151926] text-[#94A3B8] border-[#1E2433] hover:text-[#F8FAFC]',
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-[#94A3B8] mb-2">Tone</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {TONES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTone(item.id)}
                      className={cn(
                        'px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                        tone === item.id
                          ? 'bg-white text-[#090A0F] border-white'
                          : 'bg-[#151926] text-[#94A3B8] border-[#1E2433] hover:text-[#F8FAFC]',
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#94A3B8] mb-2">Length</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {LENGTHS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLength(item.id)}
                      className={cn(
                        'px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                        length === item.id
                          ? 'bg-white text-[#090A0F] border-white'
                          : 'bg-[#151926] text-[#94A3B8] border-[#1E2433] hover:text-[#F8FAFC]',
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Textarea
              label="Prompt & Context"
              placeholder="e.g., Q1 design system retainer for a fintech startup needing component audit and token architecture..."
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                if (promptError) setPromptError('');
              }}
              error={promptError}
              rows={5}
            />

            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-[#64748B]">
                {prompt.trim().length} chars
              </span>
              <Button
                type="submit"
                isLoading={isGenerating}
                leftIcon={<Sparkles className="h-3.5 w-3.5" />}
              >
                Generate Draft
              </Button>
            </div>
          </form>

          {/* Generation History */}
          <div className="pt-5 border-t border-[#1E2433]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F8FAFC]">
                <History className="h-3.5 w-3.5 text-[#94A3B8]" />
                Generation History ({history.length})
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    pushToast({ title: 'Writer history cleared', tone: 'info' });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8] hover:text-[#FDA4AF] cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                Your generated drafts will appear here for quick restoration.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {history.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveDraft(item);
                      setPrompt(item.prompt);
                      setContentType(item.contentType);
                      setTone(item.tone);
                      setLength(item.length);
                    }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer',
                      activeDraft?.id === item.id
                        ? 'bg-white border-white'
                        : 'bg-[#151926] border-[#1E2433] hover:border-[#2E374D]',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#F8FAFC] truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#64748B] shrink-0">
                        {item.createdAt}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] truncate mt-0.5">
                      {item.tone} · {item.wordCount} words
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Right: Output Preview Canvas */}
        <Card padding="lg" className="xl:col-span-7 min-h-[480px] flex flex-col">
          <CardHeader className="pb-4 border-b border-[#1E2433]">
            <div>
              <CardTitle>Output Preview</CardTitle>
              <CardDescription>
                {activeDraft
                  ? `${activeDraft.wordCount} words · ~${Math.max(1, Math.ceil(activeDraft.wordCount / 200))} min read`
                  : 'Configure your parameters and generate a draft.'}
              </CardDescription>
            </div>

            {activeDraft && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={
                    copied ? (
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )
                  }
                  onClick={() => void handleCopy()}
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  isLoading={isGenerating}
                  leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                  onClick={() => void runGeneration(activeDraft.prompt)}
                >
                  Regenerate
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  leftIcon={<CheckSquare className="h-3.5 w-3.5 text-[#818CF8]" />}
                  onClick={() => {
                    addTask({
                      title: `Review draft: ${activeDraft.title}`,
                      description: activeDraft.prompt,
                      priority: 'medium',
                      status: 'backlog',
                      dueDate: 'This week',
                      tag: 'Content',
                    });
                    pushToast({
                      title: 'Task created from draft',
                      description: 'Added to Smart Tasks backlog.',
                      tone: 'success',
                    });
                  }}
                >
                  Create Task
                </Button>
              </div>
            )}
          </CardHeader>

          {isGenerating ? (
            <div className="space-y-3 py-4">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-24 w-full mt-4" />
            </div>
          ) : activeDraft ? (
            <div className="flex-1 bg-[#090A0F] border border-[#1E2433] rounded-xl p-5 sm:p-6 overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#1E2433]">
                <span className="font-mono text-[11px] text-[#64748B]">
                  {activeDraft.contentType.replace('_', ' ').toUpperCase()}
                </span>
                <Badge variant="demo">Simulated Output</Badge>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#CBD5E1] leading-relaxed">
                {activeDraft.content}
              </pre>
            </div>
          ) : (
            <EmptyState
              className="flex-1"
              icon={<PenLine className="h-5 w-5" />}
              title="No draft generated yet"
              description="Choose a content type, set your tone, and describe your objective on the left to generate a structured draft."
            />
          )}
        </Card>
      </div>
    </motion.div>
  );
}
