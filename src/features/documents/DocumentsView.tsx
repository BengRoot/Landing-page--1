import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  CheckSquare,
  FileText,
  Layers,
  ListTodo,
  Loader2,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UploadCloud,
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
  useToast,
} from '@/components/ui';
import GradientText from '@/components/ui/GradientText';
import { cn } from '@/lib/cn';
import type { DocumentStage, WorkspaceDocument } from './types';
import {
  ALLOWED_EXTENSIONS,
  SAMPLE_DOCUMENTS,
  analyzeDocumentText,
  validateDocumentFile,
} from './utils/documentAnalyzer';

const DOCS_STORAGE_KEY = 'vellum.documents.v1';

function loadDocuments(): WorkspaceDocument[] {
  try {
    const raw = window.localStorage.getItem(DOCS_STORAGE_KEY);
    if (!raw) return SAMPLE_DOCUMENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_DOCUMENTS;
  } catch {
    return SAMPLE_DOCUMENTS;
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * CARBON VELOCITY Document Command Center with validated local file ingestion, search,
 * editorial preview, and insight extraction.
 */
export function DocumentsView() {
  const { addTask, recordDocumentAnalyzed } = useWorkspace();
  const { pushToast } = useToast();

  const [documents, setDocuments] = useState<WorkspaceDocument[]>(loadDocuments);
  const [selectedId, setSelectedId] = useState<string>(() => documents[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [stage, setStage] = useState<DocumentStage>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return documents;
    return documents.filter(
      (doc) =>
        doc.name.toLowerCase().includes(q) ||
        doc.extension.toLowerCase().includes(q),
    );
  }, [documents, searchQuery]);

  const selectedDoc =
    filteredDocuments.find((d) => d.id === selectedId) ??
    filteredDocuments[0] ??
    null;

  useEffect(() => {
    try {
      window.localStorage.setItem(DOCS_STORAGE_KEY, JSON.stringify(documents));
    } catch {
      // Ignore storage errors
    }
  }, [documents]);

  const processFile = async (file: File) => {
    setErrorMessage(null);
    setStage('validating');

    const validation = validateDocumentFile(file);
    if (!validation.valid) {
      setStage('error');
      setErrorMessage(validation.error ?? 'File validation failed.');
      pushToast({
        title: 'File rejected',
        description: 'Check supported file types and 2 MB limit.',
        tone: 'error',
      });
      return;
    }

    try {
      setStage('extracting');
      const rawText = await file.text();

      setStage('analyzing');
      await new Promise((r) => window.setTimeout(r, 450));

      const analysis = analyzeDocumentText(rawText, file.name);
      const newDoc: WorkspaceDocument = {
        id: `doc-${Date.now()}`,
        name: file.name,
        sizeBytes: file.size,
        extension: validation.extension ?? '.txt',
        rawText,
        uploadedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        analysis,
      };

      setDocuments((prev) => [newDoc, ...prev]);
      setSelectedId(newDoc.id);
      setStage('ready');
      recordDocumentAnalyzed(file.name, analysis.keyPoints.length);
      pushToast({
        title: 'Document analyzed',
        description: `${file.name} — ${analysis.keyPoints.length} insights extracted.`,
        tone: 'success',
      });
    } catch {
      setStage('error');
      setErrorMessage('Failed to read file contents. Ensure the file is valid UTF-8 text.');
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleDeleteDoc = (id: string) => {
    setDocuments((prev) => {
      const next = prev.filter((d) => d.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id ?? '');
      }
      return next;
    });
    pushToast({ title: 'Document removed', tone: 'info' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#747982]/22">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#86B9D5]" />
            <h2 className="text-2xl font-bold text-[#F5F5F2] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F5F5F2']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Document Command Center
              </GradientText>
            </h2>
            <Badge variant="cyan">Local Intel</Badge>
          </div>
          <p className="text-xs text-[#A5A7AC] mt-1">
            Ingest briefs, specifications, or logs to extract executive summaries and action items.
          </p>
        </div>
      </div>

      {/* Upload Dropzone */}
      <Card padding="md" carbon>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'relative overflow-hidden border border-dashed rounded-xl p-6 text-center transition-colors',
            isDragging
              ? 'border-[#7C6CF6] bg-[#7C6CF6]/10'
              : 'border-white/[0.14] bg-black/25 hover:border-white/[0.24]',
          )}
        >
          <img
            src="/images/document-upload-left.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 hidden h-28 w-auto -translate-y-1/2 select-none opacity-80 md:block"
          />
          <img
            src="/images/document-upload-right.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 hidden h-28 w-auto -translate-y-1/2 select-none opacity-80 md:block"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_EXTENSIONS.join(',')}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void processFile(file);
              e.target.value = '';
            }}
          />

          <div className="relative z-10">
            <div className="mx-auto h-10 w-10 rounded-xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[#F39C6B] mb-3">
              {stage === 'validating' || stage === 'extracting' || stage === 'analyzing' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <UploadCloud className="h-5 w-5" />
              )}
            </div>

            <p className="text-sm font-semibold text-[#F8F7F4]">
              {stage === 'validating'
                ? 'Validating file type & size...'
                : stage === 'extracting'
                  ? 'Extracting document text...'
                  : stage === 'analyzing'
                    ? 'Synthesizing executive summary & action items...'
                    : 'Drop a document here, or select from device'}
            </p>
            <p className="text-xs text-[#B4B2BE] mt-1">
              Supported formats:{' '}
              <span className="font-mono text-[#F8F7F4]">.txt, .md, .csv, .json</span> (max 2 MB).
            </p>

            <div className="mt-4 flex justify-center">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                Browse Files
              </Button>
            </div>
          </div>
        </div>

        {stage === 'error' && errorMessage && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2.5 p-3 rounded-lg bg-[#E8DFC8]/12 border border-[#E8DFC8]/35 text-xs text-[#D77C78]"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium">Upload rejected</p>
              <p className="mt-0.5 opacity-90">{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setStage('idle');
                setErrorMessage(null);
              }}
              className="text-[11px] underline hover:text-white cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </Card>

      {/* Main Split View */}
      {documents.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-5 w-5" />}
          title="No documents indexed"
          description="Upload a .txt, .md, .csv, or .json file above to inspect its contents and extract action items."
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Document Library */}
          <Card padding="sm" className="xl:col-span-3 flex flex-col justify-between space-y-3 min-h-[460px]">
            <div className="space-y-2.5">
              <div className="px-2 pt-1 flex items-center justify-between">
                <p className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#B4B2BE]">
                  <Layers className="h-3.5 w-3.5 text-[#B4B2BE]" />
                  Library ({filteredDocuments.length})
                </p>
                <MoreHorizontal className="h-3.5 w-3.5 text-[#6E6C7C]" aria-hidden="true" />
              </div>
              <div className="relative px-1">
                <Search className="h-3.5 w-3.5 text-[#9896A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter library..."
                  aria-label="Filter documents"
                  className="w-full rounded-xl border border-white/[0.1] bg-black/25 pl-8 pr-2.5 py-1.5 text-xs text-[#F8F7F4] placeholder:text-[#6E6C7C] focus:outline-none focus:border-[#7C6CF6]"
                />
              </div>

              <div className="space-y-1.5 max-h-[260px] overflow-y-auto px-1">
                {filteredDocuments.map((doc) => {
                  const isSelected = selectedDoc?.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      className={cn(
                        'relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-colors',
                        isSelected
                          ? 'bg-white/[0.08] border-white/[0.18]'
                          : 'bg-transparent border-transparent hover:bg-white/[0.04]',
                      )}
                    >
                      <FileText className="h-4 w-4 shrink-0 text-[#B4B2BE]" />
                      <button
                        type="button"
                        onClick={() => setSelectedId(doc.id)}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <p className="text-xs font-semibold truncate text-[#F8F7F4]">
                          {doc.name}
                        </p>
                        <p className="text-[10px] font-mono mt-0.5 text-[#9896A6]">
                          {formatBytes(doc.sizeBytes)} · {doc.uploadedAt}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDoc(doc.id)}
                        aria-label={`Remove ${doc.name}`}
                        className="p-1 text-[#6E6C7C] hover:text-[#FDA4AF] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center pb-2 pt-4">
              <img
                src="/images/document-library.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none h-24 w-auto select-none opacity-80"
              />
            </div>
          </Card>

          {/* Document Preview */}
          {selectedDoc && (
            <Card padding="lg" className="xl:col-span-4 flex flex-col max-h-[540px]">
              <CardHeader className="pb-3 border-b border-white/[0.08]">
                <div className="flex items-start gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-[#B4B2BE] mt-0.5" />
                  <div className="min-w-0">
                    <CardTitle className="truncate">{selectedDoc.name}</CardTitle>
                    <CardDescription>
                      {selectedDoc.analysis.wordCount} words · {selectedDoc.analysis.lineCount} lines
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="default">{selectedDoc.extension}</Badge>
              </CardHeader>
              {selectedDoc.extension === '.md' || selectedDoc.extension === '.txt' ? (
                <div className="flex-1 overflow-y-auto bg-black/25 border border-white/[0.08] rounded-xl p-4">
                  <FormattedText content={selectedDoc.rawText} size="xs" />
                </div>
              ) : (
                <pre className="flex-1 overflow-y-auto whitespace-pre-wrap font-mono text-xs text-[#B4B2BE] leading-relaxed bg-black/25 border border-white/[0.08] rounded-xl p-3.5">
                  {selectedDoc.rawText}
                </pre>
              )}
            </Card>
          )}

          {/* Intelligence Panel */}
          {selectedDoc && (
            <Card padding="lg" className="xl:col-span-5 space-y-5">
              <CardHeader className="pb-3 border-b border-white/[0.08] mb-0">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F39C6B] mt-0.5" />
                  <div>
                    <CardTitle>Extracted Intelligence</CardTitle>
                    <CardDescription>
                      Executive summary, key findings & executable tasks.
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="success">Indexed</Badge>
              </CardHeader>

              <div>
                <h4 className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B4B2BE] uppercase tracking-wider font-mono mb-2">
                  <FileText className="h-3.5 w-3.5 text-[#9896A6]" />
                  Executive Summary
                </h4>
                <p className="text-xs sm:text-sm text-[#F8F7F4]/90 leading-relaxed bg-black/25 border border-white/[0.08] rounded-xl p-3.5">
                  {selectedDoc.analysis.summary}
                </p>
              </div>

              <div>
                <h4 className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B4B2BE] uppercase tracking-wider font-mono mb-2">
                  <BarChart2 className="h-3.5 w-3.5 text-[#9896A6]" />
                  Key Findings
                </h4>
                <ul className="space-y-2">
                  {selectedDoc.analysis.keyPoints.map((point, idx) => (
                    <li
                      key={`${selectedDoc.id}-kp-${idx}`}
                      className="flex items-start gap-2 text-xs text-[#D1D0DC] leading-relaxed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B4B2BE] uppercase tracking-wider font-mono mb-2">
                  <ListTodo className="h-3.5 w-3.5 text-[#9896A6]" />
                  Candidate Action Items
                </h4>
                <div className="space-y-2">
                  {selectedDoc.analysis.actionItems.map((action, idx) => (
                    <div
                      key={`${selectedDoc.id}-act-${idx}`}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-black/25 border border-white/[0.08]"
                    >
                      <span className="text-xs text-[#F8F7F4] flex-1">{action}</span>
                      <Button
                        size="sm"
                        variant="secondary"
                        leftIcon={<Plus className="h-3 w-3" />}
                        onClick={() => {
                          addTask({
                            title: action,
                            description: `Extracted from ${selectedDoc.name}`,
                            priority: 'medium',
                            status: 'backlog',
                            dueDate: 'This week',
                            tag: 'Doc Action',
                          });
                          pushToast({
                            title: 'Added to Smart Tasks',
                            description: action,
                            tone: 'success',
                          });
                        }}
                      >
                        <CheckSquare className="h-3 w-3 sm:hidden" />
                        <span className="hidden sm:inline">Add Task</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      )}
    </motion.div>
  );
}
