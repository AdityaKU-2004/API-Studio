export interface NavSectionMeta {
  id: string;
  code: string;
  title: string;
  description: string;
}

export const DOC_SECTIONS_META: NavSectionMeta[] = [
  {
    id: 'introduction',
    code: 'A',
    title: 'Introduction',
    description: 'Overview, capabilities, supported platforms, and quickstart.',
  },
  {
    id: 'installation',
    code: 'B',
    title: 'Installation',
    description: 'Linux .deb installation, desktop builds, updates, and uninstalling.',
  },
  {
    id: 'interface-guide',
    code: 'C',
    title: 'Interface Guide',
    description: 'Dashboard, Request Builder, Response Viewer, sidebar, and settings.',
  },
  {
    id: 'making-requests',
    code: 'D',
    title: 'Making API Requests',
    description: 'HTTP methods, query params, headers, bodies, settings, and responses.',
  },
  {
    id: 'authentication',
    code: 'E',
    title: 'Authentication',
    description: 'Basic, Bearer, JWT, API Key, OAuth 2.0 + PKCE, and mTLS.',
  },
  {
    id: 'collections-environments',
    code: 'F',
    title: 'Collections & Environments',
    description: 'Folders, variable precedence, dynamic values, history, and backups.',
  },
  {
    id: 'testing-automation',
    code: 'G',
    title: 'Testing & Automation',
    description: 'QuickJS pm.* scripts, assertions, JSON Schema, Collection Runner, and reports.',
  },
  {
    id: 'advanced-features',
    code: 'H',
    title: 'Advanced API Features',
    description: 'GraphQL, WebSocket, SSE, Response Diff, JSONPath, and 12 dev utilities.',
  },
  {
    id: 'specs-documentation',
    code: 'I',
    title: 'API Specs & Docs',
    description: 'OpenAPI 3.0, Swagger 2.0, docs export, contract testing, and versioning.',
  },
  {
    id: 'mocking-git',
    code: 'J',
    title: 'Mock Servers & Git',
    description: 'Local Axum mock servers, dynamic templates, and libgit2 repository tools.',
  },
  {
    id: 'performance-security',
    code: 'K',
    title: 'Performance & Security',
    description: 'Load/stress/spike/soak tests, security auditing, TLS inspection, and monitoring.',
  },
  {
    id: 'database-advanced-tools',
    code: 'L',
    title: 'Database & CLI Tools',
    description: 'SQLite, PostgreSQL, MySQL query editor, workflow builder, and api-studio CLI.',
  },
  {
    id: 'developer-docs',
    code: 'M',
    title: 'Developer Documentation',
    description: 'Frontend, Rust backend, Tauri 2 IPC, SQLite migrations, and packaging.',
  },
  {
    id: 'releases-ci',
    code: 'N',
    title: 'GitHub Actions & Releases',
    description: 'Automated Linux .deb builds, artifacts, tagging, and Docs Pages deploy.',
  },
  {
    id: 'troubleshooting-faq',
    code: 'O',
    title: 'Troubleshooting & FAQ',
    description: 'Solutions for installation, CORS/SSL, variables, SQLite, and build issues.',
  },
  {
    id: 'project-info',
    code: 'P',
    title: 'Project Information',
    description: 'About, roadmap, contributing, bug reports, Apache-2.0 license, and credits.',
  },
];
