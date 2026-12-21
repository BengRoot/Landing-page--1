import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface FormattedTextProps {
  content: string;
  size?: 'xs' | 'sm';
  className?: string;
}

function renderInline(text: string): ReactNode[] {
  // Matches `code`, **bold**, or _italic_ / *italic*
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|_[^_]+_|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-white/[0.08] bg-[#141821] px-1.5 py-0.5 font-mono text-[0.9em] text-[#7DD3FC]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F6F5F1]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (
      ((part.startsWith('_') && part.endsWith('_')) ||
        (part.startsWith('*') && part.endsWith('*'))) &&
      part.length > 2
    ) {
      return (
        <em key={idx} className="italic text-[#9EA3AE]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

/**
 * Lightweight, zero-dependency Markdown & structured text formatter
 * for AI responses, drafts, and document previews.
 */
export function FormattedText({
  content,
  size = 'sm',
  className,
}: FormattedTextProps) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];

  const textSize = size === 'xs' ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed';

  let i = 0;
  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      blocks.push(
        <h4
          key={`h3-${i}`}
          className="pt-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9EA3AE]"
        >
          {renderInline(line.slice(4))}
        </h4>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(
        <h3
          key={`h2-${i}`}
          className="pt-2.5 font-display text-sm font-semibold tracking-tight text-[#F6F5F1]"
        >
          {renderInline(line.slice(3))}
        </h3>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('# ')) {
      blocks.push(
        <h2
          key={`h1-${i}`}
          className="border-b border-white/[0.08] pb-2 font-display text-base font-semibold tracking-tight text-[#F6F5F1]"
        >
          {renderInline(line.slice(2))}
        </h2>,
      );
      i += 1;
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className={cn(
            'border-l-2 border-[#7C5CFF] bg-[#141821]/70 px-3.5 py-2 text-[#D1D5DB] rounded-r',
            textSize,
          )}
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx}>{renderInline(ql)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-1.5 pl-4">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={cn(
                'relative pl-2 text-[#D1D5DB] before:absolute before:-left-3 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[#38BDF8]',
                textSize,
              )}
            >
              {renderInline(item)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="list-decimal space-y-1.5 pl-5 marker:font-mono marker:text-[11px] marker:text-[#9EA3AE]">
          {items.map((item, idx) => (
            <li key={idx} className={cn('pl-1 text-[#D1D5DB]', textSize)}>
              {renderInline(item)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('> ') &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${i}`} className={cn('text-[#D1D5DB]', textSize)}>
        {renderInline(paraLines.join(' '))}
      </p>,
    );
  }

  return <div className={cn('space-y-3', className)}>{blocks}</div>;
}
