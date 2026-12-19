import type { ContentType, WritingLength, WritingTone } from '@/services/aiClient';

export interface WriterHistoryItem {
  id: string;
  title: string;
  prompt: string;
  contentType: ContentType;
  tone: WritingTone;
  length: WritingLength;
  content: string;
  wordCount: number;
  createdAt: string;
}
