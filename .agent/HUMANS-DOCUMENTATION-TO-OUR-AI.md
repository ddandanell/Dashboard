# Humans Documentation To Our AI

## What I Need to Fill Out When Answering It

Fill this file once. When you say "Scan it", the agent should use this file to populate all project context files.

Important:
- This is the only file you need to fill manually.
- Agent must not go outside this project folder.
- Agent must not change core principle rules; only fill project-specific execution details.

---

## 1) Core Meaning

### Project idea in one line
`Build a Data Control Center that connects marketing, sales, website, tracking, external intelligence, documentation, and AI recommendations into one dashboard where we can see what is working, what is weak, and what needs action.`

### Why this project should exist
`Most businesses have data spread across Google Ads, GA4, Search Console, websites, calls, WhatsApp, CRM notes, spreadsheets, and documents. This project exists to bring those signals into one control center so decisions are based on verified information instead of guessing, scattered reports, or disconnected tools.`

### Main problem we solve
`We solve the problem of messy, disconnected business and marketing data by collecting it, structuring it, verifying it, scoring confidence, showing progress by area, and turning it into clear next actions for acquisition, sales, SEO, operations, and decision-making.`

### What success looks like in real life
`A user can open the dashboard and immediately see what is connected, what is happening, which areas are strong or weak, what data is missing, what needs attention now, and what the AI recommends as the next step based on verified project context and external intelligence.`

---

## 2) Goal and Outcomes

### Main goal (1 sentence)
`Create a reusable API-driven business control center that connects internal project data, external intelligence, marketing data, sales signals, and AI analysis into one simple dashboard with clear actions.`

### 90-day outcome target
`Within 90 days, the system should have a working MVP dashboard, connected core APIs, structured knowledge-center logging, confidence scoring, project-area progress tracking, AI recommendations, and a repeatable project structure that can be reused for future businesses and client systems.`

### Top 3 measurable KPIs
1. `Core data sources connected and visible in the dashboard: Google Ads, GA4/website analytics, Search Console, manual sales/CRM input, call or WhatsApp tracking, and external intelligence logs.`
2. `Each major project area has a progress percentage, confidence label, missing-info list, and next-action recommendation.`
3. `Every external research, scraping, API lookup, or monitoring result is logged into the knowledge center with source, date, status, confidence level, and action relevance.`

### Non-negotiables
1. `No guessing. Every claim, recommendation, or conclusion must be marked as UNVERIFIED, PARTIALLY_CONFIRMED, CONFIRMED, CONTRADICTED, or OUTDATED.`
2. `The front dashboard must stay simple. It should show only the most important signals first, with deeper detail on sub-pages.`
3. `The system must not expose secrets, API keys, private client data, or credentials in files, logs, commits, screenshots, or reports.`

---

## 3) Customer Profile

### Primary customer segment
- Role/type: `Business owner, founder, consultant, agency operator, or acquisition lead building a serious client acquisition system.`
- Pain: `They have traffic, websites, ads, leads, sales notes, competitor research, and reports spread everywhere, but no single place showing what is actually working.`
- Desired result: `They want one control center that shows performance, gaps, risks, opportunities, recommendations, and next actions.`
- Biggest objection: `They may think this is too complex, too technical, or just another dashboard that looks nice but does not help them make decisions.`
- What proof they need: `They need to see connected data sources, clear KPIs, actual recommendations, confidence scoring, source logs, and examples of decisions the system improves.`

### Secondary segment (optional)
- Role/type: `High-ticket service company, construction/design company, property company, local service company, or B2B company relying on Google, website leads, calls, WhatsApp, referrals, and manual sales follow-up.`
- Pain: `They do not know which marketing actions produce real qualified leads, which leads turn into revenue, or where the sales process leaks.`
- Desired result: `They want better visibility from market interest to website behavior, lead capture, sales follow-up, quote, close, and revenue.`
- Biggest objection: `They may not have clean data, proper tracking, or internal discipline to maintain the system.`
- What proof they need: `They need a simple dashboard, clear reporting, manual input options, no complicated setup at the start, and evidence that the system finds problems they could not see before.`

### How they describe their problem (exact words)
`We have Google Ads, website data, leads, calls, WhatsApp, reports, and research everywhere, but we do not really know what is working, what is weak, what we should fix first, or what the real next action should be.`

---

## 4) Offer and Business Model

### What we deliver
`A business intelligence and acquisition control center with API integrations, dashboard views, knowledge-center logging, AI recommendations, project-area progress tracking, confidence scoring, reporting, and reusable documentation structure.`

