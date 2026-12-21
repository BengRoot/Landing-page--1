import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Ellipsis,
  FileText,
  Layers3,
  Loader2,
  Plus,
  Rocket,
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
  useToast,
} from '@/components/ui';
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

function renderDocumentContent(rawText: string) {
  return rawText.split(/\r?\n/).map((line, index) => {
    const text = line.trim();
    if (!text) {
      return <div key={`space-${index}`} className="h-1" aria-hidden="true" />;
    }
    if (text.startsWith('# ')) {
      return (
        <h2
          key={`title-${index}`}
          className="border-b border-[#747982]/25 pb-2 font-display text-xl font-semibold leading-tight text-[#F5F5F2]"
        >
          {text.slice(2)}
        </h2>
      );
    }
    if (text.startsWith('## ')) {
      const heading = text.slice(3);
      const SectionIcon =
        heading === 'Key Findings' ? BarChart3 : heading === 'Immediate Next Steps' ? Rocket : null;

      return (
        <h3
          key={`heading-${index}`}
          className="flex items-center gap-2 font-display text-base font-bold leading-[1.5] text-[#F5F5F2]"
        >
          {SectionIcon && <SectionIcon className="h-4 w-4 shrink-0 text-[#A5A7AC]" aria-hidden="true" />}
          {heading}
        </h3>
      );
    }
    if (/^[-*•]\s+/.test(text)) {
      return (
        <p
          key={`bullet-${index}`}
          className="flex gap-2 text-sm leading-[1.5] text-[#D8CCB9]"
        >
          <span className="text-[#A5A7AC]" aria-hidden="true">•</span>
          <span className="min-w-0 break-words">{text.replace(/^[-*•]\s+/, '')}</span>
        </p>
      );
    }
    return (
      <p key={`paragraph-${index}`} className="break-words text-[15px] leading-[1.5] text-[#D8CCB9]">
        {text}
      </p>
    );
  });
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
  const previewText = selectedDoc
    ? SAMPLE_DOCUMENTS.find((doc) => doc.id === selectedDoc.id)?.rawText ?? selectedDoc.rawText
    : '';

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
      className="relative space-y-0"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[-1.25rem] hidden h-20 w-80 opacity-25 lg:block"
        viewBox="0 0 320 80"
        fill="none"
      >
        <path
          d="M0 53C48 53 73 18 123 18C170 18 195 53 239 53C270 53 293 39 320 29"
          stroke="#747982"
          strokeWidth="1.25"
        />
      </svg>
      <div className="border-b border-[#747982]/25 pb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#86B9D5]" />
            <h2 className="font-display text-xl font-bold leading-6 tracking-tight text-[#F5F5F2]">
              Document Command Center
            </h2>
            <Badge variant="cyan">Local Intel</Badge>
          </div>
          <p className="mt-1 text-xs text-[#A5A7AC]">
            Ingest briefs, specifications, or logs to extract executive summaries and action items.
          </p>
        </div>
      </div>

      {/* Upload Dropzone */}
      <Card padding="none" className="mt-1.5 mb-4 rounded-xl p-2">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'relative flex min-h-[136px] flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed px-4 py-1 text-center transition-colors',
            isDragging
              ? 'border-[#86B9D5]/70 bg-[#86B9D5]/[0.06]'
              : 'border-[#747982]/35 bg-[#0A0A0A]/60 hover:border-[#747982]/55',
          )}
        >
          <img
            src="/images/document-upload-left.png?v=reference-illustrations"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-2 hidden w-36 object-contain opacity-75 lg:block xl:left-5 xl:w-44"
          />
          <img
            src="/images/document-upload-right.png?v=reference-illustrations"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-2 hidden w-32 object-contain opacity-75 lg:block xl:right-5 xl:w-36"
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

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg border border-[#86B9D5]/35 bg-[#86B9D5]/12 text-[#86B9D5]">
              {stage === 'validating' || stage === 'extracting' || stage === 'analyzing' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <UploadCloud className="h-5 w-5" />
              )}
            </div>

            <p className="text-sm font-semibold text-[#F5F5F2]">
              {stage === 'validating'
                ? 'Validating file type & size...'
                : stage === 'extracting'
                  ? 'Extracting document text...'
                  : stage === 'analyzing'
                    ? 'Synthesizing executive summary & action items...'
                    : 'Drop a document here, or select from device'}
            </p>
            <p className="mt-1 text-xs text-[#A5A7AC]">
              Supported formats:{' '}
              <span className="font-mono text-[#F5F5F2]">.txt, .md, .csv, .json</span> (max 2 MB).
            </p>

            <div className="mt-1 flex justify-center">
              <Button
                size="sm"
                variant="secondary"
                className="h-7 px-[22px]"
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
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-6 md:gap-4 lg:grid-cols-[minmax(0,3.05fr)_minmax(0,4fr)_minmax(0,4.93fr)] lg:gap-3.5">
          {/* Document Library */}
          <Card
            padding="none"
            className="flex min-h-[420px] flex-col rounded-xl p-4 md:col-span-2 lg:col-span-1 lg:h-[388px] lg:min-h-0"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#747982]/20 pb-3">
              <p className="flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8CCB9]">
                <Layers3 className="h-4 w-4 text-[#A5A7AC]" />
                Library ({filteredDocuments.length})
              </p>
              <Ellipsis className="h-4 w-4 text-[#747982]" aria-hidden="true" />
            </div>
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#747982]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter library..."
                aria-label="Filter documents"
                className="h-9 w-full rounded-lg border border-[#747982]/30 bg-[#0A0A0A] py-2 pl-9 pr-3 text-xs text-[#F5F5F2] placeholder:text-[#747982] outline-none transition-colors focus:border-[#86B9D5]/70"
              />
            </div>

            <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
              {filteredDocuments.map((doc) => {
                const isSelected = selectedDoc?.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    className={cn(
                      'relative flex items-center gap-2.5 rounded-lg border p-3 transition-colors',
                      isSelected
                        ? 'border-[#E8DFC8]/45 bg-[#0E0E0E]'
                        : 'border-[#747982]/20 bg-transparent hover:bg-[#0E0E0E]/60',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(doc.id)}
                      className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                    >
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#A5A7AC]" />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium text-[#F5F5F2]">
                          {doc.name}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] text-[#A5A7AC]">
                          {formatBytes(doc.sizeBytes)} · {doc.uploadedAt}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc(doc.id)}
                      aria-label={`Remove ${doc.name}`}
                      className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#747982] transition-colors hover:bg-[#191D26] hover:text-[#F5F5F2]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
            <img
              src="/images/document-library.png?v=reference-illustrations"
              alt=""
              aria-hidden="true"
              className="pointer-events-none mx-auto mt-auto h-auto w-32 object-contain opacity-75"
            />
          </Card>

          {/* Document Preview */}
          {selectedDoc && (
            <Card
              padding="none"
              className="flex min-h-[460px] flex-col overflow-hidden rounded-xl p-4 md:col-span-4 lg:col-span-1 lg:h-[388px] lg:min-h-0"
            >
              <CardHeader className="mb-3 items-center border-b border-[#747982]/20 pb-3">
                <div className="flex min-w-0 items-start gap-5">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#A5A7AC]" />
                  <div className="min-w-0">
                    <CardTitle className="truncate text-sm">{selectedDoc.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {selectedDoc.analysis.wordCount} words · {selectedDoc.analysis.lineCount} lines
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="default" className="font-mono">
                  {selectedDoc.extension}
                </Badge>
              </CardHeader>
              {selectedDoc.extension === '.md' || selectedDoc.extension === '.txt' ? (
                <div className="min-h-0 flex-1 space-y-1 overflow-y-auto overflow-x-hidden rounded-lg border border-[#747982]/25 bg-[#0A0A0A] p-4">
                  {renderDocumentContent(previewText)}
                </div>
              ) : (
                <pre className="min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#747982]/25 bg-[#0A0A0A] p-4 font-mono text-xs leading-relaxed text-[#D8CCB9]">
                  {selectedDoc.rawText}
                </pre>
              )}
            </Card>
          )}

          {/* Intelligence Panel */}
          {selectedDoc && (
            <Card
              padding="none"
              className="flex min-h-[520px] flex-col overflow-hidden rounded-xl md:col-span-6 lg:col-span-1 lg:h-[388px] lg:min-h-0"
            >
              <CardHeader className="mb-0 gap-2 border-b border-[#747982]/20 p-3 pb-1.5">
                <div className="flex min-w-0 items-start gap-5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#A5A7AC]" />
                  <div className="min-w-0">
                    <CardTitle className="text-sm">Extracted Intelligence</CardTitle>
                    <CardDescription className="mt-0.5 text-[10px] leading-4">
                      Executive summary, key findings & executable tasks.
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="success">Indexed</Badge>
              </CardHeader>

              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-2">
                <section>
                  <h4 className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A5A7AC]">
                    <FileText className="h-3.5 w-3.5" />
                    Executive Summary
                  </h4>
                  <p className="rounded-lg border border-[#747982]/25 bg-[#0E0E0E] p-2 text-[10px] leading-[1.4] text-[#D8CCB9]">
                    {selectedDoc.analysis.summary}
                  </p>
                </section>

                <section>
                  <h4 className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A5A7AC]">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Key Findings
                  </h4>
                  <ul className="space-y-1">
                    {selectedDoc.analysis.keyPoints.map((point, idx) => (
                      <li
                        key={`${selectedDoc.id}-kp-${idx}`}
                        className="flex items-start gap-2 text-[10px] leading-[14px] text-[#D8CCB9]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#78B89A]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A5A7AC]">
                    <ClipboardList className="h-3.5 w-3.5" />
                    Candidate Action Items
                  </h4>
                  <div className="space-y-0.5">
                    {selectedDoc.analysis.actionItems.map((action, idx) => (
                      <div
                        key={`${selectedDoc.id}-act-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#747982]/25 bg-[#0E0E0E] p-0.5"
                      >
                        <span className="min-w-0 flex-1 text-[10px] leading-[14px] text-[#F5F5F2]">
                          {action}
                        </span>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-[26px] shrink-0 gap-1 px-2 text-[10px]"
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
                          Add Task
                        </Button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </Card>
          )}
        </div>
      )}
    </motion.div>
  );
}
