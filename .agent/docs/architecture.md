# Architecture

What is built? How does it work?

---

## System Overview

Data Control Center — a Next.js (App Router) + React frontend deployed on Vercel, backed by Supabase PostgreSQL + Auth (DemoDemo identity). API routes per integration connect to Google Ads, GA4, Search Console, call tracking, WhatsApp/Telegram, and CRM input. An AI recommendation layer uses DeepSeek for reasoning and Exa for external intelligence. The knowledge center uses markdown files as the structured intelligence source. All data displayed in the dashboard carries a confidence label.

```
┌─────────────────────────────────────────────────────┐
│                  VERCEL (Deployment)                │
│  ┌──────────────────────────────────────────────┐  │
│  │        Next.js App Router (Frontend)         │  │
│  │  Control Center Dashboard  │  Sub-Pages      │  │
│  │  - Connected Source Cards  │  - Area Detail  │  │
│  │  - KPI Panel               │  - Knowledge    │  │
│  │  - Area Progress Cards     │    Center       │  │
│  │  - AI Next Action Panel    │  - Settings     │  │
│  └───────────────┬──────────────────────────────┘  │
│                  │ Next.js API Routes               │
│  ┌───────────────┴──────────────────────────────┐  │
│  │            Integration Layer                 │  │
│  │  Google Ads │ GA4 │ Search Console │ Calls   │  │
│  │  WhatsApp/Telegram │ CRM Input │ Supabase    │  │
│  └───────────────┬──────────────────────────────┘  │
│                  │                                  │
│  ┌───────────────┴──────────────────────────────┐  │
│  │         AI Intelligence Layer                │  │
│  │  DeepSeek (reasoning) │ Exa (web research)   │  │
│  │  Firecrawl │ Tavily │ SerpAPI │ Jina         │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         │        SUPABASE               │
         │  PostgreSQL DB + Auth         │
         │  (DemoDemo starter identity)  │
         └───────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         │     Knowledge Center          │
         │  knowledge-center/            │
         │  external-intelligence-log.md │
         └───────────────────────────────┘
```

---

## Core Components

### Component 1: Control Center Dashboard
- **Purpose:** Main front screen. Shows connected source status, top KPIs, area progress percentages, confidence labels, missing-info count, and AI next-action recommendations. Simple — top signals first.
- **Technology:** Next.js App Router + React. Mobile-first.
- **Location:** `app/` (repo root, to be scaffolded)
- **Dependencies:** Supabase client, Next.js API routes, AI layer
- **Owner:** frontend-expert + project-manager

