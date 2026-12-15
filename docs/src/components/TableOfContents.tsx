import React, { useEffect, useState } from 'react';
import { DocHeading } from '../types/docs';

interface TableOfContentsProps {
  headings: DocHeading[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ headings }) => {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');

  useEffect(() => {
    setActiveId(headings[0]?.id || '');
    if (headings.length === 0) return;

    const handleScroll = () => {
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 130) {
            current = h.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="hidden xl:block w-60 shrink-0 pl-6 pt-6">
      <div className="sticky top-22 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
          On This Page
        </div>
        <ul className="space-y-1.5 border-l border-slate-200 dark:border-slate-800">
          {headings.map((h) => {
            const isActive = h.id === activeId;
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(h.id);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    setActiveId(h.id);
                  }}
                  className={`block w-full text-left py-1 text-xs leading-5 transition-colors -ml-px border-l cursor-pointer ${
                    h.level === 3 ? 'pl-6' : 'pl-3.5'
                  } ${
                    isActive
                      ? 'border-blue-600 dark:border-cyan-400 font-semibold text-blue-700 dark:text-cyan-300'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {h.text}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};
