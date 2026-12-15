import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { DOC_SECTIONS, formatPageRoute } from '../data/docsRegistry';
import { DocPage } from '../types/docs';

interface SidebarProps {
  currentPage: DocPage;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (route: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  mobileOpen,
  onCloseMobile,
  onNavigate,
}) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const sec of DOC_SECTIONS) {
      initial[sec.id] =
        sec.id === currentPage.sectionId ||
        sec.id === 'introduction' ||
        sec.id === 'installation' ||
        sec.id === 'developer-docs';
    }
    return initial;
  });

  useEffect(() => {
    setExpandedSections((prev) => ({
      ...prev,
      [currentPage.sectionId]: true,
    }));
  }, [currentPage.sectionId]);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navContent = (
    <nav aria-label="Documentation sections" className="space-y-1.5 pb-12">
      {DOC_SECTIONS.map((section) => {
        const isOpen = !!expandedSections[section.id];
        const isCurrentSection = section.id === currentPage.sectionId;

        return (
          <div key={section.id} className="rounded-lg">
            <button
              type="button"
              onClick={() => toggleSection(section.id)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                isCurrentSection
                  ? 'text-blue-700 dark:text-cyan-300 bg-blue-50/80 dark:bg-blue-950/40'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/70'
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-200/80 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300 shrink-0">
                  {section.code}
                </span>
                <span className="truncate">{section.title}</span>
              </span>
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </button>

            {isOpen && (
              <ul className="mt-1 ml-3 space-y-0.5 border-l border-slate-200 dark:border-slate-800 pl-2.5">
                {section.pages.map((page) => {
                  const active =
                    page.sectionId === currentPage.sectionId && page.slug === currentPage.slug;
                  const href = formatPageRoute(page);

                  return (
                    <li key={page.slug}>
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`${page.sectionId}/${page.slug}`);
                          onCloseMobile();
                        }}
                        className={`block rounded-md px-2.5 py-1.5 text-[13px] leading-5 transition-colors ${
                          active
                            ? 'bg-blue-600/10 dark:bg-cyan-500/10 font-semibold text-blue-700 dark:text-cyan-300'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        {page.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 pr-4 pt-6">
        <div className="sticky top-22 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
          {navContent}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white dark:bg-[#060913] border-r border-slate-200 dark:border-slate-800 h-full overflow-y-auto p-4">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Documentation
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
