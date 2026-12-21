import type { DocumentAnalysis, WorkspaceDocument } from '../types';

export const ALLOWED_EXTENSIONS = ['.txt', '.md', '.csv', '.json'] as const;
export const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export interface FileValidationResult {
  valid: boolean;
  extension?: string;
  error?: string;
}

/**
 * Validates file type and size before reading in the browser.
 */
export function validateDocumentFile(file: File): FileValidationResult {
  const name = file.name.toLowerCase();
  const dotIdx = name.lastIndexOf('.');
  const extension = dotIdx >= 0 ? name.slice(dotIdx) : '';

  if (!ALLOWED_EXTENSIONS.includes(extension as (typeof ALLOWED_EXTENSIONS)[number])) {
    return {
      valid: false,
      error: `Unsupported file type "${extension || 'unknown'}". Local Demo Mode supports ${ALLOWED_EXTENSIONS.join(', ')}. Binary PDF/DOCX extraction requires Phase 7 server processing.`,
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: 'The selected file is empty. Upload a file with readable text content.',
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(2);
    return {
      valid: false,
      error: `File size (${mb} MB) exceeds the 2 MB local preview limit.`,
    };
  }

  return { valid: true, extension };
}

/**
 * Deterministic local text analyzer for Demo Mode.
 * Extracts real sentences, bullet points, and action-oriented lines from the file.
 */
export function analyzeDocumentText(rawText: string, fileName: string): DocumentAnalysis {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const words = rawText.trim().split(/\s+/).filter(Boolean);

  // Extract candidate sentences for summary
  const cleanText = rawText.replace(/^#+\s*/gm, '').replace(/\s+/g, ' ').trim();
  const sentences = cleanText
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.length > 20);

  const summary =
    sentences.length > 0
      ? sentences.slice(0, 3).join(' ')
      : `Parsed ${lines.length} non-empty lines (${words.length} words) from ${fileName}.`;

  // Extract headings or bullet lines as key points
  const bulletOrHeadingLines = lines
    .filter((l) => /^[-*•#]/.test(l) || /^\d+\./.test(l))
    .map((l) => l.replace(/^[-*•#\d.]+\s*/, '').trim())
    .filter((l) => l.length > 8);

  const keyPoints =
    bulletOrHeadingLines.length > 0
      ? bulletOrHeadingLines.slice(0, 5)
      : sentences.slice(0, 4).map((s) => (s.length > 120 ? `${s.slice(0, 117)}...` : s));

  if (keyPoints.length === 0) {
    keyPoints.push(`Document contains ${words.length} words across ${lines.length} lines.`);
  }

  // Extract action-oriented lines (todo, action, need to, finalize, review, etc.)
  const actionPattern = /\b(todo|action|finalize|review|prepare|send|confirm|update|create|schedule|owner)\b/i;
  const matchedActions = lines
    .filter((l) => actionPattern.test(l))
    .map((l) => l.replace(/^[-*•#\d.]+\s*/, '').trim())
    .filter((l) => l.length > 8 && l.length < 140)
    .slice(0, 4);

  const actionItems =
    matchedActions.length > 0
      ? matchedActions
      : [`Review key takeaways from ${fileName}`, `Share summary with project stakeholders`];

  return {
    summary,
    keyPoints,
    actionItems,
    wordCount: words.length,
    lineCount: lines.length,
    mode: 'demo',
  };
}

export const SAMPLE_DOCUMENTS: WorkspaceDocument[] = [
  {
    id: 'doc-sample-1',
    name: 'Discovery_Brief_v2.md',
    sizeBytes: 1240,
    extension: '.md',
    uploadedAt: 'Sample',
    rawText: [
      '# Northstar Studio — Q1 Discovery Brief',
      '',
      'Northstar needs a unified client portal and design system audit before their Q1 product launch. Their current workflow splits briefs across email threads and static spreadsheets.',
      '',
      '## Key Findings',
      '- Design tokens are inconsistent across marketing and app surfaces.',
      '- Stakeholders need a single weekly status summary every Friday.',
      '- Onboarding documentation takes 4+ hours per new contractor.',
      '',
      '## Immediate Next Steps',
      '- Finalize Q1 retainer proposal with 3 milestone phases.',
      '- Schedule architecture review with engineering lead.',
      '- Confirm API rate-limit and privacy requirements before Phase 7.',
    ].join('\n'),
    analysis: {
      summary:
        'Northstar needs a unified client portal and design system audit before their Q1 product launch. Their current workflow splits briefs across email threads and static spreadsheets.',
      keyPoints: [
        'Design tokens are inconsistent across marketing and app surfaces.',
        'Stakeholders need a single weekly status summary every Friday.',
        'Onboarding documentation takes 4+ hours per new contractor.',
      ],
      actionItems: [
        'Finalize Q1 retainer proposal with 3 milestone phases.',
        'Schedule architecture review with engineering lead.',
        'Confirm API rate-limit and privacy requirements before Phase 7.',
      ],
      wordCount: 95,
      lineCount: 11,
      mode: 'demo',
    },
  },
];
