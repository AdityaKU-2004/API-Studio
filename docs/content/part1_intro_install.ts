import { DocPageInput } from '../src/types/docs';

export const PART1_PAGES: DocPageInput[] = [
  // =========================================================================
  // A. INTRODUCTION
  // =========================================================================
  {
    slug: 'welcome',
    sectionId: 'introduction',
    title: 'Welcome to API Studio',
    description:
      'Learn how API Studio combines multi-protocol API testing, QuickJS automation, OpenAPI design, local Axum mocking, and DevOps tooling.',
    markdown: `
![API Studio Overview Banner](images/hero-banner.svg)

Welcome to the official documentation for **API Studio** (\`v2.0.0\`). API Studio is a professional API development, testing, specification, and DevOps workbench designed for both zero-install **browser sessions** and native **Tauri 2 desktop execution**.

## What You Can Do with API Studio

- **Execute Multi-Protocol Requests**: Send HTTP/REST calls, inspect GraphQL queries, mutations, and subscriptions, stream Server-Sent Events (SSE), and exchange live WebSocket frames.
- **Automate & Validate Responses**: Author \`pm.*\` pre-request and post-response scripts inside a sandboxed **QuickJS WebAssembly** runtime, run visual assertions, and validate payloads against **Ajv JSON Schemas**.
- **Design & Document APIs**: Author OpenAPI 3.0 and Swagger 2.0 YAML/JSON specifications, compare API versions, generate HTML/Markdown/PDF/cURL documentation, and run contract validation.
- **Mock, Audit & Monitor**: Spin up local **Axum** mock servers (Desktop), run multi-VU load tests, audit HTTP security headers and TLS certificate chains, query SQLite/PostgreSQL/MySQL databases, and automate pipelines via the headless \`api-studio\` CLI.

## Choose Your Path

| If you want to... | Start here |
| :--- | :--- |
| Install the Linux Debian desktop package | [Debian Package Installation (.deb)](#/installation/install-debian) |
| Build and send your first HTTP call | [Creating Your First API Request](#/making-requests/first-api-request) |
| Write \`pm.test()\` scripts and run collections | [Introduction to API Testing](#/testing-automation/testing-introduction) |
| Inspect the Tauri 2 + Rust + React architecture | [Project Architecture](#/developer-docs/project-architecture) |
| Run CI/CD checks with \`api-studio\` CLI | [API Studio CLI](#/database-advanced-tools/api-studio-cli) |
`,
  },
  {
    slug: 'what-is-api-studio',
    sectionId: 'introduction',
    title: 'What is API Studio?',
    description:
      'Understand API Studio’s hybrid browser + native Tauri 2 desktop architecture and local-first design.',
    markdown: `
**API Studio** is a local-first API engineering environment built with **Tauri 2**, **Rust**, **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**.

Unlike cloud-only API clients that require external accounts before you can organize requests or run scripts, API Studio stores your collections, environments, request history, OpenAPI specs, and test reports directly on your machine.

## Two Runtime Modes, One Unified UI

API Studio adapts automatically depending on how it is launched:

1. **Browser Mode (\`npm run dev\`)**: Runs in any modern desktop browser. Persistent data is stored in **IndexedDB** via **Dexie.js** (schema \`DB_SCHEMA_V6\`), scripts execute inside an in-browser **QuickJS WASM** sandbox, and HTTP/GraphQL/WS/SSE calls use standard browser networking (subject to browser CORS rules).
2. **Native Desktop Mode (Tauri 2)**: Wraps the React UI in a native desktop window backed by a **Rust** engine (\`src-tauri/\`). Requests bypass browser CORS through **reqwest + rustls**, secrets use the **OS Keyring**, persistent state lives in **SQLite**, local mock servers bind via **Axum**, and Git repositories operate directly via **libgit2**.

> **Note:** API Studio does not ship a remote multi-tenant cloud sync server. Collaboration metadata, workspaces, comments, and activity logs are stored locally in IndexedDB/SQLite and can be shared cleanly through Git repositories, Postman Collection v2.1 exports, or full workspace backups.
`,
  },
  {
    slug: 'key-features',
    sectionId: 'introduction',
    title: 'Key Features',
    description:
      'Complete breakdown of API Studio capabilities across testing, specifications, mocking, DevOps, security, and database tools.',
    markdown: `
API Studio brings together every stage of the API lifecycle inside a single workspace.

## Protocol & Request Engine

- **HTTP/REST Client**: Full support for \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`, \`HEAD\`, and \`OPTIONS\`, query params, headers, cookies, redirects, SSL verification flags, and proxy configuration.
- **GraphQL Client**: Query and variable editors, schema introspection explorer, and live GraphQL subscriptions.
- **WebSocket & SSE Clients**: Bidirectional WebSocket message sending with saved templates, and real-time Server-Sent Events stream inspection.

## Testing, Scripting & Automation

- **Sandboxed QuickJS Scripting**: Pre-request and post-response \`pm.*\` scripts isolated from DOM and browser globals.
- **Visual Assertions & JSON Schema Validation**: Point-and-click assertion rules plus Draft-07 / Ajv JSON Schema checks.
- **Collection Runner & Test Suites**: Sequential or parameterized runs using CSV/JSON iteration datasets, with JSON, HTML, and CSV report export.
- **Automation Workflow Builder**: Multi-step visual workflows chaining API calls, assertions, delays, and conditions.

## Lifecycle, Mocking & DevOps

- **OpenAPI 3.0 & Swagger 2.0**: YAML/JSON editor, interactive API Explorer, API Version Snapshots with breaking-change diffing, contract testing, and HTML/Markdown/PDF/cURL documentation export.
- **Local Axum Mock Servers (Desktop)**: Route matching, dynamic \`{{$uuid}}\` / \`{{path.param}}\` templates, simulated delays, and live request logs.
- **Performance & Security**: Bounded load/stress/spike/soak tests with percentile latency metrics, security header auditing, and native \`rustls\` + \`x509-parser\` certificate inspection.
- **Database & Git Tools**: SQLite, PostgreSQL, and MySQL schema browsers and query editors, local \`git2\` staging/commit/diff/secret-scanning, and the standalone \`api-studio\` CLI binary.
`,
  },
  {
    slug: 'supported-platforms',
    sectionId: 'introduction',
    title: 'Supported Platforms',
    description:
      'Check operating system support, packaging status, and browser runtime availability for API Studio.',
    markdown: `
API Studio targets Linux desktop builds via CI/CD alongside local cross-platform Tauri 2 build scripts and standard browser mode.

## Platform Matrix

| Platform | Target / Packaging | Automated CI Builds | Status & Notes |
| :--- | :--- | :--- | :--- |
| **Linux (x86_64)** | Debian (\`.deb\`) | Yes (\`.github/workflows/build-deb.yml\`) | Built automatically on \`ubuntu-latest\` via \`npm run tauri:build:linux -- --bundles deb\`. |
| **Web Browser** | Modern Chromium, Firefox, Safari | Static Vite bundle | Works anywhere via \`npm run dev\` or \`npm run build\`; stores data in IndexedDB. |
| **Windows (x86_64)** | Local Tauri build script | Not yet configured | \`package.json\` defines \`tauri:build:windows\`, but must be compiled locally on Windows with MSVC & WebView2. |
| **macOS (Universal)** | Local Tauri build script | Not yet configured | \`package.json\` defines \`tauri:build:macos\`, but must be compiled locally on macOS with Xcode Command Line Tools. |

> **Important:** Automated GitHub Actions builds and GitHub Releases currently produce **Linux \`amd64\` (\`.deb\`)** installers only. See [Installing on Windows](#/installation/install-windows) and [Installing on macOS](#/installation/install-macos) for local build requirements.
`,
  },
  {
    slug: 'system-requirements',
    sectionId: 'introduction',
    title: 'System Requirements',
    description:
      'Hardware, operating system libraries, and toolchain requirements for running or building API Studio.',
    markdown: `
## Running the Packaged Desktop App (Linux \`.deb\`)

- **Architecture**: \`x86_64\` (\`amd64\`)
- **Distribution**: Debian 12+, Ubuntu 22.04+, or compatible Debian-based distributions
- **Runtime Libraries**: \`libwebkit2gtk-4.1\`, \`libgtk-3\`, \`libayatana-appindicator3\` (resolved automatically when installing with \`sudo apt install ./API-Studio_2.0.0_amd64.deb\`)
- **Memory & Disk**: Minimum 4 GB RAM recommended (8 GB+ when running Monaco Editor + large load tests); ~250 MB free disk space plus local SQLite workspace storage

## Running in Browser Mode

- Any current Chromium, Firefox, or WebKit browser with **WebAssembly** (for QuickJS script sandboxing) and **IndexedDB** enabled.

## Building from Source (Developers)

- **Node.js**: \`22+\` and \`npm\`
- **Rust**: \`1.77.2+\` via \`rustup\` (tested on stable \`x86_64-unknown-linux-gnu\`)
- **Linux Native Build Libraries**: \`build-essential\`, \`pkg-config\`, \`libssl-dev\`, \`libgtk-3-dev\`, \`libayatana-appindicator3-dev\`, \`librsvg2-dev\`, \`libwebkit2gtk-4.1-dev\`, \`libxdo-dev\`, \`patchelf\`
`,
  },
  {
    slug: 'application-overview',
    sectionId: 'introduction',
    title: 'Application Overview',
    description:
      'Understand how workspaces, collections, requests, scripts, native capabilities, and storage fit together.',
    markdown: `
![API Studio Hybrid Architecture](images/architecture-diagram.svg)

API Studio structures your work around **Workspaces** and **Projects**, backed by a unified capability bridge (\`src/services/desktop/runtimeBridge.ts\`).

## Core Mental Model

1. **Workspaces & Projects**: Top-level containers separating personal work from team project workspaces.
2. **Collections & Folders**: Hierarchical API request trees holding HTTP, GraphQL, WebSocket, and SSE definitions alongside collection-level variables and auth defaults.
3. **Environments & Global Variables**: Key-value variable sets with secret flags that resolve dynamically during request execution using \`{{variableName}}\`.
4. **Execution & Scripting Pipeline**: Requests interpolate variables, execute pre-request QuickJS hooks, dispatch through browser fetch or Rust \`reqwest\`, run post-response tests/schemas, and record entries to Request History.
5. **Lifecycle & DevOps Modules**: Specs, Mock Servers, Contract Tests, Performance Runs, Security Audits, Monitors, Database Connections, and Git workspaces share the same underlying project database.
`,
  },
  {
    slug: 'getting-started',
    sectionId: 'introduction',
    title: 'Getting Started',
    description:
      'Quickstart guide to launch API Studio in browser mode or install the desktop application and run your first request.',
    markdown: `
Choose whether you want to install the prebuilt Linux Debian package or run API Studio directly from source.

## Option A: Install on Ubuntu / Debian

1. Download \`API-Studio_2.0.0_amd64.deb\` from the repository's **Releases** page (or extract the \`api-studio-linux-deb\` workflow artifact).
2. Install using \`apt\` so system dependencies are resolved cleanly:

\`\`\`bash
sudo apt install ./API-Studio_2.0.0_amd64.deb
\`\`\`

3. Launch **API Studio** from your desktop application menu or run \`api-studio-desktop\` / the installed binary.

## Option B: Run Locally in Browser Mode

\`\`\`bash
git clone <your-repository-url>
cd api-studio
npm ci
npm run dev
\`\`\`

Open \`http://localhost:3000\` in your browser. Pre-seeded example collections and environments are loaded automatically via non-destructive seed migrations so you can test endpoints immediately.

## Next Step

Follow [Creating Your First API Request](#/making-requests/first-api-request) to build, authenticate, and test an HTTP call.
`,
  },

  // =========================================================================
  // B. INSTALLATION
  // =========================================================================
  {
    slug: 'install-linux',
    sectionId: 'installation',
    title: 'Installing on Linux',
    description:
      'Overview of Linux installation methods for API Studio, including Debian packages and source builds.',
    markdown: `
Linux (\`x86_64\`) is the primary packaged desktop target for API Studio.

## Installation Options

| Method | Best For | Requirements |
| :--- | :--- | :--- |
| **Debian Package (\`.deb\`)** | Ubuntu, Debian, Pop!_OS, Linux Mint | \`apt\`, \`x86_64\` system |
| **Build from Source (\`tauri:build:linux\`)** | Fedora, Arch, custom toolchains, contributors | Node.js 22+, Rust 1.77.2+, WebKitGTK 4.1 dev libraries |
| **Web Mode (\`npm run dev\`)** | Quick testing without native packages | Node.js 22+ and a modern browser |

For Debian and Ubuntu users, follow the dedicated [Debian Package Installation (.deb)](#/installation/install-debian) guide.

## Building from Source on Linux

\`\`\`bash
# Install Debian/Ubuntu build dependencies
sudo apt-get update && sudo apt-get install -y \\
  build-essential curl wget file pkg-config libssl-dev \\
  libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev \\
  libwebkit2gtk-4.1-dev libxdo-dev patchelf

# Install JS dependencies and build desktop bundle
npm ci
npm run tauri:build:linux -- --bundles deb
\`\`\`

Generated installers are written under \`src-tauri/target/x86_64-unknown-linux-gnu/release/bundle/deb/\`.
`,
  },
  {
    slug: 'install-debian',
    sectionId: 'installation',
    title: 'Debian Package Installation (.deb)',
    description:
      'Step-by-step instructions to download and install the API Studio .deb package from GitHub Releases or Actions artifacts.',
    markdown: `
API Studio builds a verified \`amd64\` Debian package using Tauri 2 (\`src-tauri/tauri.conf.json\`) and GitHub Actions (\`.github/workflows/build-deb.yml\`).

## 1. Download the \`.deb\` Package

### From GitHub Releases (Recommended)
1. Open the repository's **Releases** page on GitHub.
2. Select a tagged release such as **API Studio v2.0.0**.
3. Under **Assets**, download \`API-Studio_2.0.0_amd64.deb\` (exact filename matches the configured version).

### From GitHub Actions Artifacts (Latest Main or PR Builds)
1. Open the **Actions** tab and select **Build Linux Debian Package (.deb)**.
2. Open a completed workflow run.
3. Download the **\`api-studio-linux-deb\`** artifact (retained for 30 days) and extract the \`.deb\` file from the ZIP archive.

## 2. Install via \`apt\`

Always prefer \`apt install\` over bare \`dpkg -i\` so required shared libraries such as \`libwebkit2gtk-4.1-0\` are installed automatically:

\`\`\`bash
sudo apt update
sudo apt install ./API-Studio_2.0.0_amd64.deb
\`\`\`

If you already ran \`dpkg -i\` and saw missing dependency errors, repair them with:

\`\`\`bash
sudo apt-get install -f
\`\`\`

## 3. Verify Package Metadata

\`\`\`bash
dpkg-deb --info ./API-Studio_2.0.0_amd64.deb
\`\`\`

Package identity in \`src-tauri/tauri.conf.json\`:
- **Product Name**: \`API Studio\`
- **Identifier**: \`com.apistudio.app\`
- **Version**: \`2.0.0\`
- **Section**: \`devel\`
`,
  },
  {
    slug: 'install-windows',
    sectionId: 'installation',
    title: 'Installing on Windows',
    description:
      'Current Windows support status and instructions for compiling API Studio locally on Windows x86_64.',
    markdown: `
> **Note:** Prebuilt Windows installers (\`.msi\` / \`.exe\`) are **not** currently published by GitHub Actions. Only Linux \`.deb\` packages have an automated CI build workflow in \`.github/workflows/build-deb.yml\`.

You can still compile API Studio natively on Windows using the \`tauri:build:windows\` script defined in \`package.json\`.

## Prerequisites on Windows

1. **Node.js 22+** and \`npm\`
2. **Rustup** targeting \`x86_64-pc-windows-msvc\`
3. **Microsoft C++ Build Tools** (Desktop development with C++ workload)
4. **Microsoft Edge WebView2 Runtime** (preinstalled on Windows 11)

## Build Locally

\`\`\`bash
npm ci
npm run tauri:build:windows
\`\`\`

Alternatively, run API Studio immediately without native compilation in browser mode:

\`\`\`bash
npm ci
npm run dev
\`\`\`
`,
  },
  {
    slug: 'install-macos',
    sectionId: 'installation',
    title: 'Installing on macOS',
    description:
      'Current macOS support status and instructions for building API Studio locally with universal-apple-darwin.',
    markdown: `
> **Note:** Prebuilt macOS application bundles (\`.dmg\` / \`.app\`) are **not** currently generated by GitHub Actions. Only Linux \`.deb\` builds are automated in CI.

Developers on Apple Silicon or Intel Macs can build locally using \`tauri:build:macos\` from \`package.json\`.

## Prerequisites on macOS

1. **Xcode Command Line Tools**: \`xcode-select --install\`
2. **Node.js 22+** and \`npm\`
3. **Rustup** with both \`aarch64-apple-darwin\` and \`x86_64-apple-darwin\` targets for universal builds:

\`\`\`bash
rustup target add aarch64-apple-darwin x86_64-apple-darwin
\`\`\`

## Build Universal macOS Bundle

\`\`\`bash
npm ci
npm run tauri:build:macos
\`\`\`

Or run the web workbench immediately in Safari/Chrome via \`npm run dev\`.
`,
  },
  {
    slug: 'updating-api-studio',
    sectionId: 'installation',
    title: 'Updating API Studio',
    description:
      'How to upgrade API Studio safely while preserving your local SQLite database and IndexedDB collections.',
    markdown: `
Upgrading API Studio replaces the application binary without deleting your user data directory or SQLite database.

## Upgrading the Debian Package

Download the newer \`.deb\` release file and install it over the existing package:

\`\`\`bash
sudo apt install ./API-Studio_2.1.0_amd64.deb
\`\`\`

## Before Upgrading: Recommended Backup

API Studio automatically runs additive SQLite schema migrations on startup (\`src-tauri/src/database/migrations.rs\`). Still, creating a snapshot before major upgrades is good practice:

1. Open **Settings** or **Backup & Restore** in the top bar / sidebar tools.
2. Export a full JSON workspace backup or trigger an online SQLite **Backup** (\`db_backup\`).
3. Verify the exported \`.db\` or \`.json\` archive is readable.
`,
  },
  {
    slug: 'uninstalling-api-studio',
    sectionId: 'installation',
    title: 'Uninstalling API Studio',
    description:
      'Remove the API Studio Debian package cleanly and optionally remove local SQLite workspace files.',
    markdown: `
## Remove the Debian Package

To uninstall the API Studio binary while leaving your workspace data intact:

\`\`\`bash
sudo apt remove api-studio
\`\`\`

To also purge package-managed configuration files:

\`\`\`bash
sudo apt purge api-studio
sudo apt autoremove
\`\`\`

## Removing Local Workspace Data (Optional)

Tauri stores application data under the standard XDG application data directory matching identifier \`com.apistudio.app\` (typically \`~/.local/share/com.apistudio.app/\`, containing \`api-studio.db\`). Back up any collections or SQLite files you wish to keep before deleting that folder.
`,
  },
  {
    slug: 'troubleshooting-installation',
    sectionId: 'installation',
    title: 'Troubleshooting Installation',
    description:
      'Resolve common Linux .deb dependency issues, WebKitGTK rendering problems, and local build errors.',
    markdown: `
## Missing Shared Libraries After \`dpkg -i\`

**Symptom**: \`dpkg: dependency problems prevent configuration of api-studio\`.

**Fix**: Use \`apt\` instead of \`dpkg -i\`, or repair dependencies immediately:

\`\`\`bash
sudo apt-get install -f
sudo apt install ./API-Studio_2.0.0_amd64.deb
\`\`\`

## Blank Window or GPU Compositing Issues on Linux

On certain Wayland or virtualized Linux GPU drivers, WebKitGTK hardware acceleration may render blank frames. Launch API Studio with software compositing enabled:

\`\`\`bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 api-studio
\`\`\`

## Build Fails Locally on \`libwebkit2gtk-4.1-dev\`

Ensure you are on Ubuntu 22.04+ / Debian 12+ where \`libwebkit2gtk-4.1-dev\` is packaged, and install every package listed in [Installing on Linux](#/installation/install-linux).
`,
  },
];
