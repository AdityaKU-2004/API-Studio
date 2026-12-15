import { PART1_PAGES } from '../../content/part1_intro_install';
import { PART2_PAGES } from '../../content/part2_interface_requests';
import { PART3_PAGES } from '../../content/part3_auth_collections';
import { PART4_PAGES } from '../../content/part4_testing_advanced';
import { PART5_PAGES } from '../../content/part5_specs_mocking';
import { PART6_PAGES } from '../../content/part6_perf_db';
import { PART7_PAGES } from '../../content/part7_developer';
import { PART8_PAGES } from '../../content/part8_releases_faq_project';
import { parseDocMarkdown } from './markdownParser';
import { DOC_SECTIONS_META } from '../navigation/docsNavigation';
import { DocPage, DocPageInput, DocSection } from '../types/docs';

const ALL_INPUT_PAGES: DocPageInput[] = [
  ...PART1_PAGES,
  ...PART2_PAGES,
  ...PART3_PAGES,
  ...PART4_PAGES,
  ...PART5_PAGES,
  ...PART6_PAGES,
  ...PART7_PAGES,
  ...PART8_PAGES,
];

const sectionMetaMap = new Map(DOC_SECTIONS_META.map((sec, idx) => [sec.id, { sec, idx }]));

export const ALL_PAGES: DocPage[] = ALL_INPUT_PAGES.map((input) => {
  const meta = sectionMetaMap.get(input.sectionId);
  if (!meta) {
    throw new Error(`Unknown documentation sectionId: ${input.sectionId}`);
  }
  const parsed = parseDocMarkdown(input.markdown);
  return {
    ...input,
    sectionTitle: meta.sec.title,
    sectionOrder: meta.idx,
    headings: parsed.headings,
    blocks: parsed.blocks,
    plainText: parsed.plainText,
  };
});

export const DOC_SECTIONS: DocSection[] = DOC_SECTIONS_META.map((sec) => ({
  id: sec.id,
  code: sec.code,
  title: sec.title,
  description: sec.description,
  pages: ALL_PAGES.filter((p) => p.sectionId === sec.id),
}));

const PAGE_BY_KEY = new Map<string, DocPage>();
const PAGE_BY_SLUG = new Map<string, DocPage>();

for (const page of ALL_PAGES) {
  PAGE_BY_KEY.set(`${page.sectionId}/${page.slug}`, page);
  PAGE_BY_SLUG.set(page.slug, page);
}

export const DEFAULT_PAGE_PATH = 'introduction/welcome';

export function getPageByRoute(sectionId?: string, slug?: string): DocPage {
  if (sectionId && slug) {
    const exact = PAGE_BY_KEY.get(`${sectionId}/${slug}`);
    if (exact) return exact;
  }
  if (slug) {
    const bySlug = PAGE_BY_SLUG.get(slug);
    if (bySlug) return bySlug;
  }
  if (sectionId) {
    const sec = DOC_SECTIONS.find((s) => s.id === sectionId);
    if (sec && sec.pages.length > 0) return sec.pages[0];
  }
  return ALL_PAGES[0];
}

export function getAdjacentPages(current: DocPage): { prev: DocPage | null; next: DocPage | null } {
  const idx = ALL_PAGES.findIndex(
    (p) => p.sectionId === current.sectionId && p.slug === current.slug
  );
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_PAGES[idx - 1] : null,
    next: idx < ALL_PAGES.length - 1 ? ALL_PAGES[idx + 1] : null,
  };
}

export function formatPageRoute(page: Pick<DocPage, 'sectionId' | 'slug'>): string {
  return `#/${page.sectionId}/${page.slug}`;
}
