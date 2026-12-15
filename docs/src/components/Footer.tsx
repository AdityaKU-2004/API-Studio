import React from 'react';
import { resolveGitHubRepoUrl, SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const repoUrl = resolveGitHubRepoUrl();

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800/80 pt-8 pb-12 text-xs text-slate-500 dark:text-slate-400">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {SITE_CONFIG.appName}
          </span>{' '}
          v{SITE_CONFIG.version} &middot; {SITE_CONFIG.license} License
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#/installation/install-debian"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('installation/install-debian');
            }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Debian Install
          </a>
          <a
            href="#/developer-docs/project-architecture"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('developer-docs/project-architecture');
            }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Architecture
          </a>
          <a
            href="#/project-info/license"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('project-info/license');
            }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            License
          </a>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            GitHub Repository
          </a>
        </div>
      </div>
    </footer>
  );
};
