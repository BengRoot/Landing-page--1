import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckSquare,
  Copy,
  Download,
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
  FormattedText,
  Skeleton,
  Textarea,
  useToast,
} from '@/components/ui';
import GradientText from '@/components/ui/GradientText';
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
 * CARBON VELOCITY Creative Engine — split-screen AI writing studio with tone calibration,
 * export actions, and generation history.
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
        title: 'Draft compiled',
        description: `${result.wordCount} words ready in the studio canvas.`,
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

  const handleExportMarkdown = () => {
    if (!activeDraft) return;
    const blob = new Blob([`# ${activeDraft.title}\n\n${activeDraft.content}`], {
      type: 'text/markdown',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDraft.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast({ title: 'Draft exported', description: 'Markdown file downloaded.', tone: 'success' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.085]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#7C5CFF]" />
            <h2 className="text-2xl font-bold text-[#F6F5F1] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F6F5F1']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Creative Engine
              </GradientText>
            </h2>
            <Badge variant="cyan">AI Writer</Badge>
          </div>
          <p className="text-xs text-[#9EA3AE] mt-1">
            Precision drafting studio for executive briefs, proposals, and technical specs.
          </p>
        </div>
        {activeDraft && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#10B981]">
            ● Saved locally · {activeDraft.createdAt}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Calibration Controls & History */}
        <Card padding="lg" className="xl:col-span-5 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE] mb-2">
                Format
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CONTENT_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentType(item.id)}
                    className={cn(
                      'px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer',
                      contentType === item.id
                        ? 'bg-[#7C5CFF]/18 text-[#F6F5F1] border-[#7C5CFF]/50'
                        : 'bg-[#07080A] text-[#9EA3AE] border-white/[0.1] hover:border-white/[0.2] hover:text-[#F6F5F1]',
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE] mb-2">
                  Tone Calibration
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {TONES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTone(item.id)}
                      className={cn(
                        'px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer',
                        tone === item.id
                          ? 'bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/50'
                          : 'bg-[#07080A] text-[#9EA3AE] border-white/[0.1] hover:text-[#F6F5F1]',
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#A5A7AC] mb-2">
                  Output Length
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {LENGTHS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLength(item.id)}
                      className={cn(
                        'px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                        length === item.id
                          ? 'bg-[#86B9D5]/18 text-[#86B9D5] border-[#86B9D5]/60'
                          : 'bg-[#0E0E0E] text-[#D8CCB9] border-[#747982]/25 hover:text-[#F5F5F2]',
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Textarea
              label="Prompt & Objective"
              placeholder="e.g., Q1 design system architecture brief for a high-frequency analytics platform..."
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                if (promptError) setPromptError('');
              }}
              error={promptError}
              rows={5}
            />

            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-[#747982]">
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
          <div className="pt-5 border-t border-[#747982]/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#D8CCB9]">
                <History className="h-3.5 w-3.5 text-[#86B9D5]" />
                History ({history.length})
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    pushToast({ title: 'Writer history cleared', tone: 'info' });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-[#A5A7AC] hover:text-[#D77C78] cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-xs text-[#747982]">
                Generated drafts are archived here for instant recall.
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
                        ? 'bg-[#0E0E0E] border-[#E8DFC8]/55'
                        : 'bg-[#0E0E0E]/50 border-[#747982]/20 hover:border-[#747982]/45',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#F5F5F2] truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#747982] shrink-0">
                        {item.createdAt}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-[#A5A7AC] truncate mt-0.5">
                      {item.tone} · {item.wordCount} words
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Right: Output Preview Canvas */}
        <Card padding="lg" className="xl:col-span-7 min-h-[520px] flex flex-col">
          <CardHeader className="pb-4 border-b border-[#747982]/20">
            <div>
              <CardTitle>Studio Output</CardTitle>
              <CardDescription>
                {activeDraft
                  ? `${activeDraft.wordCount} words · ~${Math.max(1, Math.ceil(activeDraft.wordCount / 200))} min read`
                  : 'Calibrate parameters and execute draft generation.'}
              </CardDescription>
            </div>

            {activeDraft && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={
                    copied ? (
                      <Check className="h-3.5 w-3.5 text-[#78B89A]" />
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
                  leftIcon={<Download className="h-3.5 w-3.5" />}
                  onClick={handleExportMarkdown}
                >
                  Export .md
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
                  variant="telemetry"
                  leftIcon={<CheckSquare className="h-3.5 w-3.5" />}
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
            <div className="flex-1 bg-[#07080A] border border-white/[0.085] rounded p-5 sm:p-6 overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.085]">
                <span className="font-mono text-[11px] text-[#38BDF8]">
                  {activeDraft.contentType.replace('_', ' ').toUpperCase()} · {activeDraft.tone.toUpperCase()}
                </span>
                <Badge variant="success">Compiled</Badge>
              </div>
              <FormattedText content={activeDraft.content} size="sm" className="max-w-prose" />
            </div>
          ) : (
            <EmptyState
              className="flex-1"
              icon={<PenLine className="h-5 w-5 text-[#E8DFC8]" />}
              title="Studio Canvas Standby"
              description="Choose a format, calibrate tone and length, and describe your objective to compile a structured draft."
            />
          )}
        </Card>
      </div>
    </motion.div>
  );
}
