import React from 'react';
import { Github, Menu, Moon, Search, Sun } from 'lucide-react';
import { resolveGitHubRepoUrl, SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onToggleMobileNav: () => void;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleTheme,
  onOpenSearch,
  onToggleMobileNav,
  onNavigateHome,
}) => {
  const repoUrl = resolveGitHubRepoUrl();
  const logoSrc = `${import.meta.env.BASE_URL || './'}logo.svg`;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/90 dark:border-slate-800/80 bg-white/90 dark:bg-[#060913]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileNav}
            aria-label="Toggle documentation navigation"
            className="lg:hidden rounded-lg border border-slate-200 dark:border-slate-800 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>

          <a
            href="#/introduction/welcome"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="flex items-center gap-2.5 group"
          >
            <img src={logoSrc} alt="API Studio Logo" className="w-8 h-8 rounded-lg shrink-0" />
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-base tracking-tight text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                {SITE_CONFIG.appName}
              </span>
              <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400">
                Documentation
              </span>
            </div>
          </a>

          <span className="hidden md:inline-block text-xs font-mono text-slate-500 dark:text-slate-400 pl-1">
            v{SITE_CONFIG.version}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-1.5 text-sm text-slate-500 dark:text-slate-400 hover:border-blue-400/60 dark:hover:border-cyan-500/40 hover:text-slate-800 dark:hover:text-slate-200 transition-colors w-40 sm:w-64 cursor-pointer"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Search docs...</span>
            </span>
            <kbd className="hidden sm:inline-block rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub repository"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
};
