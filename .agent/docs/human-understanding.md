# Human Understanding File

Plain-language overview of the Data Control Center. Written for David Dandanell and any new person coming onto the project.

---

## What This System Is

The Data Control Center is a business intelligence dashboard. It is a private, internal tool that pulls data from multiple sources — Google Ads, Meta Ads, CRMs, website analytics, SEO tools — and shows it all in one place.

The problem it solves: right now, business performance data is scattered across too many platforms. You have to log into five different dashboards to get a clear picture of what is happening. The Control Center replaces that. One login, one screen, one source of truth.

---

## What It Shows

The dashboard is organized around **Project Areas** — each client or business unit gets its own project area. Inside each area you can see:

- **KPIs**: the numbers that matter (revenue, leads, conversion rate, ad spend, etc.)
- **Connected Sources**: which platforms are sending data in (Google, Meta, HubSpot, etc.)
- **Next Actions**: AI-generated recommendations for what to do next, based on the data
- **Confidence Labels**: every data point is labeled UNVERIFIED, PARTIALLY_CONFIRMED, CONFIRMED, CONTRADICTED, or OUTDATED — so you always know how much to trust what you are reading

The **Knowledge Center** is a separate section that logs external intelligence — competitor research, market data, search trends — gathered by AI tools (DeepSeek and Exa). Everything there is sourced, dated, and labeled with a confidence status.

---

## Why Each Part Exists

| Part | Why It Exists |
|------|---------------|
| Project Areas | Keep client/business data separate and organized |
| KPI tracking | See performance at a glance without logging into five platforms |
| Connected Sources | One API integration per platform instead of manual data entry |
| Next Actions | Turn data into decisions — not just reports |
| Confidence Labels | Never treat unverified data as fact; always know what to trust |
| Knowledge Center | Store external research in a structured, reusable format |
| AI recommendation layer | Surface patterns and gaps a human would miss or be too slow to catch |

---

## Who It Serves

**Primary users:** Business owners and agency operators who are managing multiple clients or service lines and need a single view of what is working.

**Secondary users:** High-ticket service businesses (B2B) who want to move from gut-feel decisions to evidence-backed ones.

**Not a public product.** This is an internal tool for the operator and their team.

---

## What It Does NOT Do Yet (MVP Guardrails)

These are deliberate limits — not gaps, not bugs. The MVP ships without them.

- No multi-tenant client portals (clients cannot log in and see their own data yet)
- No automated ad buying or campaign control
- No predictive forecasting (data shows what happened, not what will happen)
- No mobile app (mobile-responsive web only)
- No full SEO publishing suite (SEO tools are for internal research, not content generation at scale)
- No invented data — if a metric cannot be confirmed, it is labeled UNVERIFIED, not filled in with a guess

---

## What Happens Next

1. Supabase schema gets built (21 tables defined in `docs/architecture.md`)
2. First Next.js dashboard component gets scaffolded
3. API keys get connected (David provides real keys to `.agent/.env`)
4. First real data source gets wired in
5. First project area goes live with live KPIs

For the full task board: see `docs/tracking.md`.
For technical decisions: see `docs/decisions.md`.
For the architecture diagram: see `docs/architecture.md`.
