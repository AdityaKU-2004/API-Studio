import React from 'react';
import { AlertTriangle, Info, Lightbulb, Link2 } from 'lucide-react';
import { DocBlock } from '../types/docs';
import { CodeBlock } from './CodeBlock';
import { MermaidDiagram } from './MermaidDiagram';

interface DocRendererProps {
  blocks: DocBlock[];
  isDark: boolean;
  onNavigateRoute: (route: string, headingId?: string) => void;
}

function resolveAssetUrl(src: string): string {
  if (/^(https?:|data:|blob:|\/)/i.test(src)) {
    return src;
  }
  const clean = src.replace(/^\.\//, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}

export const DocRenderer: React.FC<DocRendererProps> = ({
  blocks,
  isDark,
  onNavigateRoute,
}) => {
  const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
    const tokenRegex = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(text.slice(lastIndex, match.index));
      }
      const token = match[0];
      const key = `${keyPrefix}-${partIdx++}`;

      if (token.startsWith('[')) {
        const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          if (href.startsWith('#/')) {
            const route = href.slice(2);
            nodes.push(
              <a
                key={key}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute(route);
                }}
                className="font-medium text-blue-600 dark:text-cyan-400 underline decoration-blue-500/35 dark:decoration-cyan-400/35 underline-offset-4 hover:decoration-blue-600 dark:hover:decoration-cyan-300 transition-colors"
              >
                {renderInline(label, `${key}-lbl`)}
              </a>
            );
          } else {
            nodes.push(
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 dark:text-cyan-400 underline decoration-blue-500/35 dark:decoration-cyan-400/35 underline-offset-4 hover:decoration-blue-600 dark:hover:decoration-cyan-300 transition-colors"
              >
                {renderInline(label, `${key}-ext`)}
              </a>
            );
          }
        }
      } else if (token.startsWith('`')) {
        nodes.push(
          <code
            key={key}
            className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/90 px-1.5 py-0.5 text-[0.86em] font-mono text-slate-800 dark:text-cyan-200"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('**')) {
        nodes.push(
          <strong key={key} className="font-semibold text-slate-950 dark:text-white">
            {renderInline(token.slice(2, -2), `${key}-b`)}
          </strong>
        );
      } else if (token.startsWith('*')) {
        nodes.push(
          <em key={key} className="italic">
            {renderInline(token.slice(1, -1), `${key}-i`)}
          </em>
        );
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < text.length) {
      nodes.push(text.slice(lastIndex));
    }

    return nodes;
  };

  return (
    <div className="space-y-4 text-[15.5px] leading-7 text-slate-700 dark:text-slate-300">
      {blocks.map((block, index) => {
        if (block.type === 'divider') {
          return (
            <hr
              key={index}
              className="my-8 border-t border-slate-200 dark:border-slate-800/80"
            />
          );
        }

        if (block.type === 'heading') {
          const scrollToHeading = () => {
            const el = document.getElementById(block.id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          };

          if (block.level === 2) {
            return (
              <h2
                key={index}
                id={block.id}
                className="group scroll-mt-24 pt-6 pb-2 border-b border-slate-200/80 dark:border-slate-800/80 text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white flex items-center gap-2"
              >
                <span>{block.text}</span>
                <button
                  type="button"
                  onClick={scrollToHeading}
                  aria-label={`Jump to ${block.text}`}
                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-opacity cursor-pointer"
                >
                  <Link2 className="w-4 h-4" />
                </button>
              </h2>
            );
          }

          return (
            <h3
              key={index}
              id={block.id}
              className="group scroll-mt-24 pt-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2"
            >
              <span>{block.text}</span>
              <button
                type="button"
                onClick={scrollToHeading}
                aria-label={`Jump to ${block.text}`}
                className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-opacity cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
              </button>
            </h3>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={index} className="leading-7 text-slate-700 dark:text-slate-300">
              {renderInline(block.text, `p-${index}`)}
            </p>
          );
        }

        if (block.type === 'code') {
          return <CodeBlock key={index} language={block.language} code={block.code} />;
        }

        if (block.type === 'mermaid') {
          return <MermaidDiagram key={index} chart={block.chart} isDark={isDark} />;
        }

        if (block.type === 'list') {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <ListTag
              key={index}
              className={`my-3 space-y-2 pl-6 ${
                block.ordered ? 'list-decimal' : 'list-disc'
              } marker:text-blue-600 dark:marker:text-cyan-400`}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="pl-1 leading-7">
                  {renderInline(item, `li-${index}-${itemIdx}`)}
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === 'callout') {
          const styles =
            block.variant === 'warning'
              ? {
                  box: 'border-amber-300/80 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20',
                  icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
                  title: 'text-amber-900 dark:text-amber-300',
                }
              : block.variant === 'tip'
              ? {
                  box: 'border-emerald-300/80 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/20',
                  icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
                  title: 'text-emerald-900 dark:text-emerald-300',
                }
              : {
                  box: 'border-blue-200 dark:border-blue-500/30 bg-blue-50/70 dark:bg-blue-950/25',
                  icon: <Info className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />,
                  title: 'text-blue-950 dark:text-cyan-200',
                };

          return (
            <div
              key={index}
              className={`my-5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${styles.box}`}
            >
              {styles.icon}
              <div>
                <div className={`font-semibold mb-0.5 ${styles.title}`}>{block.title}</div>
                <div className="text-slate-700 dark:text-slate-300">
                  {renderInline(block.text, `callout-${index}`)}
                </div>
              </div>
            </div>
          );
        }

        if (block.type === 'table') {
          return (
            <div
              key={index}
              className="my-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800/90"
            >
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-100/80 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    {block.headers.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap"
                      >
                        {renderInline(h, `th-${index}-${hi}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/70 bg-white dark:bg-[#080d1a]">
                  {block.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-900/40 transition-colors"
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="px-4 py-2.5 text-slate-700 dark:text-slate-300 align-top"
                        >
                          {renderInline(cell, `td-${index}-${ri}-${ci}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'image') {
          return (
            <figure
              key={index}
              className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-950/95 p-2"
            >
              <img
                src={resolveAssetUrl(block.src)}
                alt={block.alt}
                loading="lazy"
                className="w-full h-auto rounded-lg"
              />
              {block.caption && (
                <figcaption className="px-2 pt-2 pb-1 text-center text-xs text-slate-400">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
};
