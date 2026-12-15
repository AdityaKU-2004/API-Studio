import { DocPageInput } from '../src/types/docs';

export const PART4_PAGES: DocPageInput[] = [
  // =========================================================================
  // G. API TESTING AND AUTOMATION
  // =========================================================================
  {
    slug: 'testing-introduction',
    sectionId: 'testing-automation',
    title: 'Introduction to API Testing',
    description:
      'Combine QuickJS pre/post scripts, visual assertions, JSON Schema validation, and Collection Runner automation.',
    markdown: `
API Studio provides four complementary testing layers:

1. **Pre-request Scripts**: Prepare timestamps, signatures, dynamic variables, and chained auth tokens before a call is dispatched.
2. **Post-response Scripts (\`pm.test\`)**: Write JavaScript assertions executed inside an isolated **QuickJS WebAssembly** sandbox.
3. **Visual Assertions**: No-code rules verifying status codes, response times, headers, and JSONPath field values.
4. **JSON Schema Validation**: Structural contract checking via **Ajv** against reusable Draft-07 JSON Schemas.

All four layers work both on single requests and across multi-iteration **Collection Runner** and **Test Suite** runs.
`,
  },
  {
    slug: 'pre-request-scripts',
    sectionId: 'testing-automation',
    title: 'Pre-request Scripts',
    description:
      'Use QuickJS pre-request hooks to mutate request headers, compute variables, and prepare payloads safely.',
    markdown: `
Pre-request scripts execute immediately after variable resolution setup and before the request leaves the client.

## Supported \`pm.*\` APIs in QuickJS Sandbox

Scripts run inside \`quickjs-emscripten\` (\`src/services/scripting/pmApi.ts\`) with no access to \`window\`, \`document\`, or Node APIs:

\`\`\`javascript
// Generate a deterministic correlation ID and timestamp
const reqId = 'req_' + Date.now();
pm.variables.set('correlationId', reqId);
pm.environment.set('lastRunAt', new Date().toISOString());

// Read existing variables across scopes
const envName = pm.environment.get('envName') || 'local';
console.log('Executing against environment:', envName);
\`\`\`

Any mutations to \`pm.environment\`, \`pm.collectionVariables\`, \`pm.globals\`, or \`pm.variables\` take effect immediately for the outgoing request.
`,
  },
  {
    slug: 'post-response-scripts',
    sectionId: 'testing-automation',
    title: 'Post-response Scripts',
    description:
      'Assert response status, headers, latency, and JSON payloads with pm.test() and pm.expect().',
    markdown: `
Post-response scripts run automatically after the response arrives and drive the **Test Results** tab.

## Example Post-Response Script

\`\`\`javascript
pm.test('Status code is 200 OK', function () {
  pm.expect(pm.response.code).to.equal(200);
});

pm.test('Response completes under 500ms', function () {
  pm.expect(pm.response.responseTime).to.be.below(500);
});

pm.test('Returns user profile fields and caches userId', function () {
  const data = pm.response.json();
  pm.expect(data).to.have.property('id');
  pm.expect(data.email).to.include('@');
  pm.environment.set('lastUserId', String(data.id));
});
\`\`\`

## Supported \`pm.expect\` Matchers

Includes \`.to.equal()\`, \`.to.eql()\`, \`.to.be.a()\`, \`.to.include()\`, \`.to.have.property()\`, \`.to.have.lengthOf()\`, \`.to.be.above()\`, \`.to.be.below()\`, \`.to.be.true\`, \`.to.be.false\`, \`.to.exist\`, and \`.not\` negation chains.
`,
  },
  {
    slug: 'assertions',
    sectionId: 'testing-automation',
    title: 'Assertions',
    description:
      'Build declarative status, header, latency, and JSONPath assertions without writing code.',
    markdown: `
Alongside JavaScript tests, the **Tests & Schema** tab includes a visual **Assertion Builder**.

## Assertion Rule Types

| Target | Operators | Example |
| :--- | :--- | :--- |
| **Status Code** | equals, not equals, less than, in range | \`Status == 200\` |
| **Response Time** | less than | \`Duration < 400 ms\` |
| **Header** | exists, equals, contains | \`Content-Type contains application/json\` |
| **JSONPath** | exists, equals, contains, matches regex | \`$.data.status == "active"\` |

Visual assertion results appear unified alongside \`pm.test()\` outcomes in single-request responses and Collection Runner reports.
`,
  },
  {
    slug: 'json-schema-validation',
    sectionId: 'testing-automation',
    title: 'JSON Schema Validation',
    description:
      'Define reusable JSON Schemas in API Studio and validate API responses using Ajv.',
    markdown: `
API Studio uses **Ajv** (\`ajv\`) to validate JSON response bodies against reusable schema definitions managed in the **JSON Schemas** sidebar view.

## Example Schema

\`\`\`json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["id", "email", "role"],
  "properties": {
    "id": { "type": "string", "minLength": 1 },
    "email": { "type": "string" },
    "role": { "type": "string", "enum": ["admin", "editor", "viewer"] }
  },
  "additionalProperties": false
}
\`\`\`

Bind any saved schema to a request in **Tests & Schema**. Every response is validated automatically and precise property-level path errors are reported on mismatch.
`,
  },
  {
    slug: 'collection-runner',
    sectionId: 'testing-automation',
    title: 'Collection Runner',
    description:
      'Execute entire collections sequentially with environment selection, inter-request delays, and live pass/fail metrics.',
    markdown: `
The **Collection Runner** (\`CollectionRunner.tsx\`) automates end-to-end sequences across all requests in a collection or folder.

## Runner Configuration

- **Target Selection**: Select an entire collection or specific folder, and toggle individual requests on/off.
- **Environment**: Choose the active environment variables to apply during the run.
- **Delay (ms)**: Add optional pacing between requests to respect upstream rate limits.
- **Stop on Failure**: Optionally halt remaining steps when an assertion or HTTP request fails.
- **Live Controls**: Monitor progress per request and cancel mid-run at any time.
`,
  },
  {
    slug: 'test-iterations',
    sectionId: 'testing-automation',
    title: 'Test Iterations',
    description:
      'Drive data-driven API tests by uploading JSON or CSV iteration datasets into the Collection Runner.',
    markdown: `
Run the same collection across multiple test cases by attaching **JSON** or **CSV** iteration data.

## Example CSV Dataset

\`\`\`csv
userId,expectedStatus,expectedRole
101,200,admin
102,200,viewer
999,404,none
\`\`\`

## Accessing Iteration Data in Scripts

During each iteration, row fields take highest priority in \`{{variable}}\` interpolation and are also exposed via \`pm.iterationData\`:

\`\`\`javascript
const expected = Number(pm.iterationData.get('expectedStatus'));
pm.test('Matches expected HTTP status for row', function () {
  pm.expect(pm.response.code).to.equal(expected);
});
\`\`\`
`,
  },
  {
    slug: 'test-reports',
    sectionId: 'testing-automation',
    title: 'Test Reports',
    description:
      'Review historical Collection Runner and Test Suite summaries and export JSON, HTML, or CSV reports.',
    markdown: `
Every Collection Runner and Test Suite execution persists a detailed report (\`testReports\` in IndexedDB / \`test_reports\` & \`test_results\` in SQLite).

## Report Contents & Exports

- Total requests executed, passed vs. failed assertions, schema validation summary, and aggregate duration
- Per-iteration and per-request drilldown with failure messages
- Export formats supported directly in **Test Reports**: **JSON**, **HTML**, and **CSV**
`,
  },
  {
    slug: 'automation-examples',
    sectionId: 'testing-automation',
    title: 'Automation Examples',
    description:
      'Practical recipes for token chaining, pagination validation, and script templates in API Studio.',
    markdown: `
## Example 1: Login and Chain Bearer Token

In Request 1 (**\`POST {{baseUrl}}/auth/login\`**) post-response script:

\`\`\`javascript
pm.test('Login returned access token', function () {
  pm.expect(pm.response.code).to.equal(200);
  const body = pm.response.json();
  pm.expect(body.accessToken).to.be.a('string');
  pm.environment.set('accessToken', body.accessToken);
});
\`\`\`

Request 2 (**\`GET {{baseUrl}}/me\`**) uses **Auth > Bearer Token** set to \`{{accessToken}}\`, automatically consuming the freshly minted token.

## Example 2: Reusable Script Templates

Browse built-in snippets inside **Developer Tools > Script Templates** (\`ScriptTemplates.tsx\`) to insert common assertions, schema checks, and timing guards in one click.
`,
  },

  // =========================================================================
  // H. ADVANCED API FEATURES
  // =========================================================================
  {
    slug: 'graphql-client',
    sectionId: 'advanced-features',
    title: 'GraphQL Client',
    description:
      'Send GraphQL queries and mutations, edit JSON variables, introspect schemas, and subscribe over WebSockets.',
    markdown: `
Switch any request tab protocol to **GraphQL** (\`src/features/graphql/\`) to work with GraphQL endpoints.

## Capabilities

- **Query & Variables Editors**: Dedicated Monaco editors for GraphQL operations and JSON \`variables\`.
- **Schema Introspection**: Fetch remote \`__schema\` introspection metadata and browse available \`Query\`, \`Mutation\`, and \`Subscription\` fields and input types.
- **Native Desktop Execution & Subscriptions**: On desktop, \`execute_graphql_request\`, \`cancel_graphql_request\`, \`graphql_subscribe\`, and \`graphql_unsubscribe\` route through the Rust GraphQL client.
`,
  },
  {
    slug: 'websocket-client',
    sectionId: 'advanced-features',
    title: 'WebSocket Client',
    description:
      'Connect to ws:// and wss:// endpoints, send JSON/text payloads, save message templates, and inspect live message logs.',
    markdown: `
The **WebSocket Client** (\`src/features/websocket/\`) lets you test bidirectional real-time streams alongside your REST APIs.

## Features

- **Connection Lifecycle**: Connect to \`ws://\` or \`wss://\` with custom handshake headers, then disconnect cleanly (\`ws_connect\`, \`ws_send\`, \`ws_disconnect\` on desktop).
- **Message Composer & Saved Templates**: Author JSON or plain-text frames and save reusable message templates in SQLite/IndexedDB (\`websocket_configurations\`).
- **Real-Time Traffic Log**: Inspect inbound and outbound frames with timestamps, direction indicators, and payload formatting.
`,
  },
  {
    slug: 'server-sent-events',
    sectionId: 'advanced-features',
    title: 'Server-Sent Events (SSE)',
    description:
      'Subscribe to HTTP event streams, monitor typed SSE events in real time, and log streaming payloads.',
    markdown: `
Use the **SSE Client** (\`src/features/sse/\`) to debug AI token streams, live notifications, and push telemetry feeds.

## Capabilities

- **Stream Connection**: Connect to \`text/event-stream\` endpoints with custom headers (desktop Rust \`sse_connect\` / \`sse_disconnect\` or browser \`EventSource\`/fetch stream).
- **Event Filtering**: Inspect \`event\` type, \`id\`, \`retry\`, and \`data\` payloads as events arrive.
- **Persistent Configs**: Save SSE endpoint configurations for repeated testing.
`,
  },
  {
    slug: 'response-comparison',
    sectionId: 'advanced-features',
    title: 'Response Comparison',
    description:
      'Compare two API responses side by side to spot schema drift, status regressions, or environment differences.',
    markdown: `
**Response Diff** (\`src/features/comparison/ResponseComparisonWorkspace.tsx\`) provides side-by-side structural comparison powered by \`diff\`.

## Common Workflows

- Compare **Staging vs. Production** JSON responses for the same endpoint.
- Compare **v1 vs. v2** payload outputs during API migrations.
- Save comparison sessions (\`comparison_sessions\`) for later review.
`,
  },
  {
    slug: 'jsonpath-explorer',
    sectionId: 'advanced-features',
    title: 'JSONPath Explorer',
    description:
      'Query and filter deeply nested JSON responses interactively using jsonpath-plus expressions.',
    markdown: `
Integrated directly inside the Response Viewer, the **JSONPath Explorer** uses \`jsonpath-plus\` to evaluate expressions live against any JSON response body.

## Useful Expressions

| Expression | Matches |
| :--- | :--- |
| \`$.data[*].id\` | Every \`id\` inside \`data\` array |
| \`$..email\` | All \`email\` keys at any nesting depth |
| \`$.items[?(@.price > 50)]\` | Filtered objects where \`price > 50\` |

Copy verified JSONPath expressions directly into visual **Assertions** to guard regressions.
`,
  },
  {
    slug: 'response-analysis',
    sectionId: 'advanced-features',
    title: 'Response Analysis',
    description:
      'Inspect response headers, cookies, binary hex dumps, HTML previews, and native timing waterfalls.',
    markdown: `
Beyond pretty-printed JSON, **Response Analysis** (\`src/features/response-analysis/\`) offers:

- **Header Security & Caching Inspection**: Check \`Cache-Control\`, \`ETag\`, CORS headers, and content negotiation.
- **Cookie Inspector**: Review parsed cookie lifetimes and security flags.
- **Hex / Binary Viewer**: Inspect non-UTF8 binary responses safely.
- **Timing Breakdown**: Identify whether latency originates in TLS negotiation, network connect, or upstream server compute.
`,
  },
  {
    slug: 'developer-utilities',
    sectionId: 'advanced-features',
    title: 'Developer Utilities',
    description:
      'Use 12 built-in offline developer tools including JSON Formatter, JSON-to-TypeScript, JWT Decoder, Base64, Hash, UUID, Regex, and SSL Inspector.',
    markdown: `
Open **Developer Tools** (\`src/features/developer-tools/DeveloperToolsDashboard.tsx\`) for twelve fast, offline engineering utilities:

1. **JSON Formatter & Validator**
2. **JSON to TypeScript Interface Generator**
3. **JWT Decoder** (inspect header, payload claims, and expiration without sending tokens to third-party websites)
4. **Base64 Encoder / Decoder**
5. **URL Encoder / Decoder**
6. **Hash Generator** (SHA-256 / SHA-512 / SHA-1)
7. **UUID v4 Generator**
8. **Timestamp Converter** (Unix epoch ↔ ISO-8601 / Local)
9. **cURL Converter**
10. **Color Converter** (HEX / RGB / HSL)
11. **Regex Tester** with live match highlighting
12. **SSL / TLS Certificate Inspector** (desktop native \`inspect_certificate\`)
`,
  },
];
