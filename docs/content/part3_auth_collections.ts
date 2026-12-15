import { DocPageInput } from '../src/types/docs';

export const PART3_PAGES: DocPageInput[] = [
  // =========================================================================
  // E. AUTHENTICATION
  // =========================================================================
  {
    slug: 'auth-overview',
    sectionId: 'authentication',
    title: 'Authentication Overview',
    description:
      'Explore all authentication schemes implemented in API Studio, inheritance rules, and desktop credential handling.',
    markdown: `
API Studio implements comprehensive authentication handling in \`src/types/auth.ts\` and \`src/components/request/auth/AuthorizationEditor.tsx\`.

## Supported Auth Types

| Type | Key in \`AuthConfig\` | Where Applied |
| :--- | :--- | :--- |
| **Inherit from parent** | \`inherit\` | Resolves from parent collection |
| **No Auth** | \`none\` | Sends no auth headers or params |
| **Bearer Token** | \`bearer\` | \`Authorization: Bearer <token>\` |
| **Basic Auth** | \`basic\` | \`Authorization: Basic base64(user:pass)\` |
| **API Key** | \`apikey\` | Custom header or query parameter |
| **OAuth 2.0** | \`oauth2\` | Authorization Code, Auth Code + PKCE, Client Credentials, Refresh Token, Password |
| **JWT Bearer** | \`jwt\` | Client-side HS256/384/512 generator or pre-signed RS256 token |
| **Mutual TLS (mTLS)** | \`mtls\` | Desktop native \`NativeTlsConfig\` (Client cert PEM, key PEM, optional CA PEM) |
`,
  },
  {
    slug: 'basic-auth',
    sectionId: 'authentication',
    title: 'Basic Authentication',
    description:
      'Configure HTTP Basic Authentication with username, password, and environment variable placeholders.',
    markdown: `
**Basic Authentication** encodes \`username:password\` in Base64 and attaches an \`Authorization: Basic ...\` header.

## Configuration

1. Open the **Auth** tab and choose **Basic Auth**.
2. Enter **Username** and **Password** (both support \`{{variable}}\` syntax, such as \`{{apiUser}}\` and \`{{apiSecret}}\`).
3. Toggle the visibility eye icon to inspect or mask password characters.

> **Security Tip:** Store passwords in secret environment variables or OS Keyring references rather than committing plaintext credentials inside exported collection JSON files.
`,
  },
  {
    slug: 'bearer-token',
    sectionId: 'authentication',
    title: 'Bearer Token',
    description:
      'Attach Bearer tokens and generate HS256/HS384/HS512 JWTs directly inside API Studio.',
    markdown: `
## Standard Bearer Token

1. Select **Auth > Bearer Token**.
2. Paste a token or reference an environment variable populated by a login request:

\`\`\`text
{{accessToken}}
\`\`\`

## JWT Bearer (\`HS256\` / \`HS384\` / \`HS512\`)

API Studio also provides a **JWT Bearer** mode (\`type: 'jwt'\`):
- Generates signed HMAC JWTs in-browser using WebCrypto (\`HS256\`, \`HS384\`, or \`HS512\`) from your JSON payload and signing secret.
- Can attach the token either as an \`Authorization: Bearer ...\` header or a query parameter.

> **Important Note on RS256:** Browser-side signing for \`RS256\` private keys is not performed dynamically inside the WebCrypto helper; select **Bearer Token** and paste a pre-signed \`RS256\` token or populate \`{{jwtToken}}\` via a pre-request script or token endpoint.
`,
  },
  {
    slug: 'api-key-auth',
    sectionId: 'authentication',
    title: 'API Key Authentication',
    description:
      'Inject API keys into request headers or URL query parameters using configurable key names.',
    markdown: `
Use **API Key** mode (\`type: 'apikey'\`) for services expecting a custom header or query string parameter.

## Configuration Fields

- **Key**: Header or query parameter name (for example, \`X-API-Key\` or \`api_key\`).
- **Value**: Your API key or \`{{apiKey}}\`.
- **Add to**: Choose **Header** (recommended so keys stay out of server access logs) or **Query Params**.
`,
  },
  {
    slug: 'oauth2-overview',
    sectionId: 'authentication',
    title: 'OAuth 2.0 Overview',
    description:
      'Understand supported OAuth 2.0 grant types, token lifecycle fields, and automatic bearer injection.',
    markdown: `
API Studio implements OAuth 2.0 flows in \`src/services/auth/oauthService.ts\`.

## Supported Grant Types

- **Authorization Code (\`authorization_code\`)**
- **Authorization Code with PKCE (\`authorization_code_pkce\`)** using \`S256\` or \`plain\` code challenge methods
- **Client Credentials (\`client_credentials\`)**
- **Password Grant (\`password\`)** (legacy ROPC endpoints)
- **Refresh Token (\`refresh_token\`)**

Once acquired, the \`accessToken\`, \`refreshToken\`, \`tokenType\`, and \`expiresAt\` metadata are stored in the request or collection auth configuration and automatically injected on send.
`,
  },
  {
    slug: 'oauth2-pkce',
    sectionId: 'authentication',
    title: 'OAuth Authorization Code + PKCE',
    description:
      'Generate cryptographically random code verifiers, S256 challenges, and authorization URLs in API Studio.',
    markdown: `
**Authorization Code + PKCE** protects public desktop and SPA clients from authorization code interception without requiring a hardcoded client secret.

## Flow Execution

\`\`\`mermaid
sequenceDiagram
    participant App as API Studio
    participant Auth as Authorization Server
    participant Token as Token Endpoint
    App->>App: Generate random code_verifier + SHA-256 code_challenge
    App->>Auth: GET /authorize?response_type=code&code_challenge=...&code_challenge_method=S256
    Auth-->>App: Redirect with ?code=...&state=...
    App->>Token: POST /token (code + code_verifier + redirect_uri)
    Token-->>App: access_token + refresh_token + expires_in
\`\`\`

## Setup Fields

- **Authorization URL**: Provider \`/authorize\` endpoint
- **Access Token URL**: Provider \`/token\` endpoint
- **Client ID** & **Redirect URI**
- **Scope**: Space-delimited scopes (e.g., \`openid profile email\`)
- **Code Challenge Method**: \`S256\` (recommended) or \`plain\`
`,
  },
  {
    slug: 'oauth2-client-credentials',
    sectionId: 'authentication',
    title: 'Client Credentials Flow',
    description:
      'Authenticate machine-to-machine backend APIs using OAuth 2.0 Client Credentials.',
    markdown: `
Use **Client Credentials** (\`grantType: 'client_credentials'\`) for server-to-server microservices where no interactive user login is needed.

## Setup Steps

1. Choose **Auth > OAuth 2.0** and set **Grant Type** to **Client Credentials**.
2. Fill in **Access Token URL**, **Client ID**, **Client Secret** (use \`{{clientSecret}}\`), and optional **Scope**.
3. Click **Get New Access Token** to execute the \`application/x-www-form-urlencoded\` \`POST\` token request and store the resulting bearer token.
`,
  },
  {
    slug: 'managing-credentials-securely',
    sectionId: 'authentication',
    title: 'Managing Credentials Securely',
    description:
      'Protect secrets with OS Keyring storage, secret environment variables, Git staged secret scanning, and header redaction.',
    markdown: `
API Studio includes multiple layers of credential hygiene across Desktop and Web modes:

## 1. Secret Environment Variables

Mark sensitive values (\`API_KEY\`, \`CLIENT_SECRET\`, \`DB_PASSWORD\`) with the **Secret** flag in the Environment Manager so values remain masked by default in UI inputs.

## 2. Native OS Keyring (Desktop)

On Desktop, \`src-tauri/src/security/keyring_service.rs\` uses the Rust \`keyring\` crate (Linux Secret Service / macOS Keychain / Windows Credential Manager) via commands:
- \`keyring_status\`
- \`generate_credential_ref\`
- \`store_secret\`, \`get_secret\`, \`delete_secret\`

Secrets stay outside plaintext SQLite columns and are referenced by \`credential_ref\` tokens.

## 3. Mutual TLS (mTLS) & Git Secret Scanning

- **mTLS**: Configure Client Certificate PEM, Private Key PEM, and optional Root CA PEM in **Auth > mTLS** (executed natively via \`NativeTlsConfig\` in Rust).
- **Git Secret Scanner**: Before committing via the Git panel, API Studio scans staged diffs (\`git_scan_staged_secrets\`) for accidental tokens, private keys, and credentials.
`,
  },

  // =========================================================================
  // F. COLLECTIONS AND ENVIRONMENTS
  // =========================================================================
  {
    slug: 'creating-collections',
    sectionId: 'collections-environments',
    title: 'Creating Collections',
    description:
      'Create collections to group API endpoints, shared auth settings, and collection variables.',
    markdown: `
Collections are the primary organizational unit for saving reusable API requests.

## Create a Collection

1. Open the **Collections** tab in the sidebar.
2. Click **+ New Collection**.
3. Provide a **Name** and optional **Description**.
4. Open **Collection Settings** to define shared **Auth** defaults and **Collection Variables** inherited by requests inside the collection.
`,
  },
  {
    slug: 'organizing-requests',
    sectionId: 'collections-environments',
    title: 'Organizing Requests',
    description:
      'Save, rename, duplicate, move, and group HTTP, GraphQL, WebSocket, and SSE requests inside collections.',
    markdown: `
Requests inside a collection preserve:
- Protocol type (\`http\`, \`graphql\`, \`websocket\`, or \`sse\`)
- Method, URL, query parameters, and headers
- Body mode and payload
- Authentication config (or \`inherit\`)
- Pre-request & post-response scripts, assertions, and JSON Schema bindings
- Per-request timeout/TLS settings

Use the tree context menu to duplicate requests, rename endpoints, move requests between folders, or delete obsolete drafts.
`,
  },
  {
    slug: 'folders-nested-collections',
    sectionId: 'collections-environments',
    title: 'Folders and Nested Collections',
    description:
      'Build multi-level folder trees mirroring your API resources and OpenAPI tags.',
    markdown: `
Collections support arbitrary **nested folders** (\`parent_id\` hierarchy in IndexedDB and SQLite \`folders\` table).

## Organizing Pattern

\`\`\`text
Core Payments API (Collection)
├── Authentication/
│   ├── Exchange Token
│   └── Refresh Token
├── Customers/
│   ├── List Customers
│   └── Create Customer
└── Webhooks/
    └── Verify Event Signature
\`\`\`

Folders can also supply folder-level variables during resolution, making it easy to group resource prefixes such as \`{{resourcePath}}\`.
`,
  },
  {
    slug: 'collection-variables',
    sectionId: 'collections-environments',
    title: 'Collection Variables',
    description:
      'Store collection-scoped configuration and mutate variables dynamically inside scripts.',
    markdown: `
**Collection Variables** belong to a single collection and travel with it when exported.

## When to Use Collection Variables

- Default API version paths (\`apiVersion = v2\`)
- Collection-specific feature flags
- Shared resource IDs shared across requests in the same collection

Access or update them in scripts:

\`\`\`javascript
const ver = pm.collectionVariables.get('apiVersion');
pm.collectionVariables.set('lastCreatedId', pm.response.json().id);
\`\`\`
`,
  },
  {
    slug: 'environment-variables',
    sectionId: 'collections-environments',
    title: 'Environment Variables',
    description:
      'Manage Dev, Staging, and Production environments and understand variable precedence rules.',
    markdown: `
**Environment Variables** isolate environment-specific hosts, credentials, and feature switches while keeping your requests unchanged.

## Exact Variable Precedence Order

API Studio resolves \`{{variableName}}\` placeholders in \`src/services/variables/variableResolver.ts\` using strict precedence from highest to lowest:

1. **Request / Iteration Scope** (during Collection Runner iterations or \`pm.variables\`)
2. **Active Environment Variables**
3. **Parent Folder Variables**
4. **Collection Variables**
5. **Global Variables**

> **Tip:** Defining \`baseUrl\` in every environment allows a single \`GET {{baseUrl}}/health\` request to target local, staging, or production servers seamlessly.
`,
  },
  {
    slug: 'global-variables',
    sectionId: 'collections-environments',
    title: 'Global Variables',
    description:
      'Configure workspace-wide Global Variables shared across every collection and environment.',
    markdown: `
**Global Variables** sit at the base of the resolution hierarchy and apply across all collections when not shadowed by an environment or collection variable.

## Managing Globals

1. Open **Global Variables** from the Environments toolbar.
2. Add keys, values, enable flags, and secret markers.
3. Read or modify globals programmatically during test runs:

\`\`\`javascript
pm.globals.set('tracePrefix', 'apidev');
const prefix = pm.globals.get('tracePrefix');
\`\`\`
`,
  },
  {
    slug: 'dynamic-variables',
    sectionId: 'collections-environments',
    title: 'Dynamic Variables',
    description:
      'Understand built-in dynamic placeholder tokens in Mock Servers and dynamic variable generation in QuickJS scripts.',
    markdown: `
API Studio supports dynamic value generation in two places depending on whether you are authoring **Mock Server responses** or **Pre-request scripts**.

## 1. Mock Server Response Templates

The local **Axum Mock Server** (\`src-tauri/src/mocking/mock_server.rs\`) and browser mock engine (\`src/services/mocking/mockEngine.ts\`) evaluate these dynamic placeholders inside response body templates:

| Token | Output |
| :--- | :--- |
| \`{{$uuid}}\` | Random UUID v4 |
| \`{{$timestamp}}\` | Unix epoch timestamp in seconds |
| \`{{$isoTimestamp}}\` | Current UTC ISO-8601 timestamp |
| \`{{$randomInt}}\` | Random integer between \`0\` and \`9999\` |
| \`{{path.paramName}}\` | Extracted dynamic route segment (e.g., \`:id\`) |
| \`{{query.paramName}}\` | Query string value from the incoming request |

## 2. Dynamic Values in Pre-request Scripts

For outgoing HTTP requests, generate dynamic timestamps, correlation IDs, or random data in your **Pre-request** script and assign them with \`pm.variables.set()\`:

\`\`\`javascript
pm.variables.set('requestTimestamp', new Date().toISOString());
pm.variables.set('nonce', Math.floor(Math.random() * 1000000).toString());
\`\`\`

Then reference \`{{requestTimestamp}}\` and \`{{nonce}}\` anywhere in your URL, headers, or JSON body.
`,
  },
  {
    slug: 'importing-collections',
    sectionId: 'collections-environments',
    title: 'Importing Collections',
    description:
      'Import Postman Collection v2.1 JSON files, cURL commands, and OpenAPI specifications into API Studio.',
    markdown: `
API Studio supports importing existing API definitions from multiple formats:

## 1. Postman Collection v2.1 JSON

1. Click **Import** in the Collections toolbar.
2. Select a Postman v2.1 \`.json\` file (or paste JSON).
3. API Studio converts folders, requests, query parameters, headers, auth rules, raw/form bodies, and collection variables into native collection records.

## 2. cURL Import

Paste any \`curl\` command into the cURL import dialog (\`src/services/curl/\`) to populate a request tab automatically with method, URL, headers, basic/bearer auth, and payload.

## 3. OpenAPI 3.0 / Swagger 2.0

Use **API Explorer** or **Spec Editor** to import YAML/JSON specifications and generate executable requests directly from defined paths.
`,
  },
  {
    slug: 'exporting-collections',
    sectionId: 'collections-environments',
    title: 'Exporting Collections',
    description:
      'Export collections as Postman Collection v2.1 JSON or copy executable cURL commands.',
    markdown: `
Share collections with teammates or archive them in version control using standard formats:

- **Postman Collection v2.1 Export**: Right-click any collection and choose **Export Collection** to generate a standards-compliant Postman v2.1 JSON file.
- **cURL Export**: Open the **Code Snippet** modal from any request tab to copy a formatted \`curl\` command reflecting the request's headers, method, and body.
- **Full Project Backup**: Use **Backup & Restore** to export every collection, environment, script template, and schema in one archive.
`,
  },
  {
    slug: 'request-history',
    sectionId: 'collections-environments',
    title: 'Request History',
    description:
      'How execution history is captured, searched, replayed, and persisted across Browser and Desktop runtimes.',
    markdown: `
Every request sent through the Request Builder records a compact execution entry in **Request History**:
- **Browser Storage**: Stored in IndexedDB (\`requestHistory\`) ordered by \`timestamp\`.
- **Desktop Storage**: Persisted in SQLite table \`request_history\` indexed by \`timestamp DESC\`.

Open any entry from the **History** sidebar view to reload its URL, method, headers, and body into the editor or inspect its recorded response status and latency.
`,
  },
  {
    slug: 'backups-and-restore',
    sectionId: 'collections-environments',
    title: 'Backups and Restore',
    description:
      'Create JSON workspace backups, perform online SQLite database backups on Desktop, and migrate Browser IndexedDB data.',
    markdown: `
API Studio provides three data-portability tools:

## 1. Full Workspace JSON Backup & Restore

Available in both **Browser** and **Desktop** modes via **Backup & Restore** (\`BackupRestoreModal.tsx\`):
- **Export**: Serializes collections, folders, requests, environments, global variables, schemas, and templates into a single JSON backup.
- **Restore**: Restores from a backup file non-destructively or replaces workspace data cleanly.

## 2. Online SQLite Backup & Restore (Desktop)

Native desktop builds execute online SQLite hot backups via \`rusqlite::backup::Backup\` (\`db_backup\` and \`db_restore\` Tauri commands) without locking out active transactions or risking partial file copies.

## 3. Browser IndexedDB → Desktop SQLite Migration

Use **SQLite Migration** (\`SqliteMigrationModal.tsx\`) to import an existing browser IndexedDB JSON export directly into the desktop SQLite database (\`db_import_indexeddb\`).
`,
  },
];