### What is sold/free/trial
`The MVP is built as an internal reusable system first. Later it can be sold as a client acquisition dashboard, reporting portal, intelligence system, or agency control center. Free/trial model is not confirmed yet.`

### Price logic or monetization model
`Primary monetization can be project setup fee plus monthly management/reporting fee. For client systems, pricing should reflect the value of building the acquisition infrastructure, not just a dashboard. The system can also become a reusable internal operating system for multiple client projects.`

### Main conversion event
`The main conversion event is when a business agrees to use the system as the central control center for tracking marketing, leads, sales, research, reporting, and decision-making.`

---

## 5) Product and Experience Scope

### Project mode
- [x] with-database
- [ ] without-database

### If with-database
- Data entities needed: `Project, DataSource, APIConnection, DashboardMetric, KPI, ResearchLog, IntelligenceSource, Competitor, MarketSignal, SalesSignal, Lead, CustomerSegment, Recommendation, Task, Decision, ConfidenceStatus, MissingInfo, ChangelogEntry, User, Role, Report.`
- Login roles needed: `ADMIN, OPERATOR, ANALYST, CLIENT_VIEWER. Optional later: TEAM_MEMBER, SALES_USER, READ_ONLY_VIEWER.`
- Any subdomain login split: `Not required for MVP. Later option: admin.project-domain.com for internal operators and client.project-domain.com for client reporting.`

### If without-database
- Confirm no auth/db at start: `NO`

### UX direction
- Mobile-first required: `YES`
- 2026 design direction: simple first, then complexity only where needed
- Core pages/screens to build first:
1. `Main Control Center Dashboard: connected sources, top KPIs, weak/strong areas, urgent attention items, and AI next actions.`
2. `Knowledge Center: external intelligence log, research entries, source links, confidence status, and missing-info tracking.`
3. `Project Area Detail Pages: market intelligence, competitor intelligence, product system, pricing, sales system, partner network, go-to-market, operations, automation, execution board.`

### Reference screenshots
- Added to `screenshots/system/` and `screenshots/frontend/`: `NO`
- Notes for what must match: `Use the dashboard/control-center concept already discussed: minimal first screen, strong status panels, clear confidence labels, progress by area, connected API indicators, next action, and deeper sub-pages. The design should feel like a serious business control center, not a decorative analytics template.`

---

## 6) SEO Structure (Always Required)

### Pillar pages
1. `Business Intelligence Dashboard`
2. `Client Acquisition Control Center`

### Cluster topics under each pillar
`Under Business Intelligence Dashboard: marketing dashboard, API dashboard, executive dashboard, KPI tracking, business control center, data reporting system, external intelligence dashboard, knowledge-center reporting, decision intelligence system.

Under Client Acquisition Control Center: Google Ads reporting, GA4 reporting, Search Console reporting, lead tracking, call tracking, WhatsApp tracking, CRM sales input, competitor intelligence, market demand intelligence, sales pipeline visibility, acquisition system reporting.`

### Internal linking rules
`Every pillar page must link to relevant cluster pages. Every cluster page must link back to its pillar page. Dashboard feature pages must link to integration pages, reporting pages, and use-case pages. Use internal links based on business logic, not random SEO stuffing. Link from problem pages to solution pages, from API pages to dashboard pages, and from reporting pages to decision/action pages.`

### Primary keywords by page
`Business Intelligence Dashboard: business intelligence dashboard, KPI dashboard, business control center, data reporting dashboard.

Client Acquisition Control Center: client acquisition system, acquisition dashboard, marketing and sales dashboard, lead tracking dashboard.

Google Ads Reporting Page: Google Ads dashboard, Google Ads reporting, ad spend tracking, campaign performance dashboard.

GA4/Website Analytics Page: GA4 dashboard, website analytics dashboard, conversion tracking dashboard.

Search Console Page: Search Console dashboard, SEO performance dashboard, keyword visibility tracking.

Lead Tracking Page: lead tracking system, call tracking dashboard, WhatsApp lead tracking, sales lead dashboard.

Market Intelligence Page: market intelligence dashboard, competitor intelligence system, demand intelligence dashboard.

Knowledge Center Page: research log, external intelligence log, AI knowledge center, verified business research database.`

---

## 7) Stack and Operations

### Confirm defaults unless overridden
- GitHub: `YES`
- Vercel: `YES`
- React latest stable stack: `YES`
- Supabase when DB is needed: `YES`
- DemoDemo starter identity when auth is needed: `YES`

