import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { formatPageRoute, getAdjacentPages } from '../data/docsRegistry';
import { DocPage } from '../types/docs';
import { DocRenderer } from '../components/DocRenderer';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { TableOfContents } from '../components/TableOfContents';

interface DocsLayoutProps {
  currentPage: DocPage;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigate: (route: string, headingId?: string) => void;
}

export const DocsLayout: React.FC<DocsLayoutProps> = ({
  currentPage,
  isDark,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { prev, next } = getAdjacentPages(currentPage);

  return (
    <div className="min-h-screen bg-white dark:bg-[#060913] text-slate-900 dark:text-slate-100">
      <Header
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onOpenSearch={onOpenSearch}
        onToggleMobileNav={() => setMobileNavOpen((prevOpen) => !prevOpen)}
        onNavigateHome={() => onNavigate('introduction/welcome')}
      />

      <div className="mx-auto flex max-w-[1480px] px-4 sm:px-6">
        <Sidebar
          currentPage={currentPage}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          onNavigate={onNavigate}
        />

        <main className="min-w-0 flex-1 py-8 lg:px-10">
          <div className="mx-auto max-w-3xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              <a
                href="#/introduction/welcome"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('introduction/welcome');
                }}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Docs
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentPage.sectionTitle}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-blue-600 dark:text-cyan-400 truncate">
                {currentPage.title}
              </span>
            </nav>

            {/* Article Header */}
            <header className="mb-8 border-b border-slate-200 dark:border-slate-800/80 pb-6">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                {currentPage.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                {currentPage.description}
              </p>
            </header>

            {/* Article Body */}
            <article>
              <DocRenderer
                blocks={currentPage.blocks}
                isDark={isDark}
                onNavigateRoute={onNavigate}
              />
            </article>

            {/* Previous / Next Page Navigation */}
            <nav
              aria-label="Page pagination"
              className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800/80"
            >
              {prev ? (
                <a
                  href={formatPageRoute(prev)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`${prev.sectionId}/${prev.slug}`);
                  }}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-400/70 dark:hover:border-cyan-500/40 hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                    <span>Previous</span>
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">
                    {prev.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {prev.sectionTitle}
                  </div>
                </a>
              ) : (
                <div />
              )}

              {next ? (
                <a
                  href={formatPageRoute(next)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`${next.sectionId}/${next.slug}`);
                  }}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-right hover:border-blue-400/70 dark:hover:border-cyan-500/40 hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <div className="flex items-center justify-end gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">
                    {next.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {next.sectionTitle}
                  </div>
                </a>
              ) : (
                <div />
              )}
            </nav>

            <Footer onNavigate={onNavigate} />
          </div>
        </main>

        <TableOfContents headings={currentPage.headings} />
      </div>
    </div>
  );
};
