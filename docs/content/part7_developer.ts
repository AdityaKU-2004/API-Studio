import { DocPageInput } from '../src/types/docs';

export const PART7_PAGES: DocPageInput[] = [
  // =========================================================================
  // M. DEVELOPER DOCUMENTATION
  // =========================================================================
  {
    slug: 'dev-environment-setup',
    sectionId: 'developer-docs',
    title: 'Development Environment Setup',
    description:
      'Set up Node.js 22, Rust 1.77.2+, and Tauri 2 system libraries to develop and test API Studio locally.',
    markdown: `
This guide covers setting up a local engineering environment for contributing to API Studio’s React frontend and Rust/Tauri 2 backend.

## Prerequisites

- **Node.js 22+** and **npm**
- **Rust 1.77.2+** (installed via \`rustup\`)
- **Linux Tauri 2 System Packages** (required for native desktop compilation):

\`\`\`bash
sudo apt-get update && sudo apt-get install -y \\
  build-essential curl wget file pkg-config libssl-dev \\
  libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev \\
  libwebkit2gtk-4.1-dev libxdo-dev patchelf
\`\`\`

## Quick Verification Commands

\`\`\`bash
# Install root workspace dependencies
npm ci

# Start Vite browser dev server on http://localhost:3000
npm run dev

# Type-check & build React bundle
npm run lint
npm run build

# Run Vitest unit & integration suite
npm test

# Verify Rust backend compiles cleanly
cd src-tauri && cargo check --all-targets
\`\`\`
`,
  },
  {
    slug: 'project-architecture',
    sectionId: 'developer-docs',
    title: 'Project Architecture',
    description:
      'High-level architecture of API Studio’s dual Browser + Tauri 2 Desktop runtime, storage adapters, and service layers.',
    markdown: `
API Studio uses a modular hybrid architecture where a single React + TypeScript codebase runs both standalone in the browser and inside a native Tauri 2 WebView backed by Rust.

## System Architecture Diagram

\`\`\`mermaid
flowchart TB
    UI["React 19 + TypeScript UI<br/>(Monaco, Recharts, Tailwind CSS)"] --> Stores["Zustand State Stores<br/>(33 Domain Stores)"]
    Stores --> Bridge["Runtime Capability Bridge<br/>(src/services/desktop/runtimeBridge.ts)"]

    Bridge -->|Browser Mode| WebHTTP["Browser fetch / WebSocket / SSE"]
    Bridge -->|Browser Mode| IDB["Dexie.js IndexedDB<br/>(DB_SCHEMA_V6)"]
    Bridge -->|Both Modes| QJS["QuickJS WASM Sandbox<br/>(pm.* Scripts & Tests)"]

    Bridge -->|Tauri 2 IPC| Tauri["Tauri 2 Invoke Layer<br/>(src-tauri/src/commands/)"]
    Tauri --> Net["Native Networking<br/>(reqwest, rustls, tungstenite)"]
    Tauri --> DB["SQLite Storage + Backup<br/>(rusqlite v3 schema)"]
    Tauri --> Sec["OS Keyring & Sanitizer<br/>(keyring + header redaction)"]
    Tauri --> DevOps["Axum Mock Server, libgit2,<br/>Load Engine, DB Tools"]
\`\`\`

## Repository Layout

\`\`\`text
api-studio/
├── docs/                  # Standalone Vite + React docs website & live SVGs
├── src/                   # React 19 frontend, Zustand stores, services, Dexie, QuickJS
├── src-tauri/             # Rust Tauri 2 desktop backend & api-studio CLI binary
└── .github/workflows/     # build-deb.yml (.deb CI) & deploy-docs.yml (GitHub Pages)
\`\`\`
`,
  },
  {
    slug: 'frontend-architecture',
    sectionId: 'developer-docs',
    title: 'Frontend Architecture',
    description:
      'Explore React 19 components, feature modules, Monaco Editor integration, and TypeScript service boundaries.',
    markdown: `
The frontend under \`src/\` is built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS 4**.

## Key Directory Responsibilities

| Directory | Role |
| :--- | :--- |
| \`src/components/\` | Layout shell (\`TopBar\`, \`Sidebar\`, \`WorkspaceSplit\`), Request Builder tabs, Response Viewer, Runner, Console, and Modals. |
| \`src/features/\` | 22 domain feature workspaces: \`openapi\`, \`mocking\`, \`git\`, \`performance\`, \`security\`, \`monitoring\`, \`database-tools\`, \`workflows\`, \`cicd\`, \`developer-tools\`, etc. |
| \`src/services/\` | Protocol executors, \`quickjs-emscripten\` sandbox, \`variableResolver\`, OpenAPI parser/diff, Postman import/export, and Tauri \`runtimeBridge\`. |
| \`src/database/\` & \`src/repositories/\` | Dexie.js IndexedDB schema (\`v6\`), seed data, and typed data-access repositories. |
| \`src/stores/\` | 33 Zustand stores managing slice-specific reactive state. |
| \`src/tests/\` | Vitest + \`fake-indexeddb\` test suites covering resolvers, auth, scripting, and persistence. |
`,
  },
  {
    slug: 'rust-backend-architecture',
    sectionId: 'developer-docs',
    title: 'Rust Backend Architecture',
    description:
      'Understand the crates, async Tokio runtime, managed state registries, and modules inside src-tauri/src/.',
    markdown: `
The Rust crate (\`api_studio_desktop\` / library \`api_studio_lib\`) in \`src-tauri/\` exposes native capabilities safely to the WebView and powers the \`api-studio\` CLI binary.

## Managed Tauri State Registries (\`src-tauri/src/lib.rs\`)

On startup, \`run()\` initializes SQLite migrations and registers thread-safe state managers:
- \`DbState\` — Mutex-guarded SQLite connection initialized at \`app_data_dir()/api-studio.db\`
- \`ProxyState\` — Global HTTP/HTTPS/SOCKS5 proxy settings
- \`HttpCancelRegistry\`, \`DbQueryCancelRegistry\`, \`PerformanceRunRegistry\` — Cancellation token registries
- \`WebSocketManager\`, \`SseManager\`, \`GraphqlSubscriptionManager\` — Live streaming session registries
- \`MockServerManager\` & \`MonitorSchedulerManager\` — Background Tokio tasks with graceful shutdown on \`RunEvent::Exit\`
- \`LogBuffer\` — Diagnostic ring buffer
`,
  },
  {
    slug: 'tauri-integration',
    sectionId: 'developer-docs',
    title: 'Tauri Integration',
    description:
      'How the frontend detects Tauri at runtime and communicates cleanly over IPC commands and events.',
    markdown: `
## Frontend-to-Backend IPC Flow

\`\`\`mermaid
sequenceDiagram
    participant Comp as React Component / Store
    participant Bridge as runtimeBridge.ts
    participant IPC as Tauri invoke()
    participant Cmd as Rust Command Handler
    participant Svc as Rust Service / State

    Comp->>Bridge: executeRequest(payload)
    alt Desktop Tauri Runtime Detected
        Bridge->>IPC: invoke('execute_http_request', args)
        IPC->>Cmd: Deserialize JSON payload
        Cmd->>Svc: Execute via reqwest + rustls
        Svc-->>Cmd: Structured response + timing + headers
        Cmd-->>IPC: Serialize Result<T, AppError>
        IPC-->>Bridge: Promise resolves
    else Browser Runtime
        Bridge->>Bridge: Fallback to browser fetch() + AbortController
    end
    Bridge-->>Comp: Unified Response object
\`\`\`

Tauri capability detection ensures the exact same React UI runs gracefully in both standalone web browsers and the native desktop binary.
`,
  },
  {
    slug: 'sqlite-database-architecture',
    sectionId: 'developer-docs',
    title: 'SQLite Database Architecture',
    description:
      'Review API Studio’s 3-version SQLite schema migrations, relational indexes, JSON payload storage, and online hot backups.',
    markdown: `
Desktop persistence lives in \`src-tauri/src/database/\` (\`migrations.rs\`, \`connection.rs\`, \`repositories.rs\`) using \`rusqlite\` with \`bundled\` and \`backup\` features.

## Schema Migrations (\`LATEST_SCHEMA_VERSION = 3\`)

\`\`\`mermaid
flowchart LR
    V1["Migration v1<br/>Core API Studio<br/>collections, folders, requests,<br/>environments, history, suites, reports"] --> V2["Migration v2<br/>Lifecycle & Collaboration<br/>workspaces, projects, api_specifications,<br/>api_versions, mock_servers, git_repository_configs"]
    V2 --> V3["Migration v3<br/>DevOps, Perf & DB Tools<br/>performance_test_*, security_*,<br/>monitoring_*, database_connection_profiles,<br/>automation_workflows, cli_configurations"]
\`\`\`

## Online Backup & Restore

\`repositories.rs\` uses \`rusqlite::backup::Backup::new()\` scoped cleanly inside inner blocks so \`PRAGMA foreign_keys = ON;\` executes after the \`Backup\` guard drops, avoiding file locks and borrow conflicts.
`,
  },
  {
    slug: 'native-http-engine',
    sectionId: 'developer-docs',
    title: 'Native HTTP Engine',
    description:
      'How reqwest + rustls executes CORS-free requests with custom TLS certificates, proxy routing, and timing telemetry.',
    markdown: `
## HTTP Execution Lifecycle

\`\`\`mermaid
flowchart LR
    Req["1. Resolve Variables<br/>(Request > Env > Folder > Col > Global)"] --> Pre["2. QuickJS Pre-Request<br/>(pm.environment / pm.variables)"]
    Pre --> Auth["3. Materialize Auth<br/>(Bearer / Basic / OAuth2 / mTLS)"]
    Auth --> Transport["4. Rust reqwest + rustls<br/>(Proxy + Redirects + Timeout + Cancel Token)"]
    Transport --> Parse["5. Parse Body, Headers,<br/>Cookies & Phase Timings"]
    Parse --> Post["6. QuickJS pm.test() &<br/>Ajv JSON Schema Check"]
    Post --> Hist["7. Persist to History<br/>(SQLite / IndexedDB)"]
\`\`\`

Unlike browser \`fetch\`, the Rust \`reqwest\` client:
- Enforces or skips TLS verification per request when testing local self-signed certificates
- Supports client mTLS certificates via \`NativeTlsConfig\`
- Supports \`gzip\`, \`brotli\`, \`deflate\`, \`multipart\`, \`cookies\`, and \`socks\` proxies
- Records granular timing metrics and responds instantaneously to \`cancel_http_request\`
`,
  },
  {
    slug: 'networking-architecture',
    sectionId: 'developer-docs',
    title: 'Networking Architecture',
    description:
      'Review multi-protocol Rust modules for GraphQL, WebSocket, SSE, Proxy configuration, and TLS certificate inspection.',
    markdown: `
\`src-tauri/src/networking/\` isolates protocol transports cleanly:

| Module | Underlying Crate | Purpose |
| :--- | :--- | :--- |
| \`http_client.rs\` | \`reqwest\` + \`rustls\` | HTTP/HTTPS execution, mTLS, cancellation tokens, timing metrics |
| \`graphql_client.rs\` | \`reqwest\` + WS | GraphQL queries, mutations, introspection, and subscriptions |
| \`websocket_manager.rs\` | \`tokio-tungstenite\` | Persistent \`ws://\` / \`wss://\` connections and bidirectional frames |
| \`sse_manager.rs\` | \`reqwest\` stream | Server-Sent Events stream parser emitting events to the frontend |
| \`proxy_manager.rs\` | \`ProxyState\` | Global proxy URL, bypass rules, and credential injection |
| \`certificate_inspector.rs\` | \`tokio-rustls\` + \`x509-parser\` | Native TLS handshake & X.509 certificate chain inspection |
`,
  },
  {
    slug: 'security-architecture',
    sectionId: 'developer-docs',
    title: 'Security Architecture',
    description:
      'Examine CSP rules, QuickJS WASM script isolation, OS Keyring storage, header redaction, and Zip-Slip defense.',
    markdown: `
API Studio applies defense-in-depth across both the WebView and native Rust layers:

## Authentication & Secret Storage Flow

\`\`\`mermaid
flowchart TB
    Input["User Secret / OAuth Token / DB Password"] --> Choice{"Runtime?"}
    Choice -->|Desktop Tauri 2| Keyring["OS Keyring (keyring crate)<br/>Returns opaque credential_ref"]
    Choice -->|Browser Mode| Mask["Masked Environment State<br/>(IndexedDB local origin)"]
    Keyring --> SQLite["SQLite stores credential_ref only<br/>(never plaintext secret)"]
    SQLite --> Log["Sanitizer Redacts<br/>Authorization / Cookie / X-API-Key"]
\`\`\`

## Additional Protections

- **Tauri CSP (\`tauri.conf.json\`)**: Restricts script origins to \`'self'\` while enabling WASM execution (\`'wasm-unsafe-eval'\`) strictly for Monaco and QuickJS.
- **Sandboxed QuickJS**: \`quickjs-emscripten\` runs user scripts in an isolated WASM VM with no DOM, filesystem, or IPC handle.
- **Git Staged Secret Scanner**: Scans staged files for token patterns before commits.
- **Path Safety & Zip-Slip Guard**: Validates archive entry paths before inspection or extraction.
`,
  },
  {
    slug: 'state-management',
    sectionId: 'developer-docs',
    title: 'State Management',
    description:
      'How 33 Zustand stores coordinate reactive tabs, collections, testing, specs, and desktop synchronization.',
    markdown: `
API Studio uses **Zustand 5** (\`src/stores/*.ts\`) for predictable, minimal-boilerplate state management without React context provider nesting.

## Core Store Domains

- **Workspace & Navigation**: \`appStore\`, \`uiStore\`, \`workspaceStore\`, \`desktopStore\`
- **API Execution**: \`requestStore\`, \`executionStore\`, \`historyStore\`, \`authStore\`
- **Organization & Variables**: \`collectionStore\`, \`environmentStore\`, \`variableStore\`
- **Testing & Automation**: \`scriptingStore\`, \`testingStore\`, \`runnerStore\`, \`testSuiteStore\`, \`reportStore\`, \`workflowStore\`
- **Protocols & DevOps**: \`graphqlStore\`, \`websocketStore\`, \`sseStore\`, \`specStore\`, \`mockStore\`, \`contractStore\`, \`gitStore\`, \`performanceStore\`, \`securityAuditStore\`, \`monitoringStore\`, \`dbToolsStore\`, \`observabilityStore\`, \`analyticsStore\`, \`comparisonStore\`, \`developerToolsStore\`, \`diagnosticsStore\`

On mount, \`AppLayout.tsx\` calls \`storageService.init()\` and hydrates every store concurrently.
`,
  },
  {
    slug: 'tauri-commands-events',
    sectionId: 'developer-docs',
    title: 'Tauri Commands and Events',
    description:
      'Complete reference of registered Tauri 2 IPC commands exposed by src-tauri/src/lib.rs.',
    markdown: `
All native desktop commands are registered in \`tauri::generate_handler!\` inside \`src-tauri/src/lib.rs\`:

| Domain | Registered Commands |
| :--- | :--- |
| **HTTP & Proxy** | \`execute_http_request\`, \`cancel_http_request\`, \`set_global_proxy_config\`, \`get_global_proxy_config\` |
| **WebSocket / SSE / GraphQL** | \`ws_connect\`, \`ws_send\`, \`ws_disconnect\`, \`sse_connect\`, \`sse_disconnect\`, \`execute_graphql_request\`, \`cancel_graphql_request\`, \`graphql_subscribe\`, \`graphql_unsubscribe\` |
| **SQLite Storage** | \`db_status\`, \`db_list_entities\`, \`db_save_entity\`, \`db_delete_entity\`, \`db_clear_entity\`, \`db_import_indexeddb\`, \`db_backup\`, \`db_restore\` |
| **Files & Archives** | \`read_native_file\`, \`save_native_file\`, \`validate_project_zip\` |
| **Security & Certs** | \`keyring_status\`, \`generate_credential_ref\`, \`store_secret\`, \`get_secret\`, \`delete_secret\`, \`inspect_certificate\` |
| **Mock Servers** | \`mock_start_server\`, \`mock_stop_server\`, \`mock_update_routes\`, \`mock_server_status\` |
| **Git (\`git2\`)** | \`git_init_repo\`, \`git_status\`, \`git_stage_paths\`, \`git_unstage_paths\`, \`git_scan_staged_secrets\`, \`git_commit_changes\`, \`git_list_commits\`, \`git_list_branches\`, \`git_create_branch\`, \`git_switch_branch\`, \`git_diff_file\`, \`git_discard_changes\` |
| **Phase 9 DevOps & DB** | \`perf_run_test\`, \`perf_cancel_test\`, \`security_audit_endpoint\`, \`monitor_run_check\`, \`monitor_start_background\`, \`monitor_stop_background\`, \`monitor_dispatch_webhook\`, \`db_tools_test_connection\`, \`db_tools_inspect_schema\`, \`db_tools_execute_query\`, \`db_tools_cancel_query\`, \`cli_execute_preview\` |
| **Diagnostics** | \`get_diagnostic_logs\`, \`clear_diagnostic_logs\`, \`export_diagnostic_logs\` |
`,
  },
  {
    slug: 'build-and-packaging',
    sectionId: 'developer-docs',
    title: 'Build and Packaging',
    description:
      'Build configuration in tauri.conf.json, Vite bundling, and Debian packaging scripts.',
    markdown: `
## Configuration Summary (\`src-tauri/tauri.conf.json\`)

- **Product Name**: \`API Studio\`
- **Identifier**: \`com.apistudio.app\`
- **Version**: \`2.0.0\`
- **Frontend Build**: \`npm run build\` outputting to \`../dist\`
- **Bundle Target**: \`["deb"]\` with Debian section \`devel\` and priority \`optional\`

## Local Build Commands

\`\`\`bash
# Build production frontend only
npm run build

# Build native Linux Debian package (.deb)
npm run tauri:build:linux -- --bundles deb

# Build standalone CLI binary
cd src-tauri && cargo build --release --bin api-studio
\`\`\`
`,
  },
];
