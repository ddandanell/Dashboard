# Project Brief

## Project Name
Dashboard for API (working name) / Data Control Center

## Project Type
SaaS / Internal Business Intelligence Dashboard

## Project Mode
- `with-database`
- If `with-database`:
	- Default database: Supabase
	- Default starter login identity: DemoDemo
	- If multiple login domains are needed, use subdomains

## Main Goal
Create a reusable API-driven business control center that connects internal project data, external intelligence, marketing data, sales signals, and AI analysis into one simple dashboard with clear actions. Solves the problem of scattered, disconnected business and marketing data by verifying it, scoring confidence, and turning it into clear next actions.

## Business Context
### Who Owns It
David Dandanell

### Why It Exists
Most businesses have data spread across Google Ads, GA4, Search Console, websites, calls, WhatsApp, CRM notes, spreadsheets, and documents. This project brings those signals into one control center so decisions are based on verified information instead of guessing, scattered reports, or disconnected tools.

### What Problem It Solves
Business owners, consultants, and agency operators have traffic, websites, ads, leads, sales notes, competitor research, and reports spread everywhere, but no single place showing what is actually working. This system collects that data, structures it, verifies it, scores confidence, shows progress by area, and turns it into clear next actions for acquisition, sales, SEO, operations, and decision-making.

## Target User
Primary: Business owner, founder, consultant, agency operator, or acquisition lead building a serious client acquisition system. Secondary: High-ticket service company, construction/design company, property company, local service company, or B2B company relying on Google, website leads, calls, WhatsApp, referrals, and manual sales follow-up.

## Core Offer
A business intelligence and acquisition control center with API integrations, dashboard views, knowledge-center logging, AI recommendations, project-area progress tracking, confidence scoring, reporting, and reusable documentation structure. MVP is built as an internal reusable system first; later can be sold as a client acquisition dashboard, reporting portal, intelligence system, or agency control center.

## Success Metrics
How will you know this project is working?

- Metric 1: Core data sources connected and visible in the dashboard — Google Ads, GA4/website analytics, Search Console, manual sales/CRM input, call or WhatsApp tracking, and external intelligence logs.
- Metric 2: Each major project area has a progress percentage, confidence label, missing-info list, and next-action recommendation.
- Metric 3: Every external research, scraping, API lookup, or monitoring result is logged into the knowledge center with source, date, status, confidence level, and action relevance.
- Metric 4: (optional) — TBD — pending operator confirmation

## Current Status
MVP — building first working internal version before public/client version.

---

## Constraints

### Budget
No fixed budget confirmed. Execution should be lean: use existing stack, avoid unnecessary paid tools unless needed, keep external API costs controlled during testing.

### Timeline
MVP target: as fast as possible. First working internal version before public/client version. Exact launch date not confirmed.

### Tech
Must use: GitHub (source of truth), Vercel (deployment), React latest stable, Supabase (database + auth), DemoDemo starter identity, DeepSeek + Exa (external intelligence layer). Agent must not go outside the project folder. Agent must not change core principle rules. Agent must not commit secrets.

Default stack policy:
- GitHub + Vercel as standard delivery stack
- Latest stable React ecosystem for frontend scope
- One framework per project after decision is made

### Brand
Serious, direct, data-driven, business-focused. Not decorative. Not hype-driven. Must feel like a professional business control center.

### Legal
Never commit API keys or secrets. Never expose private client data. Never scrape sources against terms or legal constraints. Never present unverified research as confirmed. Never fabricate analytics, leads, prices, market data, legal rules, or API status.

### Operational
David Dandanell is decision maker and owner. Lead agent handles file organization, naming, small UX improvements, component structure, documentation, and non-breaking code decisions autonomously.

---

## Non-Negotiables

These are the rules that cannot be broken:

1. No guessing. Every claim, recommendation, or conclusion must be marked as UNVERIFIED, PARTIALLY_CONFIRMED, CONFIRMED, CONTRADICTED, or OUTDATED.
2. The front dashboard must stay simple. It should show only the most important signals first, with deeper detail on sub-pages.
3. The system must not expose secrets, API keys, private client data, or credentials in files, logs, commits, screenshots, or reports.
4. GitHub is source of truth. Vercel for deployment. Supabase for database. Use the agreed stack — do not introduce new frameworks without explicit approval.

---

## Project Dependencies

### Depends On
- Supabase project (database + auth) must be live before dashboard data can be stored.
- Real API keys in `.agent/.env` required before integrations go live (Google Ads, GA4, Search Console, call tracking, WhatsApp/Telegram).
- GitHub repo `git@github.com:ddandanell/Dashboard.git` as source of truth.

### Other Projects Depend On This
- Future client acquisition systems and reporting portals will be templated from this project structure.

---

## Key Contacts

- **Decision maker:** David Dandanell — approves pricing, architecture, client-facing/brand decisions, deletion of important files
- **Technical lead:** TBD — pending operator confirmation
- **Business owner:** David Dandanell

---

## Notes
- The system is designed to be reusable across multiple client projects and businesses.
- MVP guardrails: do not build bloated enterprise analytics, full CRM replacement, advanced automation, complex permissions, billing/subscriptions, or heavy AI automation before the basic dashboard is stable.
- No screenshots have been added to `screenshots/system/` or `screenshots/frontend/` yet — design must follow project-defined control-center direction.
