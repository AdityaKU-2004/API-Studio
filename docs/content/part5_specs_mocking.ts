import { DocPageInput } from '../src/types/docs';

export const PART5_PAGES: DocPageInput[] = [
  // =========================================================================
  // I. API SPECIFICATIONS AND DOCUMENTATION
  // =========================================================================
  {
    slug: 'openapi-overview',
    sectionId: 'specs-documentation',
    title: 'OpenAPI Overview',
    description:
      'Design, parse, validate, document, mock, and contract-test OpenAPI 3.0 and Swagger 2.0 specifications.',
    markdown: `
![API Lifecycle and DevOps Flow](images/lifecycle-devops-flow.svg)

API Studio treats **OpenAPI** as a first-class lifecycle artifact stored alongside your collections and environments.

## What the OpenAPI Engine Powers

- **Spec Editor**: Live YAML and JSON editing in Monaco Editor with instant structural validation (\`js-yaml\`).
- **API Explorer**: Interactive endpoint browser displaying paths, parameters, request schemas, and response models, with one-click **Try in Request Builder**.
- **API Docs Generator**: Exports standalone **HTML**, **Markdown**, **PDF** (\`jspdf\`), and **cURL** documentation directly from any specification.
- **API Versions & Diff Engine**: Snapshots versions and flags breaking changes between releases.
- **Contract Testing & Mocking**: Validates live endpoints against spec schemas or boots a local Axum mock server directly from OpenAPI paths.
`,
  },
  {
    slug: 'importing-openapi-specs',
    sectionId: 'specs-documentation',
    title: 'Importing OpenAPI Specifications',
    description:
      'Import OpenAPI 3.0 YAML or JSON files into API Studio and generate collections or interactive explorer views.',
    markdown: `
Import existing specifications from local YAML or JSON files or paste raw spec content in **API Design > Spec Editor**.

## Import Workflow

1. Navigate to **API Explorer** or **Spec Editor** in the sidebar.
2. Click **Import Specification** and upload a \`.yaml\`, \`.yml\`, or \`.json\` file.
3. API Studio parses endpoints, HTTP methods, servers, security schemes, and component schemas into the \`apiSpecifications\` store (\`api_specifications\` in SQLite).
4. Generate an executable collection or send any path directly into a Request Builder tab.
`,
  },
  {
    slug: 'swagger-2-support',
    sectionId: 'specs-documentation',
    title: 'Swagger 2.0 Support',
    description:
      'Parse legacy Swagger 2.0 specifications seamlessly alongside modern OpenAPI 3.0 definitions.',
    markdown: `
API Studio’s parser automatically detects \`swagger: "2.0"\` documents alongside \`openapi: "3.0.x"\` documents.

## Swagger 2.0 Mapping

- **\`host\` + \`basePath\` + \`schemes\`**: Normalized into selectable server base URLs.
- **\`parameters\` (\`in: body\`, \`query\`, \`path\`, \`header\`)**: Mapped into structured request parameter definitions and body examples.
- **\`definitions\`**: Resolved cleanly for schema previews, contract testing, and example payload generation.
`,
  },
  {
    slug: 'editing-api-specifications',
    sectionId: 'specs-documentation',
    title: 'Editing API Specifications',
    description:
      'Author OpenAPI YAML and JSON specs with live validation diagnostics and instant explorer synchronization.',
    markdown: `
The **Spec Editor** (\`src/features/openapi/SpecEditorView.tsx\`) pairs Monaco Editor with live structural parsing.

## Example OpenAPI 3.0 Snippet

\`\`\`yaml
openapi: 3.0.3
info:
  title: Orders Service
  version: 2.0.0
servers:
  - url: https://api.example.com/v2
paths:
  /orders/{orderId}:
    get:
      summary: Fetch Order by ID
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Order found
\`\`\`

Validation diagnostics highlight malformed YAML, missing \`info\`/\`paths\` blocks, or broken \`$ref\` pointers as you type.
`,
  },
  {
    slug: 'generating-api-documentation',
    sectionId: 'specs-documentation',
    title: 'Generating API Documentation',
    description:
      'Export clean HTML, Markdown, PDF, and cURL API reference docs directly from OpenAPI specifications.',
    markdown: `
Open **API Design > API Docs** (\`src/features/documentation/ApiDocsView.tsx\`) to render and export shareable documentation for any loaded OpenAPI specification or collection.

## Supported Export Formats

| Format | Engine | Typical Use Case |
| :--- | :--- | :--- |
| **HTML** | Self-contained styled single HTML file | Internal developer portals & static hosting |
| **Markdown** | Structured \`.md\` reference | Git repository docs & wikis |
| **PDF** | Client-side \`jspdf\` export | Offline customer/partner handoff packages |
| **cURL Examples** | Generated per endpoint | Onboarding & terminal verification |
`,
  },
  {
    slug: 'contract-testing',
    sectionId: 'specs-documentation',
    title: 'Contract Testing',
    description:
      'Verify live server responses match OpenAPI status codes, headers, and JSON Schema contracts.',
    markdown: `
**Contract Testing** (\`src/features/contract/ContractTestingView.tsx\`) checks whether a running service obeys its OpenAPI specification.

## How Contract Verification Works

1. Select a target **OpenAPI Specification** and base URL (or environment).
2. Configure authentication headers and select endpoints to probe.
3. API Studio executes requests and validates:
   - Whether returned HTTP status codes are declared in \`responses\`
   - Whether \`Content-Type\` headers match declared media types
   - Whether response payloads conform to the OpenAPI JSON Schema via **Ajv**
4. Results persist in \`contract_test_reports\` for historical audit trails.
`,
  },
  {
    slug: 'api-version-management',
    sectionId: 'specs-documentation',
    title: 'API Version Management',
    description:
      'Create specification version snapshots, archive releases, and detect breaking vs. non-breaking diffs.',
    markdown: `
Open **API Design > API Versions & Diff** (\`src/features/openapi/ApiVersionsView.tsx\`) to track evolution over time.

## Version Snapshot & Diff Capabilities

- **Version Snapshots**: Save labeled snapshots (e.g., \`1.0.0\`, \`1.1.0\`, \`2.0.0\`) in \`api_versions\` with active and archived flags.
- **Structural Diff Engine**: Compare any two versions to surface:
  - **Breaking Changes**: Removed endpoints, newly required parameters, removed response fields, or narrowed types.
  - **Additive Changes**: Newly added endpoints, optional query parameters, or expanded schemas.
`,
  },

  // =========================================================================
  // J. MOCK SERVERS AND GIT
  // =========================================================================
  {
    slug: 'creating-mock-servers',
    sectionId: 'mocking-git',
    title: 'Creating Mock Servers',
    description:
      'Run local HTTP mock servers powered by Rust Axum on Desktop or simulated mock routes in Browser mode.',
    markdown: `
API Studio includes a local HTTP **Mock Server** workbench (\`src/features/mocking/MockServerView.tsx\`).

## Desktop Native Axum Server vs. Browser Mode

- **Desktop (Tauri 2)**: Launches an actual local HTTP server using **Rust + Axum** (\`src-tauri/src/mocking/mock_server.rs\`) via \`mock_start_server\`, \`mock_update_routes\`, \`mock_stop_server\`, and \`mock_server_status\`. External tools like \`curl\`, browsers, or mobile simulators can call \`http://127.0.0.1:<port>/...\`.
- **Safe Bind Default**: Binds to \`127.0.0.1\` loopback by default. Enabling \`allowLanExposure\` (binds \`0.0.0.0\`) requires explicit user selection.
- **Browser Mode**: Simulates matching mock routes directly inside the app preview when native TCP listeners are unavailable in a browser sandbox.
`,
  },
  {
    slug: 'mock-endpoints',
    sectionId: 'mocking-git',
    title: 'Mock Endpoints',
    description:
      'Define route paths, HTTP methods, status codes, custom headers, and simulated latency per endpoint.',
    markdown: `
Each Mock Server contains configurable **Mock Endpoints** (\`mock_endpoints\`):

- **Method & Path**: Supports exact paths (\`/api/health\`) and parameterized path segments (\`/api/users/:id\`).
- **Response Status & Headers**: Return \`200\`, \`201\`, \`404\`, \`429\`, or \`500\` with custom \`Content-Type\` or CORS headers.
- **Simulated Delay (ms)**: Inject realistic server latency to test client timeouts and loading states.
- **Toggle Enabled**: Disable individual routes temporarily without deleting them.
`,
  },
  {
    slug: 'dynamic-mock-responses',
    sectionId: 'mocking-git',
    title: 'Dynamic Responses',
    description:
      'Generate UUIDs, timestamps, random integers, and echo path/query parameters inside mock response templates.',
    markdown: `
Mock response bodies evaluate dynamic template expressions at request time:

\`\`\`json
{
  "requestId": "{{$uuid}}",
  "requestedUserId": "{{path.id}}",
  "includeMetadata": "{{query.meta}}",
  "generatedAt": "{{$isoTimestamp}}",
  "epoch": {{$timestamp}},
  "sampleScore": {{$randomInt}}
}
\`\`\`

| Placeholder | Resolved Value |
| :--- | :--- |
| \`{{path.param}}\` | Value of matched dynamic path parameter (e.g. \`:id\`) |
| \`{{query.param}}\` | Value of query string parameter |
| \`{{$uuid}}\` | Random UUID v4 |
| \`{{$timestamp}}\` | Unix epoch seconds |
| \`{{$isoTimestamp}}\` | UTC ISO-8601 timestamp |
| \`{{$randomInt}}\` | Random integer \`0..9999\` |
`,
  },
  {
    slug: 'openapi-based-mocking',
    sectionId: 'mocking-git',
    title: 'OpenAPI-Based Mocking',
    description:
      'Auto-generate mock endpoints directly from an OpenAPI 3.0 or Swagger 2.0 specification.',
    markdown: `
Instead of defining dozens of mock routes manually, generate a complete mock suite straight from your **OpenAPI Specification**:

1. Open **Mock Servers** and select **Generate from OpenAPI Spec**.
2. Pick a specification already imported in **API Design**.
3. API Studio inspects every path, method, and example/schema response to populate ready-to-run mock endpoints on your chosen local port.
`,
  },
  {
    slug: 'mock-server-logs',
    sectionId: 'mocking-git',
    title: 'Mock Server Logs',
    description:
      'Monitor live incoming requests, matched routes, response statuses, and latency in the Mock Server inspector.',
    markdown: `
Every incoming HTTP call handled by a running mock server emits real-time telemetry and persists a record in \`mock_request_logs\`:

- Timestamp & HTTP method
- Request path and query parameters
- Matched mock endpoint vs. \`404 Unmatched\` status
- Returned HTTP status code and simulated duration
`,
  },
  {
    slug: 'git-integration',
    sectionId: 'mocking-git',
    title: 'Git Integration',
    description:
      'Track API collections, specs, and tests with built-in native libgit2 staging, diffing, committing, and secret scanning.',
    markdown: `
On Desktop, **Git Client** (\`src/features/git/GitWorkspaceView.tsx\`) integrates directly with the Rust \`git2\` crate (\`vendored-libgit2\`), requiring no external Git binary installation for core local operations.

## Built-In Git Capabilities

- **Initialize Repository**: \`git_init_repo\`
- **Working Tree Status**: Inspect modified, untracked, and staged files (\`git_status\`)
- **Stage / Unstage / Discard**: \`git_stage_paths\`, \`git_unstage_paths\`, \`git_discard_changes\`
- **Side-by-Side File Diff**: View unified diffs before committing (\`git_diff_file\`)
- **Pre-Commit Secret Scan**: \`git_scan_staged_secrets\` checks staged files for API keys, bearer tokens, and private keys prior to \`git_commit_changes\`
`,
  },
  {
    slug: 'repository-management',
    sectionId: 'mocking-git',
    title: 'Repository Management',
    description:
      'Create branches, switch branches, inspect commit history, and keep API artifacts cleanly versioned.',
    markdown: `
Manage local branches and commit logs directly from the **Git Client** view:

- **List & Switch Branches**: View local branches (\`git_list_branches\`), create feature branches (\`git_create_branch\`), and check out branches cleanly (\`git_switch_branch\`).
- **Commit History**: Browse commit hashes, authors, timestamps, and messages via \`git_list_commits\`.

> **Note:** Git operations operate on your local repository workspace. Remote \`push\`/\`pull\` authentication and remote hosting remain under your standard system Git / SSH workflow.
`,
  },
  {
    slug: 'importing-exporting-projects',
    sectionId: 'mocking-git',
    title: 'Importing and Exporting Projects',
    description:
      'Package, validate, and transfer API Studio collections, environments, specs, and project ZIP archives safely.',
    markdown: `
API Studio supports portable project exports across multiple formats:

- **Postman Collection v2.1 JSON**: Exchange collections cleanly with Postman-compatible toolchains.
- **Full JSON Workspace Backup**: Export and restore collections, environments, schemas, and scripts across Browser and Desktop instances.
- **Safe ZIP Archive Validation**: On Desktop, \`validate_project_zip\` (\`src-tauri/src/utils/archive.rs\`) enforces **Zip-Slip** path-traversal checks before reading or unpacking imported project archives.
`,
  },
];
