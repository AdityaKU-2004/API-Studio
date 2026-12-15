import { DocPageInput } from '../src/types/docs';

export const PART8_PAGES: DocPageInput[] = [
  // =========================================================================
  // N. GITHUB ACTIONS AND RELEASES
  // =========================================================================
  {
    slug: 'automated-build-overview',
    sectionId: 'releases-ci',
    title: 'Automated Build Overview',
    description:
      'How GitHub Actions validates TypeScript, React, Rust, and Debian (.deb) packaging automatically.',
    markdown: `
API Studio automates Linux desktop packaging via [\`.github/workflows/build-deb.yml\`](https://github.com/your-org/api-studio/blob/main/.github/workflows/build-deb.yml) and documentation hosting via \`.github/workflows/deploy-docs.yml\`.

## GitHub Actions \`.deb\` Build & Release Pipeline

\`\`\`mermaid
flowchart LR
    Trigger["Push to main / PR / Tag v*<br/>or Manual workflow_dispatch"] --> Env["Ubuntu Latest + Node 22 + Rust<br/>+ WebKitGTK 4.1 Deps"]
    Env --> Front["npm ci -> npm run build -> npm run lint"]
    Front --> Cargo["cargo check --all-targets<br/>(x86_64-unknown-linux-gnu)"]
    Cargo --> Bundle["npm run tauri:build:linux -- --bundles deb"]
    Bundle --> Verify["dpkg-deb --info & --contents<br/>Verify amd64 & non-empty archive"]
    Verify --> Artifact["Upload Artifact: api-studio-linux-deb"]
    Artifact -->|If tag matches v*| Release["softprops/action-gh-release@v2<br/>Publish GitHub Release + .deb"]
\`\`\`
`,
  },
  {
    slug: 'linux-debian-build',
    sectionId: 'releases-ci',
    title: 'Linux Debian Build',
    description:
      'Details of the x86_64-unknown-linux-gnu Debian package generation and dpkg-deb verification checks.',
    markdown: `
Every run of \`build-deb.yml\` validates the generated Debian archive before uploading it:

1. Locates \`*.deb\` under \`src-tauri/target/**/release/bundle/deb/\`.
2. Runs \`dpkg-deb --info\` and \`dpkg-deb --contents\`.
3. Asserts \`Package\` and \`Version\` fields are non-empty, \`Architecture\` equals \`amd64\`, and the archive contains compiled bundle files.
4. Fails fast if any check fails so broken packages are never uploaded as artifacts or releases.
`,
  },
  {
    slug: 'github-actions-workflow',
    sectionId: 'releases-ci',
    title: 'GitHub Actions Workflow',
    description:
      'Walk through triggers, caching, permissions, and jobs in .github/workflows/build-deb.yml and deploy-docs.yml.',
    markdown: `
## 1. Linux Desktop Build (\`.github/workflows/build-deb.yml\`)

- **Triggers**: \`push\` to \`main\`, tags \`v*\`, \`pull_request\` targeting \`main\`, and \`workflow_dispatch\`.
- **Caches**: \`actions/setup-node@v4\` (\`cache: 'npm'\`) and \`swatinem/rust-cache@v2\` (\`workspaces: src-tauri\`).
- **Two-Job Security Split**: \`build-deb\` runs with \`contents: read\`; \`release\` runs only on pushed \`v*\` tags with \`contents: write\` to publish GitHub Releases.

## 2. Documentation Site Deployment (\`.github/workflows/deploy-docs.yml\`)

- **Triggers**: Pushes modifying \`docs/**\` or \`.github/workflows/deploy-docs.yml\`, plus \`workflow_dispatch\`.
- **Build & Deploy**: Installs \`docs/package-lock.json\` cleanly, runs \`npm run lint\` and \`npm run build\` inside \`docs/\` with GitHub Pages base-path awareness, and publishes \`docs/dist\` via \`actions/deploy-pages@v4\`.
`,
  },
  {
    slug: 'creating-a-release',
    sectionId: 'releases-ci',
    title: 'Creating a Release',
    description:
      'Bump package versions consistently and push a v* tag to publish an automated GitHub Release.',
    markdown: `
To publish an official Linux release with the \`.deb\` package attached automatically:

## Release Checklist

1. Update the version string consistently in:
   - \`package.json\` (\`"version"\`)
   - \`package-lock.json\` (run \`npm install --package-lock-only\`)
   - \`src-tauri/tauri.conf.json\` (\`"version"\`)
   - \`src-tauri/Cargo.toml\` (\`version\`) and \`src-tauri/Cargo.lock\`
2. Commit the version bump to \`main\` and confirm CI passes.
3. Tag and push:

\`\`\`bash
git tag v2.0.0
git push origin v2.0.0
\`\`\`

GitHub Actions automatically creates the release **\`API Studio v2.0.0\`** with generated release notes and attaches the verified \`.deb\` file.
`,
  },
  {
    slug: 'downloading-artifacts',
    sectionId: 'releases-ci',
    title: 'Downloading Artifacts',
    description:
      'Download api-studio-linux-deb artifacts from PR or main-branch workflow runs for testing before tagging.',
    markdown: `
Every push to \`main\`, pull request targeting \`main\`, or manual workflow dispatch uploads the \`.deb\` package as a downloadable artifact:

1. Open your repository's **Actions** tab on GitHub.
2. Click **Build Linux Debian Package (.deb)**.
3. Select a green completed run.
4. Under **Artifacts**, download **\`api-studio-linux-deb\`** (retained for **30 days**).
5. Unzip the downloaded archive to extract \`API-Studio_2.0.0_amd64.deb\` and install with \`sudo apt install ./API-Studio_2.0.0_amd64.deb\`.
`,
  },
  {
    slug: 'version-tagging',
    sectionId: 'releases-ci',
    title: 'Version Tagging',
    description:
      'Semantic versioning conventions and tag matching rules used by the release workflow.',
    markdown: `
The release job in \`.github/workflows/build-deb.yml\` runs when:

\`\`\`yaml
if: github.event_name == 'push' && startsWith(github.ref, 'refs/tags/v')
\`\`\`

## Recommended Tag Format

- Standard releases: \`v2.0.0\`, \`v2.1.0\`, \`v2.1.1\`
- Keep the numeric version aligned with \`src-tauri/tauri.conf.json\` so the generated \`API-Studio_<version>_amd64.deb\` filename matches the GitHub Release title.
`,
  },
  {
    slug: 'release-troubleshooting',
    sectionId: 'releases-ci',
    title: 'Release Troubleshooting',
    description:
      'Diagnose GitHub Actions permission errors, missing tag triggers, or release upload failures.',
    markdown: `
## Release Job Did Not Run After Pushing Code

The \`release\` job only triggers on pushed Git tags starting with \`v\` (e.g., \`git push origin v2.0.0\`), not on ordinary commits to \`main\`.

## \`softprops/action-gh-release\` Fails with 403 Permission Denied

Verify that repository **Settings > Actions > General > Workflow permissions** permits \`GITHUB_TOKEN\` write access or that the job's explicit \`permissions: contents: write\` is enabled on the repository.

## No \`.deb\` File Found in Artifact Step

Ensure \`src-tauri/tauri.conf.json\` retains \`"bundle": { "active": true, "targets": ["deb"] }\` and that \`npm run tauri:build:linux -- --bundles deb\` finished without errors.
`,
  },

  // =========================================================================
  // O. TROUBLESHOOTING AND FAQ
  // =========================================================================
  {
    slug: 'common-installation-issues',
    sectionId: 'troubleshooting-faq',
    title: 'Common Installation Issues',
    description:
      'Solutions for Linux .deb installation errors, missing WebKit dependencies, and desktop startup quirks.',
    markdown: `
## \`dpkg: dependency problems\` When Installing \`.deb\`

Using \`dpkg -i\` directly does not fetch missing system packages. Use \`apt install\` instead:

\`\`\`bash
sudo apt install ./API-Studio_2.0.0_amd64.deb
\`\`\`

## Application Opens with Blank Window on Linux

Disable DMA-BUF rendering in WebKitGTK when running under incompatible GPU or Wayland drivers:

\`\`\`bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 api-studio
\`\`\`
`,
  },
  {
    slug: 'network-ssl-errors',
    sectionId: 'troubleshooting-faq',
    title: 'Network & SSL/TLS Errors',
    description:
      'Fix CORS blocks in browser mode, self-signed certificate failures, and proxy routing issues.',
    markdown: `
## CORS Errors in Browser Mode

Browsers enforce Cross-Origin Resource Sharing (CORS) on \`fetch()\` calls if the remote API does not send \`Access-Control-Allow-Origin\`.

**Fix**: Use the **Native Desktop (Tauri 2)** application, which executes requests in Rust (\`reqwest\`) without browser CORS restrictions.

## Self-Signed Certificate Errors on Localhost

In Desktop mode, open the request **Settings** tab and disable **Verify SSL Certificates** for trusted local development servers, or attach your local root CA PEM under **Auth > mTLS**.
`,
  },
  {
    slug: 'auth-json-issues',
    sectionId: 'troubleshooting-faq',
    title: 'Authentication & Invalid JSON Errors',
    description:
      'Debug 401/403 responses, unresolved {{variables}}, OAuth PKCE mismatches, and JSON parsing issues.',
    markdown: `
## Unresolved \`{{variable}}\` Sent Literally in Request

Check three things:
1. Ensure the target environment is selected in the **TopBar** dropdown.
2. Verify the variable row checkbox is **enabled**.
3. Check for typos in variable casing (\`{{baseUrl}}\` vs \`{{base_url}}\`).

## \`pm.response.json()\` Throws Invalid JSON

An upstream endpoint may have returned an HTML error page (\`502 Bad Gateway\`) or empty \`204\` body. Guard script assertions by checking status code first:

\`\`\`javascript
pm.test('Status is 200 JSON', function () {
  pm.expect(pm.response.code).to.equal(200);
  const data = pm.response.json();
  pm.expect(data).to.be.an('object');
});
\`\`\`
`,
  },
  {
    slug: 'database-backup-git-issues',
    sectionId: 'troubleshooting-faq',
    title: 'Database, Backup & Git Issues',
    description:
      'Resolve IndexedDB vs. SQLite migration questions, read-only SQL guards, and Git secret scan blocks.',
    markdown: `
## IndexedDB Data Not Appearing in Desktop SQLite

Browser IndexedDB storage and Desktop SQLite storage live in separate runtimes. Export your browser workspace JSON (or use **SQLite Migration**) and import it into the desktop application via \`db_import_indexeddb\`.

## SQL Query Blocked by Read-Only Guard

Database Tools default to **Read-Only** mode for safety. Toggle read-only mode off explicitly when executing verified write statements and confirm the destructive-query prompt.

## Git Commit Blocked by Secret Scanner

\`git_scan_staged_secrets\` detected a pattern matching an API key, token, or private key in your staged diff. Remove the hardcoded secret, replace it with an \`{{envVar}}\` placeholder, re-stage, and commit cleanly.
`,
  },
  {
    slug: 'build-dependency-packaging-faq',
    sectionId: 'troubleshooting-faq',
    title: 'Build, Tauri Mismatch & Debian Packaging FAQ',
    description:
      'Fixes for npm ERESOLVE (Vite 8 + esbuild), Tauri JS/Rust version mismatches, and rusqlite backup feature flags.',
    markdown: `
## \`npm error code ERESOLVE\` Between Vite 8 and \`esbuild\`

Vite 8 requires \`esbuild@"^0.27.0 || ^0.28.0"\`. Ensure \`package.json\` uses \`"esbuild": "^0.28.2"\` (and regenerated \`package-lock.json\`), never \`0.25.x\`.

## \`Found version mismatched Tauri packages\`

Tauri CLI verifies that JavaScript packages match Rust crate minor versions in \`src-tauri/Cargo.lock\`:
- \`@tauri-apps/api\` ↔ \`tauri\` (e.g. \`2.13.0\`)
- \`@tauri-apps/plugin-dialog\` ↔ \`tauri-plugin-dialog\` (e.g. \`2.9.0\`)
- \`@tauri-apps/plugin-fs\` ↔ \`tauri-plugin-fs\` (e.g. \`2.8.0\`)

Pin matching exact versions in \`package.json\` and regenerate \`package-lock.json\` whenever updating \`Cargo.lock\`.

## Rust \`rusqlite::backup\` or Borrow Errors

Ensure \`src-tauri/Cargo.toml\` includes \`rusqlite = { version = "0.32", features = ["bundled", "backup"] }\` and drop any \`Backup\` instance inside an inner block before reusing \`conn\`.
`,
  },

  // =========================================================================
  // P. PROJECT INFORMATION
  // =========================================================================
  {
    slug: 'about-api-studio',
    sectionId: 'project-info',
    title: 'About API Studio',
    description:
      'Learn about API Studio’s architecture philosophy, local-first principles, and technology stack.',
    markdown: `
**API Studio** (\`v2.0.0\`) was engineered to unify everyday API debugging, automated testing, OpenAPI specification lifecycle management, local mocking, performance benchmarking, security inspection, and database verification inside a fast, local-first workbench.

## Technology Stack

- **Desktop Shell**: Tauri 2 + Rust 2021 (\`1.77.2+\`)
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4, Zustand 5, Monaco Editor, Recharts, Lucide Icons
- **Scripting & Validation**: QuickJS WebAssembly (\`quickjs-emscripten\`), Ajv, \`jsonpath-plus\`, \`js-yaml\`
- **Native Rust Engines**: \`reqwest\`, \`rustls\`, \`tokio-tungstenite\`, \`x509-parser\`, \`rusqlite\`, \`tokio-postgres\`, \`mysql_async\`, \`axum\`, \`git2\`, \`keyring\`, \`clap\`
`,
  },
  {
    slug: 'roadmap',
    sectionId: 'project-info',
    title: 'Roadmap',
    description:
      'Review completed engineering phases and upcoming packaging and workflow priorities.',
    markdown: `
## Implemented Milestones

- **Phases 1–4**: Request Builder, HTTP Engine, Collections, Environments, IndexedDB & SQLite persistence, Postman v2.1 Import/Export.
- **Phases 5–7**: QuickJS \`pm.*\` Sandbox, Assertions, JSON Schema Validation, Collection Runner, GraphQL, WebSocket, SSE, Response Diff, Developer Utilities.
- **Phase 8**: OpenAPI 3.0 / Swagger 2.0 Spec Editor, API Explorer, Docs Export, Version Diffing, Contract Testing, Axum Mock Servers, \`git2\` Workspace & Secret Scanner.
- **Phase 9**: Load/Stress/Spike/Soak Engine, Security & TLS Auditor, Background Monitoring, SQLite/PostgreSQL/MySQL DB Tools, Workflow Builder, Headless \`api-studio\` CLI, and Automated Linux \`.deb\` CI Releases.

## Future Expansion Areas

- Dedicated GitHub Actions release workflows for Windows (\`.msi\`/\`.exe\`) and macOS (\`.dmg\`) bundles alongside Linux \`.deb\`
- Optional encrypted remote sync adapters for teams sharing workspaces beyond Git exports
`,
  },
  {
    slug: 'contributing',
    sectionId: 'project-info',
    title: 'Contributing',
    description:
      'Guidelines for contributing frontend features, Rust backend commands, tests, and documentation updates.',
    markdown: `
Contributions to API Studio and its documentation are welcome!

## Contribution Workflow

1. Fork the repository and create a descriptive feature branch from \`main\`.
2. Follow [Development Environment Setup](#/developer-docs/dev-environment-setup) to verify Node.js 22+ and Rust builds.
3. Run all verification checks before opening a pull request:

\`\`\`bash
npm run lint
npm run build
npm test
cd src-tauri && cargo check --all-targets
\`\`\`

4. For documentation changes under \`docs/\`, verify \`npm --prefix docs run lint\` and \`npm --prefix docs run build\` pass cleanly.
`,
  },
  {
    slug: 'reporting-bugs',
    sectionId: 'project-info',
    title: 'Reporting Bugs',
    description:
      'What diagnostic details to include when filing a clear, actionable bug report.',
    markdown: `
When reporting an issue on GitHub Issues, include:

1. **Runtime Mode**: Browser Mode (browser & version) or Desktop (\`.deb\` version & Linux distro)
2. **Steps to Reproduce**: Minimal request, OpenAPI snippet, or script reproducing the issue
3. **Expected vs. Actual Behavior**
4. **Sanitized Diagnostics**: Export logs from **Settings > Diagnostics** (\`export_diagnostic_logs\`, which automatically redacts auth headers) or attach terminal output from \`npm run lint\` / \`cargo check\`
`,
  },
  {
    slug: 'feature-requests',
    sectionId: 'project-info',
    title: 'Feature Requests',
    description:
      'How to propose new protocols, CI integrations, or developer tools cleanly.',
    markdown: `
Before proposing a new feature:

1. Check existing capabilities in [Key Features](#/introduction/key-features) and [Roadmap](#/project-info/roadmap).
2. Describe the real-world API engineering workflow the feature unblocks.
3. Specify whether it applies to Browser Mode, Native Tauri Desktop, or the \`api-studio\` CLI.
`,
  },
  {
    slug: 'license',
    sectionId: 'project-info',
    title: 'License',
    description:
      'Review API Studio’s Apache-2.0 SPDX license declaration and repository licensing notes.',
    markdown: `
Source entry files in API Studio (such as \`src/App.tsx\`) declare:

\`\`\`text
SPDX-License-Identifier: Apache-2.0
\`\`\`

> **Note:** Check the repository root before redistribution—if a standalone \`LICENSE\` text file has not yet been committed alongside the SPDX headers, maintainers can add the full Apache License 2.0 text file directly at the repository root.
`,
  },
  {
    slug: 'acknowledgements',
    sectionId: 'project-info',
    title: 'Acknowledgements',
    description:
      'Open-source projects and Rust/TypeScript ecosystems powering API Studio and its documentation site.',
    markdown: `
API Studio stands on the shoulders of the open-source Rust and JavaScript ecosystems:

- **Tauri 2**, **Tokio**, **Reqwest**, **Rustls**, **Axum**, **Rusqlite**, **git2**, **Clap**
- **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Zustand**, **Monaco Editor**, **Dexie.js**, **QuickJS-Emscripten**, **Ajv**, **Recharts**, **Lucide**
- **Documentation Site**: React, Tailwind CSS, **PrismJS**, and **Mermaid**
`,
  },
];
