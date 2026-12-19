export type DocumentStage =
  | 'idle'
  | 'validating'
  | 'extracting'
  | 'analyzing'
  | 'ready'
  | 'error';

export interface DocumentAnalysis {
  summary: string;
  keyPoints: string[];
  actionItems: string[];
  wordCount: number;
  lineCount: number;
  mode: 'demo' | 'live';
}

export interface WorkspaceDocument {
  id: string;
  name: string;
  sizeBytes: number;
  extension: string;
  rawText: string;
  uploadedAt: string;
  analysis: DocumentAnalysis;
}
