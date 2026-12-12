<p align="center">
  <img src="./docs/assets/hero-banner.svg" alt="API Studio Live Overview Banner" width="100%" />
</p>

# API Studio

**API Studio** is a full-lifecycle API development, multi-protocol testing, security auditing, and DevOps desktop & web workbench built with **Tauri 2**, **Rust**, **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**.

It runs both as a zero-install **Browser Web App** (backed by IndexedDB via Dexie.js and a QuickJS WebAssembly sandbox) and as a **Native Desktop Application** (backed by Rust native HTTP/TLS, SQLite with backup/restore, OS Keyring secrets, local Axum mock servers, Git integration, and a headless CLI runner).

---

## Live Workflow Overview

### 1. Request, Scripting & Assertion Pipeline

Every request flows through variable interpolation, sandboxed QuickJS pre-request hooks, browser or native Rust TLS transport, post-response `pm.*` assertions / Ajv JSON Schema checks, and persistent execution history:

<p align="center">
  <img src="./docs/assets/live-request-pipeline.svg" alt="Live Request and Scripting Execution Pipeline" width="100%" />
</p>

### 2. Hybrid Web & Tauri 2 + Rust Architecture

A unified runtime capability bridge automatically routes operations between browser APIs and native Rust Tauri commands (`src-tauri/`) depending on the active host environment:

<p align="center">
  <img src="./docs/assets/architecture-diagram.svg" alt="API Studio Dual Web and Tauri 2 Rust Architecture" width="100%" />
</p>

### 3. End-to-End API Lifecycle & DevOps Loop

From OpenAPI 3.0 / Swagger 2.0 specification authoring and local Axum mocking to load testing, TLS certificate auditing, monitoring, and CI/CD CLI execution:

<p align="center">
  <img src="./docs/assets/lifecycle-devops-flow.svg" alt="API Lifecycle, Testing and DevOps Continuous Loop" width="100%" />
</p>

---

## Core Capabilities

