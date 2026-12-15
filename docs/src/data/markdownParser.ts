import { DocBlock, DocHeading } from '../types/docs';

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function stripInlineSyntax(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

export function parseDocMarkdown(markdown: string): {
  blocks: DocBlock[];
  headings: DocHeading[];
  plainText: string;
} {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: DocBlock[] = [];
  const headings: DocHeading[] = [];
  const usedIds = new Map<string, number>();

  const nextHeadingId = (rawText: string) => {
    const base = slugifyHeading(rawText) || 'section';
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal divider
    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: 'divider' });
      i++;
      continue;
    }

    // Fenced code or mermaid block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim().toLowerCase() || 'text';
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) {
        i++;
      }
      const code = codeLines.join('\n').trimEnd();
      if (lang === 'mermaid') {
        blocks.push({ type: 'mermaid', chart: code });
      } else {
        blocks.push({ type: 'code', language: lang, code });
      }
      continue;
    }

    // Headings (## and ###)
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      const text = stripInlineSyntax(h2Match[1].trim());
      const id = nextHeadingId(text);
      headings.push({ id, text, level: 2 });
      blocks.push({ type: 'heading', level: 2, id, text });
      i++;
      continue;
    }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      const text = stripInlineSyntax(h3Match[1].trim());
      const id = nextHeadingId(text);
      headings.push({ id, text, level: 3 });
      blocks.push({ type: 'heading', level: 3, id, text });
      i++;
      continue;
    }

    // Image ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({
        type: 'image',
        alt: imgMatch[1] || 'Diagram',
        src: imgMatch[2].trim(),
        caption: imgMatch[1] || undefined,
      });
      i++;
      continue;
    }

    // Callout / blockquote >
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const joined = quoteLines.join(' ').trim();
      let variant: 'info' | 'warning' | 'tip' = 'info';
      let title = 'Note';
      let body = joined;

      const labelMatch = joined.match(/^\*\*(Warning|Caution|Important|Tip|Note):\*\*\s*(.+)$/i);
      if (labelMatch) {
        const rawLabel = labelMatch[1].toLowerCase();
        if (rawLabel === 'warning' || rawLabel === 'caution') {
          variant = 'warning';
          title = labelMatch[1];
        } else if (rawLabel === 'tip') {
          variant = 'tip';
          title = 'Tip';
        } else {
          variant = 'info';
          title = labelMatch[1];
        }
        body = labelMatch[2];
      }

      blocks.push({ type: 'callout', variant, title, text: body });
      continue;
    }

    // Markdown Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const parseRow = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(lines[i]);
      const sepLine = lines[i + 1].trim();
      if (/^\|?[\s:-]+\|/.test(sepLine)) {
        i += 2;
        const rows: string[][] = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        blocks.push({ type: 'table', headers, rows });
        continue;
      }
    }

    // Ordered or Unordered list
    if (/^(\d+\.\s+|[-*]\s+)/.test(trimmed)) {
      const ordered = /^\d+\.\s+/.test(trimmed);
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (ordered && /^\d+\.\s+/.test(cur)) {
          items.push(cur.replace(/^\d+\.\s+/, ''));
          i++;
        } else if (!ordered && /^[-*]\s+/.test(cur)) {
          items.push(cur.replace(/^[-*]\s+/, ''));
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph (collect contiguous lines until blank or block start)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        !curTrim ||
        curTrim.startsWith('```') ||
        curTrim.startsWith('## ') ||
        curTrim.startsWith('### ') ||
        curTrim.startsWith('>') ||
        curTrim.startsWith('|') ||
        /^---+$/.test(curTrim) ||
        /^(\d+\.\s+|[-*]\s+)/.test(curTrim) ||
        /^!\[([^\]]*)\]\(([^)]+)\)$/.test(curTrim)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    }
  }

  const plainParts: string[] = [];
  for (const b of blocks) {
    if (b.type === 'heading' || b.type === 'paragraph') {
      plainParts.push(stripInlineSyntax(b.text));
    } else if (b.type === 'callout') {
      plainParts.push(`${b.title} ${stripInlineSyntax(b.text)}`);
    } else if (b.type === 'list') {
      plainParts.push(b.items.map(stripInlineSyntax).join(' '));
    } else if (b.type === 'table') {
      plainParts.push(b.headers.join(' '));
      for (const r of b.rows) plainParts.push(r.map(stripInlineSyntax).join(' '));
    } else if (b.type === 'code') {
      plainParts.push(b.code);
    }
  }

  return {
    blocks,
    headings,
    plainText: plainParts.join(' '),
  };
}
