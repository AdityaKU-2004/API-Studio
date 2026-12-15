export interface DocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export type DocBlock =
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'mermaid'; chart: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'callout'; variant: 'info' | 'warning' | 'tip'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'divider' };

export interface DocPageInput {
  slug: string;
  sectionId: string;
  title: string;
  description: string;
  markdown: string;
}

export interface DocPage extends DocPageInput {
  sectionTitle: string;
  sectionOrder: number;
  headings: DocHeading[];
  blocks: DocBlock[];
  plainText: string;
}

export interface DocSection {
  id: string;
  code: string;
  title: string;
  description: string;
  pages: DocPage[];
}

export interface SearchResult {
  slug: string;
  title: string;
  sectionTitle: string;
  matchedHeading?: string;
  headingId?: string;
  snippet: string;
  score: number;
}
