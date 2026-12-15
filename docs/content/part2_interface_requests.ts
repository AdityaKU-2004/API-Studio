import { DocPageInput } from '../src/types/docs';

export const PART2_PAGES: DocPageInput[] = [
  // =========================================================================
  // C. INTERFACE GUIDE
  // =========================================================================
  {
    slug: 'dashboard-overview',
    sectionId: 'interface-guide',
    title: 'Dashboard Overview',
    description:
      'Tour the main API Studio desktop layout: TopBar, Sidebar, Workspace Tabs, Request/Response split pane, and Execution Console.',
    markdown: `
API Studio uses a multi-zone workbench inspired by modern IDEs so you can switch between active requests, specifications, load tests, and database tools without losing state.

## Primary Workspace Zones

1. **Top Bar (\`TopBar.tsx\`)**: Displays the **Workspace** and **Project** switchers, quick access to the **Command Palette** (\`Ctrl/Cmd+K\`), **Active Environment** dropdown, **Execution Console** toggle, **Theme** toggle (Dark/Light), **Documentation**, and **Settings**.
2. **Activity & Tree Sidebar (\`Sidebar.tsx\`)**: Organized into eight capability groups (**API Development**, **API Design**, **Testing**, **Mocking**, **Monitoring**, **Developer Tools**, **DevOps**, **Workspaces**) plus a resizable panel displaying Collections, History, or Environments.
3. **Workspace Tabs (\`WorkspaceTabs.tsx\`)**: Multi-tab bar keeping independent HTTP, GraphQL, WebSocket, and SSE tabs open simultaneously.
4. **Main Split Workbench (\`WorkspaceSplit.tsx\`)**: Houses either the Request Builder + Response Viewer split view or full-screen feature workspaces (Spec Editor, Mock Servers, Performance Testing, Database Tools, Git Client, etc.).
5. **Execution Console (\`ExecutionConsole.tsx\`)**: Collapsible bottom drawer displaying console logs from QuickJS scripts, HTTP lifecycle events, and assertion summaries.
`,
  },
  {
    slug: 'request-builder',
    sectionId: 'interface-guide',
    title: 'Request Builder',
    description:
      'Explore the URL bar, method selector, protocol switcher, and configuration tabs in the Request Builder.',
    markdown: `
The **Request Builder** sits in the upper or left pane of the split workspace and provides full control over outgoing API calls.

## Top Request Bar

- **Protocol Switcher**: Create or switch tabs across \`HTTP\`, \`GraphQL\`, \`WebSocket\`, and \`SSE\`.
- **HTTP Method Selector**: \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`, \`HEAD\`, \`OPTIONS\`.
- **URL Input**: Supports inline \`{{variable}}\` autocompletion and bidirectional synchronization with the **Params** tab.
- **Send / Cancel Button**: Dispatches the request or aborts an in-flight call immediately (\`Ctrl/Cmd+Enter\`).
- **Save & Code Snippet**: Persist changes to a collection (\`Ctrl/Cmd+S\`) or generate ready-to-run **cURL** snippets.

## Request Configuration Tabs

| Tab | Purpose |
| :--- | :--- |
| **Params** | Key-value query parameters with enable/disable checkboxes and descriptions. |
| **Headers** | Custom HTTP headers with inline variable support. |
| **Auth** | Inherit from collection/folder or configure Bearer, Basic, API Key, OAuth 2.0, JWT, or mTLS. |
| **Body** | None, \`form-data\`, \`x-www-form-urlencoded\`, raw (\`JSON\`, \`XML\`, \`Text\`, \`JavaScript\`, \`HTML\`), or \`binary\`. |
| **Scripts** | **Pre-request** and **Post-response** Monaco script editors running on QuickJS WASM. |
| **Tests & Schema** | Visual assertion rules and Draft-07 JSON Schema validator binding. |
| **Settings** | Per-request timeout, redirect following, SSL certificate verification, and proxy override. |
`,
  },
  {
    slug: 'response-viewer',
    sectionId: 'interface-guide',
    title: 'Response Viewer',
    description:
      'Inspect formatted JSON/HTML/raw bodies, headers, cookies, timing breakdowns, test results, and JSONPath queries.',
    markdown: `
When a response arrives, the **Response Viewer** updates with status metrics and multi-tab inspection tools.

## Status Strip

- **HTTP Status Code & Status Text** (e.g., \`200 OK\`, \`401 Unauthorized\`)
- **Duration** in milliseconds, plus granular timing breakdown when executed via the native Rust HTTP engine (DNS, TCP, TLS, TTFB, Total)
- **Payload Size** in bytes / KB
- **Save as Example / Compare**: Save response snapshots or send the response directly to **Response Diff**

## Response Inspection Tabs

- **Body**: **Pretty** (syntax-highlighted Monaco viewer with formatting), **Raw**, **Preview** (HTML rendering), **Hex/Binary** inspection, and **JSONPath Explorer** for interactive filtering.
- **Headers**: Searchable table of response header key-value pairs.
- **Cookies**: Parsed \`Set-Cookie\` attributes (Name, Value, Domain, Path, Expires, HttpOnly, Secure).
- **Test Results**: Pass/fail summary for every \`pm.test()\` script assertion, visual assertion rule, and JSON Schema validation error.
- **Console / Network**: Script \`console.log()\` output and request wire diagnostics.
`,
  },
  {
    slug: 'sidebar-navigation',
    sectionId: 'interface-guide',
    title: 'Sidebar Navigation',
    description:
      'Navigate all 8 sidebar categories covering API development, OpenAPI design, testing, mocking, monitoring, and DevOps.',
    markdown: `
The collapsible, resizable left sidebar organizes API Studio’s workspaces into eight logical groups:

| Group | Views Included |
| :--- | :--- |
| **API Development** | Collections, History, Environments |
| **API Design** | API Explorer, Spec Editor, API Docs, API Versions & Diff, Dependency Graph |
| **Testing** | Collection Runner, Performance Testing, Security Audit, Contract Testing, Test Suites, Test Reports, JSON Schemas |
| **Mocking** | Mock Servers |
| **Monitoring** | API Monitoring, Observability & Traces, Analytics & Reports |
| **Developer Tools** | Database Tools, Git Client, Response Diff, Script Templates, Developer Tools |
| **DevOps** | Automation Workflows, CI/CD Integration, API CLI |
| **Workspaces** | Team Workspaces & Collaboration |

Drag the sidebar divider handle to resize the tree panel, or toggle collapse to maximize editor space for Monaco specs and workflow canvases.
`,
  },
  {
    slug: 'collections-interface',
    sectionId: 'interface-guide',
    title: 'Collections Interface',
    description:
      'Manage hierarchical folders, requests, collection variables, inherited authentication, and Postman v2.1 import/export.',
    markdown: `
The **Collections** panel in the sidebar displays your workspace request hierarchy.

## Supported Actions

- **Create Collection / Folder / Request**: Add nested folders and requests (\`HTTP\`, \`GraphQL\`, \`WebSocket\`, \`SSE\`).
- **Search & Filter**: Filter collections and endpoints by name, method, or URL substring.
- **Collection Settings Modal**: Configure collection-level **Variables**, **Authorization** (inherited by child requests set to \`Inherit auth from parent\`), and description metadata.
- **Run Collection**: Launch the **Collection Runner** directly from a collection's context menu.
- **Import / Export**: Import or export **Postman Collection v2.1** JSON files cleanly.
`,
  },
  {
    slug: 'environment-manager',
    sectionId: 'interface-guide',
    title: 'Environment Manager',
    description:
      'Switch active environments, manage secret variables, and edit Global Variables across your workspace.',
    markdown: `
The **Environment Manager** lets you maintain separate configurations for \`Development\`, \`Staging\`, \`Production\`, or custom profiles.

## Features

- **Active Environment Switcher**: Located both in the **TopBar** and the **Environments** sidebar tab for one-click switching.
- **Secret Masking & Keyring References**: Variables marked as \`isSecret\` mask values in the UI and can bind to **OS Keyring** credential references on desktop.
- **Global Variables Modal**: Define workspace-wide fallback variables shared across all environments and collections.
- **Variable Resolution Preview**: Hover or inspect resolved values alongside precedence rules (\`Request > Environment > Folder > Collection > Global\`).
`,
  },
  {
    slug: 'history-panel',
    sectionId: 'interface-guide',
    title: 'History Panel',
    description:
      'Search, inspect, replay, or save previously executed HTTP, GraphQL, WebSocket, and SSE calls.',
    markdown: `
Every request executed in API Studio is automatically recorded in the **History** panel with its method, URL, status code, duration, timestamp, and response snapshot.

## History Capabilities

- **Instant Search & Filtering**: Filter entries by HTTP method, URL text, or request type.
- **One-Click Replay**: Click any historical entry to reopen the exact request URL, headers, params, auth configuration, and body inside a tab.
- **Promote to Collection**: Save an ad-hoc historical call into a structured collection folder.
- **Persistence**: Stored in IndexedDB (\`requestHistory\`) in browser mode and SQLite (\`request_history\`) on desktop.
`,
  },
  {
    slug: 'settings-preferences',
    sectionId: 'interface-guide',
    title: 'Settings and Preferences',
    description:
      'Configure theme, editor preferences, request timeouts, proxy settings, SQLite migration, and diagnostic logs.',
    markdown: `
Open **Settings** from the TopBar gear icon or press the settings shortcut (\`Ctrl/Cmd+,\`) to customize API Studio.

## Settings Sections

- **Appearance**: Switch between Dark and Light themes and adjust split-pane layout orientation.
- **Networking & Proxy**: Configure default request timeout, SSL certificate verification defaults, redirect behavior, and global HTTP/HTTPS/SOCKS proxy settings (native desktop engine).
- **Storage, Migration & Backups**: Inspect IndexedDB / SQLite status, run **Migrate IndexedDB to SQLite** on desktop, or export/restore full workspace backups.
- **Diagnostics**: Inspect, clear, or export the in-memory diagnostic ring-buffer logs (\`get_diagnostic_logs\`, \`export_diagnostic_logs\`).
`,
  },

  // =========================================================================
  // D. MAKING API REQUESTS
  // =========================================================================
  {
    slug: 'first-api-request',
    sectionId: 'making-requests',
    title: 'Creating Your First API Request',
    description:
      'Walk through sending your first HTTP GET and POST requests, inspecting headers and JSON output, and saving to a collection.',
    markdown: `
Follow these steps to execute and save your first API request in under two minutes.

## Step 1: Open a New Request Tab

1. Click the **+** icon in the **Workspace Tabs** bar to open a fresh HTTP tab.
2. Leave the method set to **\`GET\`**.
3. Enter a test URL, such as:

\`\`\`text
https://jsonplaceholder.typicode.com/posts/1
\`\`\`

## Step 2: Add a Query Parameter or Header

1. Switch to the **Headers** tab and add \`Accept: application/json\`.
2. Notice how any parameters added in the **Params** tab immediately update the URL query string in real time.

## Step 3: Send and Inspect the Response

1. Click **Send** (or press \`Ctrl/Cmd+Enter\`).
2. Inspect the status badge (\`200 OK\`), latency in milliseconds, and formatted JSON in the **Body** tab.

## Step 4: Save to a Collection

Press \`Ctrl/Cmd+S\`, choose an existing collection (or create a new one), and give the request a descriptive name such as \`Get Sample Post\`.
`,
  },
  {
    slug: 'http-methods',
    sectionId: 'making-requests',
    title: 'HTTP Methods',
    description:
      'Supported HTTP methods in API Studio and when to use each method in REST API workflows.',
    markdown: `
API Studio supports all standard HTTP methods in both browser fetch mode and the native Rust \`reqwest\` client:

| Method | Typical Purpose | Request Body |
| :--- | :--- | :--- |
| \`GET\` | Retrieve a resource or collection | Usually omitted |
| \`POST\` | Create a resource or trigger an RPC/action | JSON, form-data, binary, or raw |
| \`PUT\` | Replace an existing resource completely | JSON or raw payload |
| \`PATCH\` | Partially update an existing resource | JSON merge/patch payload |
| \`DELETE\` | Remove a resource | Optional |
| \`HEAD\` | Fetch status and headers without a response body | Omitted |
| \`OPTIONS\` | Inspect allowed methods and CORS preflight headers | Omitted |
`,
  },
  {
    slug: 'url-query-params',
    sectionId: 'making-requests',
    title: 'URL and Query Parameters',
    description:
      'Build URLs with path parameters, toggleable query parameters, and {{variable}} templates.',
    markdown: `
The URL bar and **Params** grid remain synchronized as you edit either one.

## Query Parameters

- Add rows with \`key\`, \`value\`, and optional \`description\`.
- Uncheck any row to temporarily exclude a parameter without deleting it.
- Both keys and values resolve \`{{variable}}\` placeholders before transmission.

## Path Variables

Use \`{{baseUrl}}/users/{{userId}}\` or OpenAPI-style placeholders when importing specs. Set \`userId\` in your active environment or update it dynamically from a pre-request script:

\`\`\`javascript
pm.environment.set('userId', '42');
\`\`\`
`,
  },
  {
    slug: 'request-headers',
    sectionId: 'making-requests',
    title: 'Headers',
    description:
      'Configure standard, custom, and auto-generated HTTP request headers with variable interpolation.',
    markdown: `
Use the **Headers** tab to attach HTTP headers such as \`Accept\`, \`Content-Type\`, \`X-Request-ID\`, or custom API versioning headers.

## Auto-Managed & Secret Headers

- When you select a raw body format like **JSON**, API Studio applies \`Content-Type: application/json\` unless overridden.
- Authentication headers (such as \`Authorization: Bearer ...\` or API Key headers) are injected dynamically during request preparation.
- On desktop, the Rust security sanitizer (\`src-tauri/src/security/sanitizer.rs\`) redacts sensitive \`Authorization\`, \`Cookie\`, \`Set-Cookie\`, and \`X-API-Key\` headers from diagnostic logs.
`,
  },
  {
    slug: 'request-body',
    sectionId: 'making-requests',
    title: 'Request Body',
    description:
      'Choose between none, form-data, urlencoded, raw text/JSON/XML, and binary file uploads.',
    markdown: `
The **Body** editor supports five primary modes defined in \`src/types/body.ts\`:

| Mode | Use Case | Notes |
| :--- | :--- | :--- |
| \`none\` | \`GET\`, \`HEAD\`, \`DELETE\` requests with no payload | Sends no body bytes |
| \`form-data\` | \`multipart/form-data\` payloads and file uploads | Supports text fields and file fields |
| \`urlencoded\` | \`application/x-www-form-urlencoded\` form submissions | Key-value pairs URL-encoded automatically |
| \`raw\` | Structured text payloads via Monaco Editor | Formats: \`json\`, \`text\`, \`xml\`, \`html\`, \`javascript\` |
| \`binary\` | Raw binary file transmission | Reads local file bytes via File/Tauri FS |
`,
  },
  {
    slug: 'json-requests',
    sectionId: 'making-requests',
    title: 'JSON Requests',
    description:
      'Author, format, validate, and parameterize JSON request bodies with Monaco Editor.',
    markdown: `
Select **Body > raw > JSON** to author structured JSON payloads using the integrated **Monaco Editor**.

## Example Parameterized Payload

\`\`\`json
{
  "name": "{{serviceName}}",
  "environment": "{{envName}}",
  "enabled": true,
  "tags": ["v2", "automated"]
}
\`\`\`

> **Tip:** Variables inside strings resolve cleanly before serialization. If injecting dynamic values in a pre-request script, build an object and save it with \`JSON.stringify(payload)\` via \`pm.environment.set('payloadJson', JSON.stringify(payload))\`.
`,
  },
  {
    slug: 'form-data',
    sectionId: 'making-requests',
    title: 'Form Data',
    description:
      'Send multipart/form-data file uploads and application/x-www-form-urlencoded payloads.',
    markdown: `
## Multipart Form Data (\`form-data\`)

Use \`form-data\` when uploading files alongside metadata fields:

1. Select **Body > form-data**.
2. Add keys and choose type **Text** or **File**.
3. Toggle rows on or off using checkboxes without losing saved fields.
4. Let API Studio / \`reqwest\` generate the multipart \`boundary\` header automatically—do not hardcode a manual \`Content-Type: multipart/form-data\` without a boundary.

## URL-Encoded Forms (\`x-www-form-urlencoded\`)

Use \`urlencoded\` for OAuth token endpoints or traditional HTML form POST endpoints. Keys and values support \`{{variable}}\` interpolation before percent-encoding.
`,
  },
  {
    slug: 'request-authentication',
    sectionId: 'making-requests',
    title: 'Authentication',
    description:
      'Configure per-request authentication or inherit auth settings from a parent collection.',
    markdown: `
Every request includes an **Auth** tab allowing you to select:

- **Inherit auth from parent**: Uses the parent collection’s configured authentication method automatically.
- **No Auth**: Sends the request with no added authorization header or query parameter.
- **Bearer Token**, **Basic Auth**, **API Key**, **OAuth 2.0**, **JWT Bearer**, or **Mutual TLS (mTLS)**.

For full configuration walkthroughs and token management best practices, see the [Authentication](#/authentication/auth-overview) section.
`,
  },
  {
    slug: 'request-settings',
    sectionId: 'making-requests',
    title: 'Request Settings',
    description:
      'Tune timeouts, redirect handling, TLS verification, and desktop proxy behavior per request.',
    markdown: `
Per-request options in the **Settings** tab override global workspace defaults:

| Setting | Default | Description |
| :--- | :--- | :--- |
| **Timeout (ms)** | \`30000\` | Aborts the request if no response completes before the timeout expires. |
| **Follow Redirects** | \`true\` | Automatically follows \`3xx\` HTTP redirects up to the configured hop limit. |
| **Verify SSL Certificates** | \`true\` | Enforces strict TLS certificate validation in the native Rust client. Disable only for trusted local self-signed dev servers. |
| **Proxy Mode** | Workspace / System | Uses global proxy configuration (\`http\`, \`https\`, \`socks5\`) on desktop. |

> **Warning:** Disabling SSL verification is only honored in the **Native Desktop (Tauri 2)** engine; browsers enforce certificate validation strictly at the browser networking layer.
`,
  },
  {
    slug: 'sending-requests',
    sectionId: 'making-requests',
    title: 'Sending Requests',
    description:
      'Trace how API Studio resolves variables, runs pre-request scripts, selects transport, and records history.',
    markdown: `
![Live Request Execution Pipeline](images/live-request-pipeline.svg)

When you click **Send** (or press \`Ctrl/Cmd+Enter\`), API Studio runs a deterministic pipeline:

1. **Snapshot & Variable Resolution**: Merges active variables (\`Request > Environment > Folder > Collection > Global\`).
2. **Pre-request Script**: Runs your QuickJS script if defined, allowing \`pm.environment.set()\` or dynamic header updates before dispatch.
3. **Auth Materialization**: Applies Bearer, Basic, API Key, JWT, OAuth token, or desktop mTLS client certificates.
4. **Transport Execution**: Routes through native Rust \`execute_http_request\` on desktop or browser \`fetch\` in web mode.
5. **Post-response Scripts & Assertions**: Executes \`pm.test()\` assertions, visual rules, and JSON Schema checks, then writes the entry to Request History.
`,
  },
  {
    slug: 'cancelling-requests',
    sectionId: 'making-requests',
    title: 'Cancelling Requests',
    description:
      'Abort long-running HTTP, GraphQL, WebSocket, or SSE requests cleanly across both browser and Tauri backends.',
    markdown: `
If an endpoint stalls or takes longer than expected, click **Cancel** (replacing the **Send** button while in flight):

- **Browser Mode**: Triggers the active \`AbortController.abort()\` signal immediately.
- **Desktop Mode**: Invokes Tauri command \`cancel_http_request\` (or \`cancel_graphql_request\`), flipping the cancellation token inside \`HttpCancelRegistry\` so the Tokio future terminates immediately and frees socket resources.
`,
  },
  {
    slug: 'understanding-responses',
    sectionId: 'making-requests',
    title: 'Understanding Responses',
    description:
      'Interpret HTTP status codes, native Rust timing phases, cookies, and structured error diagnostics.',
    markdown: `
## Status Code Categories

- **\`2xx\` (Success)**: Request succeeded (\`200 OK\`, \`201 Created\`, \`204 No Content\`).
- **\`3xx\` (Redirection)**: Returned directly if **Follow Redirects** is disabled.
- **\`4xx\` (Client Error)**: Check auth credentials, headers, query parameters, or JSON schema formatting (\`400\`, \`401\`, \`403\`, \`404\`, \`422\`).
- **\`5xx\` (Server Error)**: Upstream API failure (\`500\`, \`502\`, \`503\`, \`504\`).

## Native Timing Breakdown

On Desktop, the Rust engine records high-resolution phase durations:
- **DNS / Connect / TLS Handshake**: Network and encryption overhead
- **TTFB (Time to First Byte)**: Server processing latency
- **Download & Total Duration**: Full transfer duration
`,
  },
];
