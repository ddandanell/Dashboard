# Tools & Access

What tools will you use? How do you access them?

---

## Primary Tools

## Standard Defaults For New Projects
- Source control + collaboration: GitHub — `git@github.com:ddandanell/Dashboard.git`
- Deployment platform: Vercel
- Frontend stack: latest stable React ecosystem (Next.js App Router)
- Database/auth: Supabase + DemoDemo only when project mode is `with-database`
- If project mode is `without-database`, do not add auth/DB by default

### Development
- **Code editor:** TBD — pending operator confirmation (VSCode recommended as default)
- **Version control:** GitHub — repo: `git@github.com:ddandanell/Dashboard.git`
- **CI/CD:** GitHub Actions (default) — TBD — pending operator confirmation
- **Language/framework:** TypeScript + Next.js (App Router) + React latest stable
- **Database:** Supabase (PostgreSQL)
- **Testing:** Implementation pass + validation pass (mandatory). Unit/integration tests TBD.
- **Documentation:** Markdown in repo under `.agent/`
- **Tracking:** `docs/tracking.md` (required)

### Design (if applicable)
- **Design tool:** TBD — pending operator confirmation. No screenshots provided yet.
- **Prototyping:** TBD
- **Asset management:** `assets/images/` in project folder

### Content/Marketing (if applicable)
- **CMS/Editor:** Knowledge-center markdown files as the internal content layer
- **Analytics:** GA4 (connected via integration), Google Search Console
- **Email:** TBD — not in MVP scope
- **Social media:** TBD — not in MVP scope

---

## APIs & Integrations

What external services does this project use?

| Service | Purpose | Status | API Key Location | Docs |
|---------|---------|--------|------------------|------|
| DeepSeek | AI reasoning and recommendation layer | Configured — key required | `.agent/.env` → `DEEPSEEK_API_KEY` | https://platform.deepseek.com/docs |
| Exa | External intelligence search and research | Configured — key required | `.agent/.env` → `EXA_API_KEY` | https://exa.ai/docs |
| Supabase | PostgreSQL database + auth (DemoDemo) | Configured — keys required | `.agent/.env` → `SUPABASE_*` | https://supabase.com/docs |
| GitHub | Source control, CI/CD | Active | `.agent/.env` → `GITHUB_TOKEN` | https://docs.github.com |
| Vercel | Deployment platform | Active | `.agent/.env` → `VERCEL_TOKEN` | https://vercel.com/docs |
| Google Ads | Ad performance data | Configured — keys required | `.agent/.env` → `GOOGLE_ADS_*` | https://developers.google.com/google-ads/api/docs |
| GA4 | Website analytics and conversion tracking | Configured — key required | `.agent/.env` → `GA4_PROPERTY_ID` | https://developers.google.com/analytics |
| Google Search Console | SEO performance and keyword visibility | Configured — key required | `.agent/.env` → `GOOGLE_SEARCH_CONSOLE_SITE_URL` | https://developers.google.com/webmaster-tools |
| Google Tag Manager | Tag management | Configured — key required | `.agent/.env` → `GTM_ID` | https://developers.google.com/tag-platform |
| Telegram | Lead/comm tracking | Configured — key required | `.agent/.env` → `TELEGRAM_BOT_TOKEN` | https://core.telegram.org/bots/api |
| WhatsApp | Lead tracking | Configured — key required | `.agent/.env` → `WHATSAPP_API_KEY` | TBD |
| Call Tracking | Call lead data | Configured — key required | `.agent/.env` → `CALL_TRACKING_API_KEY` | TBD |
| Firecrawl | Web scraping and crawling | Configured — key required | `.agent/.env` → `FIRECRAWL_API_KEY` | https://docs.firecrawl.dev |
| Tavily | AI-powered search | Configured — key required | `.agent/.env` → `TAVILY_API_KEY` | https://docs.tavily.com |
| SerpAPI | SERP data | Configured — key required | `.agent/.env` → `SERPAPI_API_KEY` | https://serpapi.com/docs |
| Jina | AI reading and extraction | Configured — key required | `.agent/.env` → `JINA_API_KEY` | https://jina.ai/docs |

---

## Standard API Keys (.env)

Credentials live only in `.agent/.env` (gitignored). Never committed. Copy `.agent/.env.example` and fill in real values.

```
# --- AI / Reasoning ---
DEEPSEEK_API_KEY=

# --- Supabase (database + auth) ---
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# --- Deployment ---
GITHUB_TOKEN=
VERCEL_TOKEN=

# --- Google Ads ---
GOOGLE_ADS_CLIENT_ID=
GOOGLE_ADS_CLIENT_SECRET=
GOOGLE_ADS_DEVELOPER_TOKEN=
GOOGLE_ADS_REFRESH_TOKEN=

# --- GA4 + Search Console ---
GA_MEASUREMENT_ID=
GTM_ID=
GA4_PROPERTY_ID=
GOOGLE_SEARCH_CONSOLE_SITE_URL=

# --- Lead / Comm tracking ---
TELEGRAM_BOT_TOKEN=
WHATSAPP_API_KEY=
CALL_TRACKING_API_KEY=

# --- External intelligence / scraping / search ---
EXA_API_KEY=
FIRECRAWL_API_KEY=
TAVILY_API_KEY=
SERPAPI_API_KEY=
JINA_API_KEY=
```