### Required integrations
`Google Ads API, GA4, Google Search Console, website analytics/events, call tracking, WhatsApp or Telegram lead tracking, CRM or manual sales input, external intelligence APIs, reporting logs, AI recommendation layer, knowledge-center markdown files, and dashboard database.`

### External intelligence APIs
- Deepsea needed: `YES`
- Exa needed: `YES`
- Any other API keys you plan to add in `.env`: `DEEPSEEK_API_KEY, EXA_API_KEY, GOOGLE_ADS_CLIENT_ID, GOOGLE_ADS_CLIENT_SECRET, GOOGLE_ADS_DEVELOPER_TOKEN, GOOGLE_ADS_REFRESH_TOKEN, GA4_PROPERTY_ID, GOOGLE_SEARCH_CONSOLE_SITE_URL, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, VERCEL_TOKEN, TELEGRAM_BOT_TOKEN, WHATSAPP_API_KEY, CALL_TRACKING_API_KEY, FIRECRAWL_API_KEY, TAVILY_API_KEY, SERPAPI_API_KEY, JINA_API_KEY.`

### Knowledge center reporting
- Log external research/scraping/monitoring to `knowledge-center/external-intelligence-log.md`: `YES`
- Reporting structure requirements: `Every external intelligence entry must include date, source URL or API source, topic, extracted facts, confidence status, relevance, affected project area, missing information, next action, and whether the information is raw, partial, confirmed, contradicted, or outdated.`

### Risk constraints (legal/security/brand)
`Never commit API keys or secrets. Never expose private client data. Never scrape sources against terms or legal constraints. Never present unverified research as confirmed. Never fabricate analytics, leads, prices, market data, legal rules, or API status. Brand must stay serious, direct, data-driven, and business-focused. The dashboard must support decisions, not create fake certainty.`

---

## 8) Execution and Ownership

### Who approves major decisions (yes/no)
`David approves major strategic, pricing, architecture, client-facing, and brand decisions. Lead agent can propose decisions but must mark assumptions and risks before major changes.`

### What can the lead agent auto-decide
`The lead agent can auto-decide file organization, naming cleanup, small UX improvements, dashboard component structure, documentation updates, internal tracking fields, missing-info lists, non-breaking code improvements, and research-log formatting. It must not auto-decide pricing, final offer positioning, deletion of important files, major architecture changes, public claims, or client-facing promises.`

### Team roles needed now
- [x] frontend-expert
- [x] backend-expert
- [x] database-expert
- [x] agency-operator
- [x] copywriter
- [x] serial-expert
- [x] project-manager
- [x] Other: `API Systems Architect, UX Product Designer, Simplification/Information Designer, Business Analyst, Intelligence Analyst, Verification Agent, Knowledge-Base Agent, QA Agent.`

### Initial tasks for tracking file
1. `Create the project folder structure, context files, workflows, knowledge-center files, tracking file, changelog, and decision log.`
2. `Build the first dashboard MVP with connected-source cards, area progress percentages, confidence labels, missing-info count, and next-action panel.`
3. `Set up external-intelligence logging and API placeholder configuration in `.env.example` without exposing real secrets.`

---

## 9) Constraints and Timeline

### Launch target date
`MVP target: as fast as possible, with first working internal version before public/client version. Exact launch date not confirmed.`

### Budget limit
`No fixed budget confirmed. Default execution should be lean: use existing stack, avoid unnecessary paid tools unless needed, and keep external API costs controlled during testing.`

### Hard technical constraints
`Agent must not go outside the project folder. Agent must not change core principle rules. Agent must not commit secrets. Use GitHub as source of truth. Use Vercel for deployment. Use Supabase when database is needed. Use React latest stable stack. Use DeepSeek/Deepsea for reasoning where configured. Keep all missing API keys as placeholders in `.env.example` for the user to fill in.`

### What must not be built yet (MVP guardrails)
`Do not build a bloated enterprise analytics system. Do not build full CRM replacement yet. Do not build advanced automation before the basic dashboard works. Do not build complex permissions before core roles are working. Do not build billing/subscriptions yet. Do not build heavy AI automation before confidence scoring, research logging, and dashboard structure are stable. Do not overdesign the UI before the core control-center logic is clear.`

---

## 10) Final Scan Trigger

When this file is complete, use this command in chat:

`Start: Scan humans documentation and build full setup.`

Expected agent behavior:
1. Read this file first.
2. Read README and startup index.
3. Populate context files and docs from this file.
4. Keep principle rules intact.
5. Update tracking and changelog.
6. Report what was filled and what is still missing.