| Domain | Capabilities |
| :--- | :--- |
| **Multi-Protocol Client** | HTTP/REST (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`), GraphQL (queries, mutations, subscriptions, schema introspection), WebSocket (live frames & message templates), Server-Sent Events (SSE streams & logs). |
| **Request Builder & Viewer** | Params, headers, auth configurations, raw/JSON/XML/form-data/binary bodies, Monaco Editor, cURL import/export, response timing breakdown, cookies, hex/binary inspection, and side-by-side response comparison. |
| **Scripting & Test Automation** | Sandboxed pre-request and post-response scripting via **QuickJS WASM**, Postman-compatible `pm.*` API, built-in script templates, visual assertion builder, **Ajv** JSON Schema validation, Collection Runner (CSV/JSON iteration data), Test Suites, and exportable Test Reports (JSON/HTML/CSV). |
| **Collections & Environments** | Nested folders, workspaces & projects, Global > Environment > Collection `{{variable}}` substitution, secret masking, Postman Collection v2.1 import/export, full JSON backup/restore, and IndexedDB-to-SQLite migration. |
| **OpenAPI, Docs & Mocks** | OpenAPI 3.0 & Swagger 2.0 YAML/JSON parser & validator, interactive API Explorer, API Version snapshots & breaking-change Diff Engine, HTML/Markdown/PDF/cURL documentation generator, Contract Testing, and local **Axum** Mock Servers (Desktop). |
| **DevOps, Security & Tools** | Performance/Load testing (`smoke`, `load`, `stress`, `spike`, `soak`), Security Header & native **rustls / x509-parser** TLS certificate audit, API health monitors & webhook alerts, Observability timeline, SQLite/PostgreSQL/MySQL schema inspector & query runner, Dependency Graph, Automation Workflow Builder, local **git2** workspace + staged secret scanner, Developer Utilities (JSON, JWT, JSON-to-TS, UUID), and CI/CD pipeline generator. |

---

## Project Structure

```text
api-studio/
├── docs/assets/                  # Live animated SVG architecture & flow diagrams
├── src/
│   ├── components/               # Layout, Request Builder, Response Viewer, Runner, Console, Modals
│   ├── features/                 # OpenAPI, Docs, Mocks, Contract Tests, Git, Perf, Security, DB, Workflows, CI/CD
│   ├── database/                 # Dexie.js IndexedDB schema (v6) & non-destructive seed/migrations
│   ├── repositories/             # Typed storage repositories
│   ├── services/                 # HTTP/GraphQL/WS/SSE clients, QuickJS sandbox, OpenAPI, Runtime/Tauri bridge
│   ├── stores/                   # Zustand state stores across all workspace domains
│   └── tests/                    # Vitest unit & integration test suites (27 files)
├── src-tauri/
│   ├── Cargo.toml                # Rust crate dependencies (tauri 2, reqwest, rustls, rusqlite, axum, git2)
│   ├── tauri.conf.json           # Tauri 2 app & Linux .deb bundle configuration
│   └── src/
│       ├── commands/             # Tauri IPC commands exposed to the frontend
│       ├── networking/           # Native HTTP client, WebSocket, SSE, GraphQL, proxy & TLS certificate inspector
│       ├── database/             # SQLite connection pool, migrations, repositories, online backup & restore
│       ├── security/             # OS Keyring credential storage & header/secret redaction
│       ├── mocking/              # Local Axum HTTP mock server engine
│       ├── performance/          # Multi-VU load testing & percentile metrics engine
│       ├── security_audit/       # Security header & native TLS chain auditor
│       ├── monitoring/           # Background HTTP/GraphQL/TCP/WS/SSE health probes & webhook alerts
│       ├── db_tools/             # SQLite, PostgreSQL & MySQL schema inspection & SQL query runner
│       ├── git/                  # Native libgit2 repository status, diff, commit & secret scanner
│       ├── cli/ & bin/           # Headless `api-studio` CLI runner (Terminal, JSON & JUnit XML)
│       └── utils/                # Path safety, Zip-Slip archive validator & diagnostics ring buffer
└── .github/workflows/
    └── build-deb.yml             # Automated Linux x86_64 .deb build, validation & GitHub Release workflow
```

---

## Development Setup

### Prerequisites
- **Node.js 22+** and **npm**
- **Rust (1.77.2+)** and Linux system packages (required only for building/running the native Tauri desktop shell or CLI)

### 1. Run in Browser Mode

```bash
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

### 2. Run Verification Checks

```bash
npm run lint    # TypeScript type-checking (tsc --noEmit)
npm run build   # Production Vite bundle (dist/)
npm test        # Vitest unit & integration suite
```

### 3. Run or Build Native Tauri 2 Desktop App

Install Linux Tauri 2 system libraries on Debian/Ubuntu if building locally:

```bash
sudo apt-get update && sudo apt-get install -y \
  build-essential curl wget file pkg-config libssl-dev \
  libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev \
  libwebkit2gtk-4.1-dev libxdo-dev patchelf
```

Then run the desktop app or build the Debian bundle:

```bash
npm run tauri:dev
npm run tauri:build:linux -- --bundles deb
```

---

## Headless CLI (`api-studio`)

The Rust backend also builds a standalone CLI binary (`src-tauri/src/bin/api_studio.rs`) for CI/CD pipelines with `terminal`, `json`, and `junit-xml` output formatting:

```bash
# Execute a collection stored in an API Studio SQLite database
api-studio --format junit-xml run collection --db ./api-studio.db --collection "Core API" --timeout 30

# Audit HTTP security headers and native TLS certificate chain
api-studio --format json run security-audit --url https://api.example.com

# Run a bounded smoke performance test
api-studio run performance-test --url https://api.example.com/health --vus 5 --duration 10

# Validate an OpenAPI YAML/JSON file structurally
api-studio validate --spec ./openapi.yaml

# Print SQLite project table summary
api-studio --format json report --db ./api-studio.db
```

---

## Linux Installation (.deb)

GitHub Actions automatically compiles the React frontend and Tauri 2 Rust desktop application on `ubuntu-latest` (`x86_64-unknown-linux-gnu`) via [`.github/workflows/build-deb.yml`](.github/workflows/build-deb.yml) and packages a Debian installer (`.deb`).

### 1. Download from GitHub Actions Artifacts (Branch, PR, or Manual Builds)
1. Open the repository's **Actions** tab on GitHub and select the **Build Linux Debian Package (.deb)** workflow.
2. Open a completed workflow run (for a push to `main`, a pull request targeting `main`, or a manual `workflow_dispatch` run).
3. Scroll to the **Artifacts** section and download **`api-studio-linux-deb`** (retained for 30 days).
4. Extract the downloaded ZIP archive to access the `.deb` installer file.

### 2. Download from GitHub Releases (Tagged Releases)
1. Open the repository's **Releases** page on GitHub.
2. Select the desired release (for example, `API Studio v2.0.0`).
3. Under **Assets**, download the attached `.deb` package (for example, `API-Studio_2.0.0_amd64.deb`).

### 3. Install on Ubuntu / Debian
Install the downloaded `.deb` package using `apt` so system dependencies are resolved automatically:

```bash
sudo apt install ./API-Studio_2.0.0_amd64.deb
```

> **Note:** The `.deb` filename and version segment match the version configured in `src-tauri/tauri.conf.json` and `package.json`. Replace the filename above with the exact `.deb` file you downloaded.

### 4. Trigger a New Tagged GitHub Release
To trigger an automated Debian build and publish a new GitHub Release with the `.deb` asset attached, create and push a semantic version tag matching `v*`:

```bash
git tag v2.0.0
git push origin v2.0.0
```