---

## Database & Storage

Project mode: `with-database`

### Primary Database
- **Type:** PostgreSQL via Supabase
- **Hosted where:** Supabase cloud
- **Backup strategy:** Supabase built-in backups. Additional strategy TBD — pending operator confirmation.
- **Access:** Connection via `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` in `.agent/.env`
- **Schema documentation:** To be documented in `docs/architecture.md` as schema is built.
- **Starter identity:** DemoDemo (default auth pattern)

### File Storage
- **Type:** Supabase Storage (default). External file storage TBD.
- **Access:** Via Supabase client with service role key.
- **Credentials location:** `.agent/.env`

### Cache
- **Type:** TBD — not required for MVP.
- **Hosted where:** TBD
- **When to clear:** TBD

---

## Deployment

### Production Deployment
- **Platform:** Vercel
- **Environment:** TBD — domain not confirmed yet.
- **Process:** Git push to main branch triggers Vercel deploy.
- **Rollback:** Via Vercel dashboard — instant rollback to previous deployment.

### Staging Deployment
- **Platform:** Vercel (preview deployments on PRs)
- **URL:** Auto-generated by Vercel per PR.
- **Data:** Fresh Supabase project or test schema — TBD.

### Environment Variables
- **Location:** Vercel environment variables for production. `.agent/.env` for local.
- **Updates:** David Dandanell approves production env changes.

---

## Monitoring & Logs

Where do you check if something breaks?

### Application Errors
- **Where:** Vercel logs (default). External error monitoring TBD.
- **Alert:** TBD — pending operator confirmation.

### Performance/Analytics
- **Where:** GA4 dashboard via integration.
- **Key metrics:** Connected sources, KPI values, knowledge-center log completeness.

### System Health
- **Where:** Vercel status + Supabase dashboard.
- **Alert:** TBD — pending operator confirmation.

### Logs
- **Storage:** Vercel logs + knowledge-center markdown log.
- **Access:** Vercel dashboard or CLI.
- **Retention:** TBD.

---

## Credentials & Secrets

### Where Are Secrets Stored?
In `.agent/.env` only. Never committed. `.env` is gitignored. Only `.env.example` with blank values is tracked.

Default policy:
- Local development secrets in `.agent/.env`
- Commit-safe template in `.agent/.env.example`
- `.env` must be ignored by git

### Who Has Access?
David Dandanell (operator). No other confirmed parties yet.

### How to Rotate Secrets
Update the relevant key in `.agent/.env` and in Vercel environment variables. Log the rotation event (without the key value) in the tracking file.

### If a Secret Gets Exposed
Immediately notify David Dandanell. Rotate the key in all systems. Remove from git history if committed. Log the incident.

---

## External Dependencies

What npm packages, libraries, or frameworks is this built on?

| Package | Version | Purpose | Status | Security |
|---------|---------|---------|--------|----------|
| next | latest stable | App Router framework | Planned | Check on install |
| react | latest stable | UI layer | Planned | Check on install |
| @supabase/supabase-js | latest stable | Database + auth client | Planned | Check on install |
| typescript | latest stable | Type safety | Planned | Check on install |

### Dependency Updates
- **Frequency:** When security patches are available. Otherwise monthly review.
- **Process:** David Dandanell approves updates that change major API surfaces.
- **Security scanning:** TBD — Dependabot recommended.

---

## Visual and Media Assets

- UI references go in `screenshots/system/` and `screenshots/frontend/`
- Production images go in `assets/images/`
- Do not store images in random folders
- No screenshots provided yet — design must follow project-defined control-center direction.

---

## Knowledge Center Reporting

External research/scraping/monitoring outputs must be written to:
- `knowledge-center/external-intelligence-log.md`

Knowledge map:
- `knowledge-center/index.md`

---

## Development Environment Setup

New developer checklist:

- [ ] Clone repo: `git clone git@github.com:ddandanell/Dashboard.git`
- [ ] Install dependencies: `npm install` (command TBD once scaffold is created)
- [ ] Copy `.agent/.env.example` to `.agent/.env` and fill in real API keys
- [ ] Run Supabase migrations (command TBD once schema is defined)
- [ ] Start dev server: `npm run dev` (command TBD)
- [ ] Verify setup by checking connected-source status cards in the dashboard

**Time to first deploy:** Target under 30 minutes once scaffold is in place.

---

## Local vs. Cloud Resources

| Resource | Local? | Cloud? | When to use which? |
|----------|--------|--------|-------------------|
| Database | No | Yes (Supabase) | Always use Supabase cloud |
| Cache | No | TBD | TBD |
| Storage | No | Yes (Supabase Storage) | Always use Supabase cloud |

---

## Costs

### Current Costs
- Supabase: Free tier during development
- Vercel: Free tier during development
- External AI APIs (DeepSeek, Exa, etc.): Pay-per-use — keep controlled during testing

**Total monthly:** TBD — lean stack, free tiers during dev phase.

### Cost Optimization
Keep external API calls controlled during testing. Log all calls. Do not run automated scraping loops without rate limits in place.
