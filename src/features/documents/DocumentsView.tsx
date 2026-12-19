import { useEffect, useRef, useState, type DragEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  CheckSquare,
  FileText,
  Loader2,
  Plus,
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

/**
 * Document Intelligence module with validated local file reading, preview, and insight extraction.
 */
export function DocumentsView() {
  const { addTask, recordDocumentAnalyzed } = useWorkspace();
  const { pushToast } = useToast();

  const [documents, setDocuments] = useState<WorkspaceDocument[]>(loadDocuments);
  const [selectedId, setSelectedId] = useState<string>(() => documents[0]?.id ?? '');
  const [stage, setStage] = useState<DocumentStage>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedDoc = documents.find((d) => d.id === selectedId) ?? documents[0] ?? null;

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
        title: 'Document analyzed (Demo)',
        description: `${file.name} — ${analysis.keyPoints.length} key points extracted.`,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1E2433]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#F8FAFC] font-display">
              Document Intelligence
            </h2>
            <Badge variant="demo">Local Demo Analysis</Badge>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Upload text briefs or notes to preview contents, extract insights, and create tasks.
          </p>
        </div>
      </div>

      {/* Upload Dropzone */}
      <Card padding="md">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'border border-dashed rounded-xl p-6 text-center transition-colors',
            isDragging
              ? 'border-[#6366F1] bg-[#6366F1]/10'
              : 'border-[#1E2433] bg-[#10131C]/60 hover:border-[#2E374D]',
          )}
        >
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

          <div className="mx-auto h-10 w-10 rounded-lg bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] mb-3">
            {stage === 'validating' || stage === 'extracting' || stage === 'analyzing' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <UploadCloud className="h-5 w-5" />
            )}
          </div>

          <p className="text-sm font-medium text-[#F8FAFC]">
            {stage === 'validating'
              ? 'Validating file type & size...'
              : stage === 'extracting'
                ? 'Reading document text...'
                : stage === 'analyzing'
                  ? 'Extracting summary & action items...'
                  : 'Drop a document here, or browse from your device'}
          </p>
          <p className="text-xs text-[#94A3B8] mt-1">
            Supported in Local Demo Mode:{' '}
            <span className="font-mono text-[#F8FAFC]">.txt, .md, .csv, .json</span> (max 2 MB).
            Binary PDF/DOCX extraction is scheduled for Phase 7.
          </p>

          <div className="mt-4 flex justify-center">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose File
            </Button>
          </div>
        </div>

        {stage === 'error' && errorMessage && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2.5 p-3 rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-xs text-[#FDA4AF]"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium">Upload could not be processed</p>
              <p className="mt-0.5 text-[#FDA4AF]/90">{errorMessage}</p>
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
          title="No documents in workspace"
          description="Upload a .txt, .md, .csv, or .json file above to inspect its contents and extract action items."
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Document Library */}
          <Card padding="sm" className="xl:col-span-3 space-y-1">
            <p className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
              Library ({documents.length})
            </p>
            {documents.map((doc) => {
              const isSelected = selectedDoc?.id === doc.id;
              return (
                <div
                  key={doc.id}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-2 rounded-lg border transition-colors',
                    isSelected
                      ? 'bg-white border-white'
                      : 'bg-transparent border-transparent hover:bg-[#151926]',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(doc.id)}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <p className={cn('text-xs font-medium truncate', isSelected ? 'text-[#090A0F]' : 'text-white')}>{doc.name}</p>
                    <p className={cn('text-[10px] font-mono mt-0.5', isSelected ? 'text-[#475569]' : 'text-[#64748B]')}>
                      {formatBytes(doc.sizeBytes)} · {doc.uploadedAt}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc(doc.id)}
                    aria-label={`Remove ${doc.name}`}
                    className="p-1 text-[#64748B] hover:text-[#FDA4AF] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </Card>

          {/* Document Preview */}
          {selectedDoc && (
            <Card padding="lg" className="xl:col-span-4 flex flex-col max-h-[540px]">
              <CardHeader className="pb-3 border-b border-[#1E2433]">
                <div className="min-w-0">
                  <CardTitle className="truncate">{selectedDoc.name}</CardTitle>
                  <CardDescription>
                    {selectedDoc.analysis.wordCount} words · {selectedDoc.analysis.lineCount} lines
                  </CardDescription>
                </div>
                <Badge variant="default">{selectedDoc.extension}</Badge>
              </CardHeader>
              <pre className="flex-1 overflow-y-auto whitespace-pre-wrap font-mono text-xs text-[#94A3B8] leading-relaxed bg-[#090A0F] border border-[#1E2433] rounded-lg p-3.5">
                {selectedDoc.rawText}
              </pre>
            </Card>
          )}

          {/* Intelligence Panel */}
          {selectedDoc && (
            <Card padding="lg" className="xl:col-span-5 space-y-5">
              <CardHeader className="pb-3 border-b border-[#1E2433] mb-0">
                <div>
                  <CardTitle>Extracted Intelligence</CardTitle>
                  <CardDescription>
                    Local text summary, key points & actionable tasks.
                  </CardDescription>
                </div>
                <Badge variant="demo">Demo</Badge>
              </CardHeader>

              <div>
                <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider font-mono mb-2">
                  Summary
                </h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed bg-[#151926] border border-[#1E2433] rounded-lg p-3.5">
                  {selectedDoc.analysis.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider font-mono mb-2">
                  Key Insights
                </h4>
                <ul className="space-y-2">
                  {selectedDoc.analysis.keyPoints.map((point, idx) => (
                    <li
                      key={`${selectedDoc.id}-kp-${idx}`}
                      className="flex items-start gap-2 text-xs text-[#94A3B8] leading-relaxed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider font-mono mb-2">
                  Candidate Action Items
                </h4>
                <div className="space-y-2">
                  {selectedDoc.analysis.actionItems.map((action, idx) => (
                    <div
                      key={`${selectedDoc.id}-act-${idx}`}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#151926] border border-[#1E2433]"
                    >
                      <span className="text-xs text-[#F8FAFC] flex-1">{action}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Plus className="h-3 w-3 text-[#818CF8]" />}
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
