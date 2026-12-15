import { DocPageInput } from '../src/types/docs';

export const PART6_PAGES: DocPageInput[] = [
  // =========================================================================
  // K. PERFORMANCE AND SECURITY
  // =========================================================================
  {
    slug: 'performance-testing-overview',
    sectionId: 'performance-security',
    title: 'Performance Testing Overview',
    description:
      'Run bounded multi-virtual-user load, stress, spike, and soak benchmarks safely from API Studio.',
    markdown: `
API Studio’s **Performance Testing** suite (\`src/features/performance/PerformanceTestingView.tsx\`) executes multi-VU HTTP benchmarks powered natively on Desktop by Tokio tasks (\`src-tauri/src/performance/engine.rs\`) or simulated/browser execution where native sockets are unavailable.

## Built-In Safety Guardrails

To prevent accidental self-DoS or hitting unverified production targets without consent, the engine enforces hard limits in \`src/types/phase9.ts\`:

| Guardrail | Limit / Requirement |
| :--- | :--- |
| **Max Virtual Users (\`MAX_VIRTUAL_USERS\`)** | \`200\` VUs |
| **Max Duration (\`MAX_DURATION_SECONDS\`)** | \`1800\` seconds (30 minutes) |
| **Max Target RPS (\`MAX_RPS\`)** | \`1000\` requests/sec |
| **Explicit Confirmation** | Requires \`confirmedExecution: true\` before launching |

> **Warning:** Only execute performance tests against localhost, staging environments, or infrastructure you own or have explicit authorization to load test.
`,
  },
  {
    slug: 'load-stress-spike-soak',
    sectionId: 'performance-security',
    title: 'Load, Stress, Spike, and Soak Testing',
    description:
      'Choose between Smoke, Load, Stress, Spike, and Soak execution profiles.',
    markdown: `
Select one of five built-in execution profiles (\`PerformanceTestMode\`):

| Mode | Purpose | Typical Profile |
| :--- | :--- | :--- |
| **\`smoke\`** | Quick baseline sanity check | Low VUs (1–5) for 5–15s |
| **\`load\`** | Expected steady production traffic | Moderate VUs with optional ramp-up |
| **\`stress\`** | Find saturation and degradation thresholds | Higher concurrency approaching limits |
| **\`spike\`** | Sudden burst recovery behavior | Sharp VU surge followed by recovery |
| **\`soak\`** | Memory leaks and connection exhaustion over time | Sustained load up to \`1800s\` |

Active runs can be aborted immediately via **Cancel** (\`perf_cancel_test\`).
`,
  },
  {
    slug: 'performance-metrics',
    sectionId: 'performance-security',
    title: 'Performance Metrics',
    description:
      'Analyze latency percentiles (p50, p95, p99), throughput RPS, error rates, and pass/fail SLA thresholds.',
    markdown: `
Live charts rendered with **Recharts** and persisted in \`performance_metrics\` track:

- **Total Requests & Requests/sec (RPS)**
- **Latency Distribution**: Min, Mean, **p50**, **p95**, **p99**, and Max response times (ms)
- **Error Rate (%)** and status code breakdown
- **Optional SLA Thresholds**: Configure max p95 latency and max error-rate rules to mark benchmark runs Passed or Failed automatically
`,
  },
  {
    slug: 'security-auditing',
    sectionId: 'performance-security',
    title: 'Security Auditing',
    description:
      'Audit HTTP security headers, cookie flags, sensitive data exposure, and TLS configuration on target endpoints.',
    markdown: `
The **Security Audit** workspace (\`src/features/security/SecurityAuditView.tsx\`) runs passive and header-based checks against target APIs (\`security_audit_endpoint\`).

## Checks Performed

- **HTTP Security Headers**: Verifies presence and strength of \`Strict-Transport-Security\`, \`Content-Security-Policy\`, \`X-Content-Type-Options\`, \`X-Frame-Options\`, and \`Referrer-Policy\`.
- **CORS Posture**: Flags overly permissive \`Access-Control-Allow-Origin: *\` combined with credentials.
- **Transport & TLS Posture**: Triggers native certificate and protocol inspection for HTTPS URLs.
- **Severity Classification**: Records findings across \`critical\`, \`high\`, \`medium\`, \`low\`, and \`info\` in \`security_findings\`.
`,
  },
  {
    slug: 'tls-certificate-inspection',
    sectionId: 'performance-security',
    title: 'TLS and Certificate Inspection',
    description:
      'Inspect X.509 certificate chains, SAN entries, issuers, SHA-256 fingerprints, and expiry dates natively using rustls.',
    markdown: `
Desktop builds include a dedicated native **SSL / TLS Certificate Inspector** (\`src-tauri/src/networking/certificate_inspector.rs\`) built on **\`tokio-rustls\`** and **\`x509-parser\`**.

## Inspected Certificate Fields

Invoke via **Developer Tools > SSL Inspector** or **Security Audit** (\`inspect_certificate\`):
- **Subject & Issuer Distinguished Names**
- **Subject Alternative Names (SANs)**
- **Validity Window**: \`validFrom\`, \`validTo\`, days remaining, and expiration warnings
- **Serial Number & SHA-256 Fingerprint**
- **Negotiated Protocol & Full Chain Depth**
`,
  },
  {
    slug: 'api-monitoring',
    sectionId: 'performance-security',
    title: 'API Monitoring',
    description:
      'Schedule local health checks across HTTP, GraphQL, WebSocket, SSE, and TCP targets with webhook notifications.',
    markdown: `
**API Monitoring** (\`src/features/monitoring/MonitoringView.tsx\`) runs recurring availability probes on Desktop via \`MonitorSchedulerManager\` (\`monitor_run_check\`, \`monitor_start_background\`, \`monitor_stop_background\`).

## Supported Monitor Protocols

- \`http\` / \`https\`
- \`graphql\`
- \`websocket\`
- \`sse\`
- \`tcp\`

## Webhook Alerting

Configure **Alert Rules** (\`alert_configs\`) to dispatch Slack/Discord/custom JSON payloads via \`monitor_dispatch_webhook\` whenever consecutive failures or latency spikes occur while the application is running.
`,
  },
  {
    slug: 'observability',
    sectionId: 'performance-security',
    title: 'Observability',
    description:
      'Explore request timelines, dependency graphs, and workspace analytics snapshots in one observability hub.',
    markdown: `
API Studio aggregates telemetry across multiple views:

- **Observability & Traces (\`ObservabilityView.tsx\`)**: Unified timeline of request executions, monitor checks, and native timing spans.
- **Dependency Graph (\`DependencyGraphView.tsx\`)**: Visualizes relationships between services, OpenAPI specs, collections, and environment variables.
- **Analytics & Reports (\`AnalyticsCenterView.tsx\`)**: Tracks request volume, success/error ratios, top slow endpoints, and recent test suite outcomes.
`,
  },
  {
    slug: 'security-best-practices',
    sectionId: 'performance-security',
    title: 'Security Best Practices',
    description:
      'Guidelines for keeping tokens, certificates, local mock servers, and database connections secure in API Studio.',
    markdown: `
1. **Use Secret Variables & OS Keyring**: Never store live production tokens in unmasked collection fields; store them in secret environment variables or OS Keyring references on Desktop.
2. **Run the Git Secret Scanner**: Always review flagged matches from \`git_scan_staged_secrets\` before committing exported collections or specs.
3. **Keep Mock Servers on Loopback**: Keep \`allowLanExposure\` disabled unless you intentionally need LAN devices to hit a local mock port.
4. **Leave SSL Verification Enabled**: Only disable TLS verification for isolated local self-signed dev servers.
5. **Keep Database Queries Read-Only by Default**: Use API Studio’s built-in read-only guard on production SQL profiles.
`,
  },

  // =========================================================================
  // L. DATABASE AND ADVANCED TOOLS
  // =========================================================================
  {
    slug: 'database-connections',
    sectionId: 'database-advanced-tools',
    title: 'Database Connections',
    description:
      'Connect to local SQLite files and remote PostgreSQL or MySQL databases to verify API side effects directly.',
    markdown: `
**Database Tools** (\`src/features/database-tools/DatabaseToolsView.tsx\`) lets you inspect schemas and query backend databases without leaving your API workbench.

## Connection Profiles

- Profiles are persisted in \`database_connection_profiles\` with optional OS Keyring \`credential_ref\` bindings so database passwords never live in plaintext JSON.
- Click **Test Connection** (\`db_tools_test_connection\`) to verify connectivity and engine version before saving.
- Available natively in the **Tauri 2 Desktop** app (browser mode cannot open raw TCP database sockets directly).
`,
  },
  {
    slug: 'sqlite-integration',
    sectionId: 'database-advanced-tools',
    title: 'SQLite Integration',
    description:
      'Inspect and query local SQLite database files using the bundled rusqlite engine.',
    markdown: `
Connect to any local \`.db\` / \`.sqlite\` file using the **SQLite** driver powered by **\`rusqlite\`** (\`bundled\` feature):

- Point the connection path at your application’s development SQLite file or even a snapshot of an API Studio workspace DB.
- Browse \`sqlite_master\` tables, columns, primary keys, and indexes directly in the Schema Explorer.
`,
  },
  {
    slug: 'postgresql-support',
    sectionId: 'database-advanced-tools',
    title: 'PostgreSQL Support',
    description:
      'Inspect PostgreSQL schemas and verify row state after REST/GraphQL mutations using tokio-postgres.',
    markdown: `
API Studio connects natively to **PostgreSQL** via \`tokio-postgres\`:

- Configure **Host**, **Port** (default \`5432\`), **Database**, **Username**, and **Password** (or Keyring secret).
- Query \`information_schema\` tables and columns automatically.
- Verify database mutations triggered by your API integration tests inside the same session.
`,
  },
  {
    slug: 'mysql-support',
    sectionId: 'database-advanced-tools',
    title: 'MySQL Support',
    description:
      'Connect to MySQL servers over rustls via mysql_async for schema exploration and SQL verification.',
    markdown: `
**MySQL** connections run natively via \`mysql_async\` configured with \`default-rustls\` (no external OpenSSL runtime mismatch required):

- Supports standard host/port/database/credentials configuration.
- Inspect tables and run verification queries alongside API Collection Runner tests.
`,
  },
  {
    slug: 'sql-query-editor',
    sectionId: 'database-advanced-tools',
    title: 'SQL Query Editor',
    description:
      'Author SQL queries in Monaco Editor with read-only protection, destructive-statement confirmation, and query cancellation.',
    markdown: `
The **SQL Query Editor** includes production-focused safety guards in both the UI and Rust backend (\`src-tauri/src/db_tools/db_manager.rs\`):

- **Read-Only Mode Default**: Blocks mutating statements (\`INSERT\`, \`UPDATE\`, \`DELETE\`, \`DROP\`, \`ALTER\`, \`TRUNCATE\`) unless explicitly allowed.
- **Destructive SQL Confirmation**: Prompts for explicit confirmation before running schema-modifying or destructive statements when read-only mode is turned off.
- **Cancel Running Query**: Abort slow queries cleanly via \`db_tools_cancel_query\`.
- **Query History**: Recent queries are saved per connection profile in \`query_history\`.
`,
  },
  {
    slug: 'database-schema-explorer',
    sectionId: 'database-advanced-tools',
    title: 'Database Schema Explorer',
    description:
      'Browse tables, column data types, nullability, and key constraints across SQLite, PostgreSQL, and MySQL.',
    markdown: `
Invoke **Inspect Schema** (\`db_tools_inspect_schema\`) on any saved profile to explore:
- Table and view names
- Column names and native SQL types
- Primary key and nullable indicators
- Quick one-click \`SELECT * FROM ... LIMIT 50\` query generation
`,
  },
  {
    slug: 'automation-workflow-builder',
    sectionId: 'database-advanced-tools',
    title: 'Automation Workflow Builder',
    description:
      'Chain multi-step API requests, conditional branches, script evaluations, and assertions in a visual workflow.',
    markdown: `
The **Automation Workflow Builder** (\`src/features/workflows/WorkflowBuilderView.tsx\`) lets you compose visual multi-step pipelines stored in \`automation_workflows\` with run logs in \`workflow_executions\`.

## Common Workflow Steps

- **HTTP / API Request Step**: Execute a saved request and capture response variables
- **Script / Transform Step**: Run QuickJS data transformations between steps
- **Delay / Wait Step**: Pause between asynchronous polling attempts
- **Condition / Assertion Gate**: Branch or fail the workflow based on response status or JSON values
`,
  },
  {
    slug: 'api-studio-cli',
    sectionId: 'database-advanced-tools',
    title: 'API Studio CLI',
    description:
      'Run collections, OpenAPI validation, security audits, and smoke load tests in CI/CD with the api-studio Rust binary.',
    markdown: `
The Rust workspace builds a standalone headless CLI binary named **\`api-studio\`** (\`src-tauri/src/bin/api_studio.rs\`) alongside the desktop GUI.

## Global Options

- \`--format <terminal|json|junit-xml>\` (default: \`terminal\`)

## Exact Subcommands

\`\`\`bash
# 1. Execute a collection stored in an API Studio SQLite database
api-studio --format junit-xml run collection \\
  --db ./api-studio.db \\
  --collection "Core API" \\
  --timeout 30

# 2. Audit HTTP security headers and native TLS certificate chain
api-studio --format json run security-audit \\
  --url https://api.example.com

# 3. Run a bounded smoke/load test
api-studio run performance-test \\
  --url https://api.example.com/health \\
  --vus 5 \\
  --duration 10

# 4. Structurally validate an OpenAPI YAML or JSON file
api-studio validate --spec ./openapi.yaml

# 5. Print table row counts from a project SQLite database
api-studio --format json report --db ./api-studio.db
\`\`\`

## Building the CLI Binary Locally

\`\`\`bash
cd src-tauri
cargo build --release --bin api-studio
\`\`\`

Also check **DevOps > CI/CD Integration** in the app UI to generate copy-ready GitHub Actions and GitLab CI YAML snippets using these exact commands.
`,
  },
];
