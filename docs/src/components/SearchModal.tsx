import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileText, Hash, Search, X } from 'lucide-react';
import { getSuggestedPages, searchDocs } from '../search/searchEngine';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (route: string, headingId?: string) => void;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HighlightedText: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(escapeRegExp);

  if (tokens.length === 0) return <>{text}</>;

  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) =>
        tokens.some((t) => new RegExp(`^${t}$`, 'i').test(part)) ? (
          <mark
            key={idx}
            className="rounded bg-blue-500/20 dark:bg-cyan-400/25 px-0.5 text-blue-900 dark:text-cyan-200 font-medium"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelect }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchDocs(query, 16), [query]);
  const suggestions = useMemo(() => getSuggestedPages(), []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const listItems = query.trim()
    ? results.map((r) => ({
        key: `${r.slug}-${r.headingId || ''}`,
        route: r.slug,
        headingId: r.headingId,
        title: r.title,
        sectionTitle: r.sectionTitle,
        matchedHeading: r.matchedHeading,
        snippet: r.snippet,
      }))
    : suggestions.map((p) => ({
        key: `${p.sectionId}/${p.slug}`,
        route: `${p.sectionId}/${p.slug}`,
        headingId: undefined,
        title: p.title,
        sectionTitle: p.sectionTitle,
        matchedHeading: undefined,
        snippet: p.description,
      }));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (listItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % listItems.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (listItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + listItems.length) % listItems.length);
      }
    } else if (e.key === 'Enter' && listItems[activeIndex]) {
      e.preventDefault();
      const target = listItems[activeIndex];
      onSelect(target.route, target.headingId);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search API Studio documentation"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, CLI commands, OAuth PKCE, SQLite, Rust crates..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {query.trim()
              ? `${listItems.length} result${listItems.length === 1 ? '' : 's'}`
              : 'Recommended Topics'}
          </div>

          {listItems.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No documentation matches <span className="font-mono">"{query}"</span>. Try terms
              like <span className="font-mono">.deb</span>, <span className="font-mono">PKCE</span>,{' '}
              <span className="font-mono">pm.test</span>, or{' '}
              <span className="font-mono">api-studio</span>.
            </div>
          ) : (
            <ul className="space-y-1">
              {listItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        onSelect(item.route, item.headingId);
                        onClose();
                      }}
                      className={`w-full text-left rounded-xl px-3.5 py-2.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-500/30'
                          : 'border border-transparent hover:bg-slate-50 dark:hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                          <span>{item.sectionTitle}</span>
                          {item.matchedHeading && (
                            <>
                              <span>/</span>
                              <span className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-400 truncate">
                                <Hash className="w-3 h-3" />
                                <HighlightedText text={item.matchedHeading} query={query} />
                              </span>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2 font-semibold text-sm text-slate-900 dark:text-white">
                          <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                          <span className="truncate">
                            <HighlightedText text={item.title} query={query} />
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          <HighlightedText text={item.snippet} query={query} />
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-3 transition-opacity ${
                          isActive
                            ? 'opacity-100 text-blue-600 dark:text-cyan-400'
                            : 'opacity-0'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 px-4 py-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-300 dark:border-slate-700 px-1.5 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>{' '}
              Navigate
            </span>
            <span>
              <kbd className="rounded border border-slate-300 dark:border-slate-700 px-1.5 py-0.5 font-mono text-[10px]">
                Enter
              </kbd>{' '}
              Open
            </span>
            <span>
              <kbd className="rounded border border-slate-300 dark:border-slate-700 px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>{' '}
              Close
            </span>
          </div>
          <span>Client-side instant index</span>
        </div>
      </div>
    </div>
  );
};
