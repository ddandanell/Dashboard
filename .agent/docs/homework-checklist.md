# Homework Checklist

What David Dandanell still needs to provide before full execution can proceed.

---

## Operator: Required Actions

### 1. API Keys → `.agent/.env`
Copy `.agent/.env.example` to `.agent/.env` and fill in real values for every key.

Priority order (needed first):
- [ ] `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon key
- [ ] `SUPABASE_SERVICE_ROLE_KEY` — your Supabase service role key
- [ ] `DEEPSEEK_API_KEY` — DeepSeek API key (for AI recommendations)
- [ ] `EXA_API_KEY` — Exa API key (for external intelligence)

Needed before each integration goes live:
- [ ] `GOOGLE_ADS_DEVELOPER_TOKEN` + `GOOGLE_ADS_CLIENT_ID` + `GOOGLE_ADS_CLIENT_SECRET` + `GOOGLE_ADS_REFRESH_TOKEN`
- [ ] `META_ADS_ACCESS_TOKEN` + `META_ADS_APP_ID` + `META_ADS_APP_SECRET`
- [ ] `HUBSPOT_API_KEY`
- [ ] `GA4_PROPERTY_ID` + `GA4_SERVICE_ACCOUNT_KEY`
- [ ] `AHREFS_API_KEY`
- [ ] `SEMRUSH_API_KEY`
- [ ] `FIRECRAWL_API_KEY`
- [ ] `TAVILY_API_KEY`
- [ ] `SERPAPI_API_KEY`
- [ ] `JINA_API_KEY`
- [ ] `STRIPE_SECRET_KEY` + `STRIPE_PUBLISHABLE_KEY` + `STRIPE_WEBHOOK_SECRET` (if billing is in scope)

---

### 2. Screenshots → `screenshots/frontend/`
Add reference screenshots or design examples to `.agent/screenshots/frontend/`.

What to add:
- [ ] Any existing dashboard UI you like or want to reference
- [ ] Brand colors, logo, or style guide (even a screenshot of something close)
- [ ] Example of how you want KPIs displayed (card layout, table, chart?)

Without screenshots, the agent will build in the project default: clean, dark-mode-friendly, data-first dashboard layout. Screenshots are not required to start, but they help.

---

### 3. Pricing Model Confirmation
- [ ] Confirm whether Stripe billing is in scope for the MVP
- [ ] If yes: what is the pricing structure? (per seat, per project area, flat monthly?)
- [ ] If no: mark this as post-MVP and we will skip Stripe integration for now

---

### 4. Architecture Approval
- [ ] Read `docs/architecture.md`
- [ ] Confirm the 21-table schema list is correct
- [ ] Confirm the 4 API endpoint stubs are the right starting points
- [ ] Flag anything missing, wrong, or out of scope
- [ ] Sign off so scaffold work can begin (or mark sections "OK to build")

---

### 5. First Client / Project to Onboard
- [ ] Name one client or project area to build first
- [ ] Which connected sources apply to them? (Google Ads? Meta? CRM?)
- [ ] What are the 3–5 KPIs you want to see for that client?

This defines the first real test of the system and gives the agent a concrete target.

---

## Already Done (No Action Needed)

- [x] `HUMANS-DOCUMENTATION-TO-OUR-AI.md` completed and scanned
- [x] All context files (`context/01` through `context/10`) populated
- [x] Architecture documented (`docs/architecture.md`)
- [x] Task board initialized (`docs/tracking.md`)
- [x] Decisions logged (`docs/decisions.md`)
- [x] Repo locked to `git@github.com:ddandanell/Dashboard.git`
