import { ALL_PAGES } from '../data/docsRegistry';
import { DocPage, SearchResult } from '../types/docs';

function buildSnippet(text: string, query: string): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) {
    return text.slice(0, 140).trim() + (text.length > 140 ? '...' : '');
  }
  const start = Math.max(0, idx - 52);
  const end = Math.min(text.length, idx + query.length + 88);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < text.length ? '...' : '';
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

export function searchDocs(rawQuery: string, limit = 18): SearchResult[] {
  const query = rawQuery.trim();
  if (!query) return [];

  const qLower = query.toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);
  const results: SearchResult[] = [];

  for (const page of ALL_PAGES) {
    let score = 0;
    let matchedHeading: string | undefined;
    let headingId: string | undefined;

    const titleLower = page.title.toLowerCase();
    const descLower = page.description.toLowerCase();
    const sectionLower = page.sectionTitle.toLowerCase();
    const bodyLower = page.plainText.toLowerCase();

    if (titleLower === qLower) score += 120;
    else if (titleLower.includes(qLower)) score += 75;

    if (sectionLower.includes(qLower)) score += 25;
    if (descLower.includes(qLower)) score += 35;

    for (const h of page.headings) {
      const hLower = h.text.toLowerCase();
      if (hLower.includes(qLower)) {
        score += 50;
        if (!matchedHeading) {
          matchedHeading = h.text;
          headingId = h.id;
        }
      }
    }

    if (bodyLower.includes(qLower)) {
      score += 30;
    }

    // Multi-word token matching
    let allTokensMatched = true;
    for (const tok of tokens) {
      const inTitle = titleLower.includes(tok);
      const inHeading = page.headings.some((h) => h.text.toLowerCase().includes(tok));
      const inBody = bodyLower.includes(tok) || descLower.includes(tok);
      if (inTitle) score += 18;
      if (inHeading) score += 12;
      if (inBody) score += 6;
      if (!inTitle && !inHeading && !inBody) {
        allTokensMatched = false;
      }
    }

    if (allTokensMatched && tokens.length > 1) {
      score += 20;
    }

    if (score > 0) {
      const primaryTerm = bodyLower.includes(qLower) ? query : tokens[0] || query;
      const snippetSource =
        bodyLower.includes(primaryTerm.toLowerCase()) ? page.plainText : page.description;

      results.push({
        slug: `${page.sectionId}/${page.slug}`,
        title: page.title,
        sectionTitle: page.sectionTitle,
        matchedHeading,
        headingId,
        snippet: buildSnippet(snippetSource, primaryTerm),
        score,
      });
    }
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return results.slice(0, limit);
}

export function getSuggestedPages(): DocPage[] {
  const featuredSlugs = [
    'welcome',
    'install-debian',
    'first-api-request',
    'oauth2-pkce',
    'pre-request-scripts',
    'api-studio-cli',
    'project-architecture',
    'automated-build-overview',
  ];
  return ALL_PAGES.filter((p) => featuredSlugs.includes(p.slug));
}
