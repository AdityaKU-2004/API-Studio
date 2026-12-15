import { useCallback, useEffect, useMemo, useState } from 'react';
import { SearchModal } from './components/SearchModal';
import { DEFAULT_PAGE_PATH, getPageByRoute } from './data/docsRegistry';
import { SITE_CONFIG } from './data/siteConfig';
import { DocsLayout } from './layouts/DocsLayout';

function parseHashRoute(): { sectionId: string; slug: string } {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash) {
    const [sec, slug] = DEFAULT_PAGE_PATH.split('/');
    return { sectionId: sec, slug };
  }
  const parts = rawHash.split('/').filter(Boolean);
  if (parts.length === 1) {
    return { sectionId: '', slug: parts[0] };
  }
  return { sectionId: parts[0], slug: parts[1] };
}

export function App() {
  const [routeState, setRouteState] = useState<{ sectionId: string; slug: string }>(() =>
    parseHashRoute()
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('api_studio_docs_theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  const currentPage = useMemo(
    () => getPageByRoute(routeState.sectionId, routeState.slug),
    [routeState.sectionId, routeState.slug]
  );

  // Sync HTML class for Tailwind dark variant
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('api_studio_docs_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Update document title per active page
  useEffect(() => {
    document.title = `${currentPage.title} — ${SITE_CONFIG.docsTitle}`;
  }, [currentPage.title]);

  // Listen to browser hashchange (back/forward navigation & deep links)
  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', `#/${DEFAULT_PAGE_PATH}`);
    }
    const handleHashChange = () => {
      setRouteState(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigate = useCallback((route: string, headingId?: string) => {
    const normalized = route.replace(/^#?\/?/, '');
    const nextHash = `#/${normalized}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState(parseHashRoute());
    }

    window.setTimeout(() => {
      if (headingId) {
        const target = document.getElementById(headingId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 30);
  }, []);

  return (
    <>
      <DocsLayout
        currentPage={currentPage}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={navigate}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={navigate}
      />
    </>
  );
}

export default App;
