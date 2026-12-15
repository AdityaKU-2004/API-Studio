import React, { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism.css';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-http';
import 'prismjs/components/prism-toml';
import { Check, Copy } from 'lucide-react';

const LANG_ALIASES: Record<string, string> = {
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  ts: 'typescript',
  tsx: 'typescript',
  js: 'javascript',
  jsx: 'javascript',
  rs: 'rust',
  yml: 'yaml',
  text: 'plain',
  plaintext: 'plain',
  txt: 'plain',
};

const LANG_LABELS: Record<string, string> = {
  bash: 'Bash',
  json: 'JSON',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  rust: 'Rust',
  sql: 'SQL',
  yaml: 'YAML',
  http: 'HTTP',
  toml: 'TOML',
  plain: 'Text',
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

interface CodeBlockProps {
  language: string;
  code: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const normalizedLang = LANG_ALIASES[language.toLowerCase()] || language.toLowerCase();
  const displayLabel = LANG_LABELS[normalizedLang] || language.toUpperCase() || 'CODE';

  const highlightedHtml = useMemo(() => {
    const grammar = Prism.languages[normalizedLang];
    if (grammar) {
      return Prism.highlight(code, grammar, normalizedLang);
    }
    return escapeHtml(code);
  }, [code, normalizedLang]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#0B1120]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800/90 bg-slate-100/80 dark:bg-slate-900/70">
        <span className="text-[11px] font-mono font-medium text-slate-600 dark:text-cyan-300/90">
          {displayLabel}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${displayLabel} snippet`}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        className={`language-${normalizedLang} !m-0 !rounded-none !bg-transparent overflow-x-auto !p-4 text-[13px] leading-relaxed text-slate-800 dark:text-slate-100 font-mono`}
      >
        <code
          className={`language-${normalizedLang} !bg-transparent !p-0`}
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      </pre>
    </div>
  );
};
