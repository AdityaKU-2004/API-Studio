export const SITE_CONFIG = {
  appName: 'API Studio',
  docsTitle: 'API Studio Docs',
  version: '2.0.0',
  identifier: 'com.apistudio.app',
  license: 'Apache-2.0',
  defaultRepoUrl: 'https://github.com/your-org/api-studio',
  debFilenameExample: 'API-Studio_2.0.0_amd64.deb',
};

export function resolveGitHubRepoUrl(): string {
  if (typeof window !== 'undefined') {
    const { hostname, pathname } = window.location;
    if (hostname.endsWith('.github.io')) {
      const owner = hostname.split('.')[0];
      const segments = pathname.split('/').filter(Boolean);
      const repo = segments[0] || 'api-studio';
      if (owner && repo) {
        return `https://github.com/${owner}/${repo}`;
      }
    }
  }
  return SITE_CONFIG.defaultRepoUrl;
}