### Component 2: Supabase Database + Auth
- **Purpose:** Stores all dashboard entities, user roles, and session data. Auth uses DemoDemo starter identity.
- **Technology:** Supabase PostgreSQL + Supabase Auth
- **Location:** Supabase cloud project (credentials in `.agent/.env`)
- **Dependencies:** `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **Owner:** database-expert

### Component 3: Integration API Routes
- **Purpose:** Per-integration Next.js API routes that pull data from Google Ads, GA4, Search Console, call tracking, WhatsApp/Telegram, and CRM input into the dashboard.
- **Technology:** Next.js API routes (App Router route handlers)
- **Location:** `app/api/` (to be scaffolded per integration)
- **Dependencies:** Respective API keys in `.agent/.env`
- **Owner:** backend-expert + API Systems Architect

### Component 4: AI Recommendation Layer
- **Purpose:** Uses DeepSeek for reasoning over project context and connected data. Uses Exa (+ Firecrawl, Tavily, SerpAPI, Jina) for external intelligence gathering. Outputs: confidence-labeled recommendations and next-action items.
- **Technology:** DeepSeek API + Exa API + supporting intelligence APIs
- **Location:** `app/api/intelligence/` (to be scaffolded)
- **Dependencies:** `DEEPSEEK_API_KEY`, `EXA_API_KEY`, and supporting keys
- **Owner:** backend-expert + Intelligence Analyst

### Component 5: Knowledge Center
- **Purpose:** Structured markdown intelligence repository. Logs all external research, API lookups, and monitoring results with full entry fields (date, source, confidence, missing info, next action).
- **Technology:** Markdown files (read by AI layer and displayed in dashboard)
- **Location:** `knowledge-center/`
- **Dependencies:** None (markdown-based)
- **Owner:** Knowledge-Base Agent + Verification Agent

---

## Data Flow

### Dashboard Data Flow
1. User opens the Control Center Dashboard.
2. Dashboard queries Next.js API routes for each connected source.
3. API routes call external APIs (Google Ads, GA4, etc.) or read from Supabase.
4. Data is returned with confidence labels applied at the API layer.
5. Dashboard renders: connected source status, KPIs, area progress, confidence labels, missing-info count, next actions.
6. AI recommendation layer reads current data + knowledge-center context via DeepSeek and returns next-action recommendations.

### Intelligence Flow
1. A research trigger occurs (manual, scheduled, or AI-initiated).
2. Exa / Firecrawl / Tavily / SerpAPI / Jina are called with a specific query.
3. Results are processed by DeepSeek for confidence assessment.
4. A structured entry is written to `knowledge-center/external-intelligence-log.md`.
5. The entry feeds into project area confidence scores and next-action recommendations.

---

## Database Schema

Entities required (from humans doc section 5). To be built in Supabase with migrations:

| Table | Purpose |
|-------|---------|
| `projects` | Top-level project records |
| `data_sources` | Connected data source configurations |
| `api_connections` | API connection status and metadata |
| `dashboard_metrics` | Stored metric values per source |
| `kpis` | KPI definitions and current values |
| `research_logs` | Internal research session records |
| `intelligence_sources` | External intelligence source registry |
| `competitors` | Competitor tracking records |
| `market_signals` | Market demand signals |
| `sales_signals` | Sales activity signals |
| `leads` | Lead tracking records |
| `customer_segments` | Customer segment definitions |
| `recommendations` | AI-generated recommendations |
| `tasks` | Task tracking |
| `decisions` | Decision log |
| `confidence_statuses` | Confidence label history |
| `missing_info` | Missing-info tracking per area |
| `changelog_entries` | Changelog records |
| `users` | User accounts (via Supabase Auth) |
| `roles` | Role definitions (ADMIN, OPERATOR, ANALYST, CLIENT_VIEWER) |
| `reports` | Saved report snapshots |

Full schema DDL: TBD — to be written in Supabase migration files.

---

## API Endpoints

### GET /api/sources/status
- **Purpose:** Returns connection status for all configured data sources.
- **Authentication:** Required (Supabase session or service role).
- **Response:** Array of source objects: `{ id, name, status: connected|disconnected|error, lastSync, confidence }`

### GET /api/kpis
- **Purpose:** Returns current KPI values from connected sources.
- **Authentication:** Required.
- **Response:** Array of KPI objects with value, source, confidence label, trend, lastUpdated.

### GET /api/areas/:areaId
- **Purpose:** Returns progress %, confidence, missing-info list, and next action for a project area.
- **Authentication:** Required.
- **Response:** Area object with all fields.

### POST /api/intelligence/research
- **Purpose:** Triggers an external intelligence lookup via Exa/DeepSeek and logs the result to knowledge center.
- **Authentication:** Required (operator role minimum).
- **Request:** `{ topic, scope, targetArea }`
- **Response:** New knowledge-center entry ID and key findings summary.

---

## External Services

What does this system depend on?

| Service | Purpose | SLA | Fallback |
|---------|---------|-----|----------|
| Supabase | Database + Auth | 99.9% (paid tier) | Mark sources as DISCONNECTED |
| Vercel | Deployment | 99.99% | TBD |
| Google Ads API | Ad performance data | Google SLA | Show UNVERIFIED label, log disconnect |
| GA4 | Website analytics | Google SLA | Show UNVERIFIED label, log disconnect |
| Search Console | SEO data | Google SLA | Show UNVERIFIED label, log disconnect |
| DeepSeek | AI reasoning | TBD | Degrade gracefully — skip recommendations |
| Exa | External intelligence | TBD | Log as UNVERIFIED, skip intelligence loop |

---

## Deployment Architecture

- **Frontend + API routes:** Next.js on Vercel. Auto-deploy from `main` branch of `git@github.com:ddandanell/Dashboard.git`.
- **Database:** Supabase cloud (PostgreSQL). Schema managed via Supabase migrations.
- **Auth:** Supabase Auth with DemoDemo starter identity.
- **Preview environments:** Vercel generates a preview URL per PR.
- **Environment variables:** Vercel dashboard for production. `.agent/.env` for local.

---

## Scaling Considerations

### Current Limits
MVP scope: single-project, single-operator use. No multi-tenancy required yet.

### How to Scale
When client-facing use begins: add multi-project support via `projects` table. Add subdomain routing: `admin.domain.com` for operators, `client.domain.com` for client viewers. Supabase scales horizontally for database.

---

## Performance Characteristics

- **Page load:** Target under 2s for dashboard on desktop. TBD on mobile.
- **API response time:** Target under 1s per integration route. Rate limits from external APIs will be the main constraint.
- **Database query time:** Target under 200ms per query. Indexes required on `data_sources`, `kpis`, `confidence_statuses`.
- **Largest bottleneck:** External API latency from Google Ads / GA4 on each dashboard load. Solution: cache results in Supabase with a TTL.

---

## Security Architecture

- **Authentication:** Supabase Auth (DemoDemo starter identity). JWT-based session.
- **Authorization:** Role-based: ADMIN, OPERATOR, ANALYST, CLIENT_VIEWER. Row-level security (RLS) via Supabase policies.
- **Data protection:** HTTPS in transit (Vercel). At rest via Supabase encryption.
- **Audit trail:** Changelog entries in `changelog_entries` table. Knowledge-center log for all intelligence operations.
- **Secrets:** Never in code. Only in `.agent/.env` (gitignored) and Vercel environment variables.

---

## Testing Architecture

- **Unit tests:** TBD — to be added per component as scaffold is built.
- **Integration tests:** TBD — API route tests for each integration.
- **E2E tests:** TBD — dashboard flow tests once MVP is stable.
- **Coverage:** Not yet measured — project is pre-scaffold.

---

## Known Limitations

- Limitation 1: No real API keys connected yet — all integrations show UNVERIFIED / DISCONNECTED until operator provides keys.
- Limitation 2: No caching layer yet — every dashboard load will hit external APIs directly. Will add TTL-based Supabase caching in phase 2.
- Limitation 3: No screenshots or UI references provided — design must follow project-defined control-center direction without visual reference.

---

## Future Architecture

- Plan 1: Add TTL-based caching in Supabase for external API responses — reduces latency and API costs.
- Plan 2: Add subdomain routing for client-facing views (`client.domain.com`) — not in MVP, phase 3 target.
- Plan 3: Add scheduled intelligence runs (cron via Vercel) to auto-update knowledge-center entries.

---

## Diagram

See ASCII diagram in System Overview above.
