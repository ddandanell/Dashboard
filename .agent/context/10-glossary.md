# Glossary

Project-specific terms so there is no confusion.

---

## Terms

### Control Center
The main dashboard view of the system. Shows connected source status, top KPIs, area progress percentages, confidence labels, missing-info counts, and AI next-action recommendations. The front page must stay simple — top signals only. Detail lives on sub-pages.

### Knowledge Center
The internal structured intelligence repository. Contains external research logs, source links, confidence statuses, and next-action recommendations. Data is written to `knowledge-center/external-intelligence-log.md`. Feeds into AI recommendation layer.

### Project Area
A defined category of business activity tracked in the dashboard. Each area shows: progress %, confidence label, missing-info list, and next action. Examples: market intelligence, competitor intelligence, product system, pricing, sales system, partner network, go-to-market, operations, automation, execution board.

### Confidence Label
A required tag on every claim, recommendation, finding, or data point in the system. The five valid values are:
- **UNVERIFIED** — no connected source confirms this yet
- **PARTIALLY_CONFIRMED** — some evidence exists but not complete
- **CONFIRMED** — verified from a live connected source
- **CONTRADICTED** — a connected source disputes this claim
- **OUTDATED** — previously confirmed but the source is stale or disconnected

### Missing-Info
A named gap in the data for a project area or claim. Every project area must list its missing-info items explicitly. Missing-info drives the knowledge-center research agenda and the AI next-action recommendations.

### Next Action
The single most important action recommended for a project area or claim. Must be specific and executable. Must be derived from verified signals or explicitly labeled as based on unverified data. Never vague — "run competitor intelligence scan via Exa for [area]" not "do more research."

### Connected Source
A live data integration that feeds real data into the dashboard. Examples: Google Ads API, GA4, Search Console, call tracking, WhatsApp/Telegram, CRM input, Supabase tables. Each source must show an explicit connection status: connected / disconnected / error.

### Signal
A data point or pattern from a connected source that suggests a business condition. Signals are not confirmed facts — they require interpretation and confidence labeling. Example: "Search volume trending up 18% YoY — SIGNAL (source: SerpAPI, 2026-05-21)."

### External Intelligence
Information gathered from sources outside the local project — APIs, web research, competitor data, market data. Must be logged to `knowledge-center/external-intelligence-log.md` with full entry fields. Always labeled with a confidence status.

### KPI
Key Performance Indicator. A measurable outcome tracked in the dashboard. Each KPI must show: current value, source, confidence label, trend direction, and last updated date. The three project-level KPIs are defined in `context/01-project-brief.md`.

### DemoDemo
The default starter login identity used for authentication when the project mode is `with-database`. Provides a pre-configured Supabase auth setup so the project can have working login without building auth from scratch. Used for the MVP phase.

### Pillar Page
A primary SEO content page that covers a broad topic and links to multiple cluster pages beneath it. This project has two confirmed pillar pages: "Business Intelligence Dashboard" and "Client Acquisition Control Center." Every pillar page must link to its cluster pages.

### Cluster Page
A sub-page under a pillar page that covers a specific subtopic in depth. Cluster pages must link back to their pillar page. Examples: Google Ads Reporting, GA4 Dashboard, Lead Tracking Dashboard, Knowledge Center Reporting.

### MVP Guardrail
An explicit limit on what must NOT be built during the MVP phase. Prevents scope creep. Active guardrails are listed in `context/05-decision-rules.md`. Violating an MVP guardrail requires explicit operator approval.

---

## Abbreviations

### CTA
Call to Action — the label or button asking the user to take the next step. In this system, CTAs are usually "Next Action" recommendations derived from confidence-labeled data.

### KPI
Key Performance Indicator — a measurable business metric tracked in the dashboard. See "KPI" in Terms above.

### API
Application Programming Interface — the connection point between this dashboard and an external data source (Google Ads, GA4, etc.).

### MVP
Minimum Viable Product — the first working version of the dashboard with core connected sources, confidence labeling, and project area tracking. No billing, no advanced automation, no full CRM replacement.

---

## Role Names

How do you refer to different people in the organization?

- **Operator:** David Dandanell — the project owner and decision maker. Approves major decisions.
- **Lead Agent:** The AI agent responsible for executing tasks within the project boundary. Auto-decides small tasks. Escalates major decisions.
- **Client Viewer:** A future dashboard user with read-only access to a client-specific reporting view. Not in MVP scope.
- **Analyst:** An internal or external person who interprets dashboard data and adds knowledge-center entries. Role defined in Supabase auth but not yet assigned.

---

## Tool/Service Names

How do you refer to different tools or integrations?

- **Supabase:** The PostgreSQL database and authentication platform. Always spelled "Supabase" not "SupaBase" or "supabase".
- **DeepSeek:** The AI reasoning and recommendation API. Referred to as "DeepSeek" in all docs (not "Deepsea" — note: the intake doc used "Deepsea" as an alias; the correct product name is DeepSeek).
- **Exa:** The external intelligence search API. Used for web research, competitor intelligence, and market demand signals.
- **Vercel:** The deployment platform. All production and preview deployments go through Vercel.
- **GitHub:** Source control platform. Canonical repo: `git@github.com:ddandanell/Dashboard.git`.

---

## Product/Feature Names

How do you name different features or products?

- **Control Center:** The main dashboard screen. Formal name: "Data Control Center." Short reference: "Control Center."
- **Knowledge Center:** The internal intelligence log system. Formal name: "Knowledge Center." Files live in `knowledge-center/`.
- **Connected Source Cards:** The dashboard components showing which data integrations are live, disconnected, or erroring.
- **Area Progress Cards:** Dashboard components showing per-area progress %, confidence label, missing-info count, and next action.

---

## Data/Metrics Names

How do you name metrics or data points?

- **Progress %:** The percentage of a project area's required data that has been connected, verified, and labeled. Calculated per area.
- **Confidence Score:** The aggregate confidence label for a project area based on the proportion of CONFIRMED vs UNVERIFIED claims within it.
- **Missing-Info Count:** The number of unresolved missing-info items for a project area. Drives research agenda.

---

## Consistency Rules

When using these terms:

- Always use "confidence label" not "confidence score" when referring to the per-claim label (UNVERIFIED etc.).
- Always use "Next Action" (capitalized) when referring to the recommended next step in the dashboard.
- Always use "knowledge center" (lowercase) in prose but "Knowledge Center" (capitalized) when referring to the section or feature.
- Always use "CONFIRMED" in all-caps when displaying the label in the dashboard or docs.

---

## Common Mistakes

Words or terms people frequently mix up:

- **Often confused:** "Signal" vs "Confirmed fact" — a signal is a data point suggesting something; a confirmed fact is verified by a live connected source. Never use them interchangeably.
- **Often confused:** "Deepsea" vs "DeepSeek" — the intake doc used "Deepsea" informally; the correct product name is DeepSeek.
- **Often confused:** "Missing info" vs "No data" — missing info is a named, tracked gap with a next action. "No data" is ambiguous and should not appear in the dashboard.
