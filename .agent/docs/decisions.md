# Decisions

Big choices made on this project. Why? And what was considered?

---

## 2026-05-21 — D1: Lock Repo to Dashboard.git

### Decision
Source control is locked to `git@github.com:ddandanell/Dashboard.git`. This is the canonical repository for all code, docs, and configuration.

### Context
Project needed a definitive source of truth from day one. GitHub is the standard platform per project defaults.

### Options Considered
1. **GitHub (selected):** Industry standard, CI/CD integration via GitHub Actions, Vercel native integration. Pros: reliable, familiar, free for this scale. Cons: none at this stage.
2. **GitLab:** Pros: more built-in CI features. Cons: adds unfamiliar tooling when GitHub is already the default.

### Why This Option
GitHub is the project default and operator-confirmed. Vercel deploys natively from GitHub. No reason to deviate.

### Alternative If This Fails
N/A — repository migration is always possible if needed. No technical lock-in.

### Who Approved
David Dandanell

### Status
- [x] Implemented

---

## 2026-05-21 — D2: With-Database Mode (Supabase + DemoDemo)

### Decision
Project mode is `with-database`. Database is Supabase (PostgreSQL). Auth starter identity is DemoDemo.

### Context
The dashboard requires storing connected source configurations, KPIs, confidence labels, research logs, and user sessions. A database is essential.

### Options Considered
1. **Supabase + DemoDemo (selected):** PostgreSQL, built-in auth, row-level security, free tier available, native Next.js client. Pros: matches project defaults, easy to set up, scalable. Cons: vendor dependency.
2. **PlanetScale / Neon:** Pros: similar SQL options. Cons: not the project default, adds new tooling without clear benefit.
3. **Without-database mode:** Not viable — dashboard entities require persistent storage.

### Why This Option
Supabase is the confirmed project default for `with-database` mode. DemoDemo provides a working auth starter without building authentication from scratch. Aligns with the lean MVP principle.

### Alternative If This Fails
Migrate schema to Neon or Railway PostgreSQL — both are compatible. Auth would need to be rebuilt without DemoDemo.

### Who Approved
David Dandanell

### Status
- [x] Implemented (schema to be built)

---

## 2026-05-21 — D3: Next.js + React Latest Stable + Vercel

### Decision
Frontend framework is Next.js (App Router) with React latest stable. Deployment platform is Vercel.

### Context
Project requires server-side rendering for dashboard data, API routes for integrations, and mobile-first UI. Next.js provides all of these. Vercel provides native Next.js deployment.

### Options Considered
1. **Next.js + Vercel (selected):** App Router, React Server Components, API routes, edge functions. Pros: all-in-one, operator-confirmed default, Supabase integrates natively. Cons: none at this stage.
2. **Remix + Fly.io:** Pros: similar capabilities. Cons: not the project default, adds unfamiliar tooling.
3. **Vite + separate Express API:** Pros: simpler frontend. Cons: splits frontend and backend into two separate deployments, more complexity.

### Why This Option
Next.js App Router with Vercel is the operator-confirmed default. Provides all required capabilities (SSR, API routes, mobile-first React) in one deployment. No reason to deviate.

### Alternative If This Fails
Migrate to Remix + Fly.io. Compatible with Supabase. Requires rebuild but not a fundamental architecture change.

### Who Approved
David Dandanell

### Status
- [x] Implemented (scaffold pending)

---

## 2026-05-21 — D4: DeepSeek + Exa as External Intelligence Layer

### Decision
The AI recommendation layer uses DeepSeek for reasoning and Exa for external web intelligence. Supporting intelligence APIs: Firecrawl, Tavily, SerpAPI, Jina.

### Context
The dashboard requires an AI layer that can: (a) reason over project context and connected data to produce next-action recommendations, and (b) gather external intelligence (competitor data, market signals, search trends) from the web.

### Options Considered
1. **DeepSeek + Exa (selected):** DeepSeek for cost-effective AI reasoning. Exa for neural web search and intelligence gathering. Supporting APIs for specialized scraping/search tasks. Pros: operator-confirmed, cost-controlled, purpose-built for research and reasoning.
2. **OpenAI + Perplexity:** Pros: familiar APIs. Cons: higher cost, not operator-selected.
3. **Claude + Exa:** Pros: strong reasoning. Cons: not operator-confirmed default.

### Why This Option
Operator explicitly confirmed DeepSeek and Exa in the humans documentation. Supporting intelligence APIs (Firecrawl, Tavily, SerpAPI, Jina) are all listed in `.env.example` as planned integrations.

### Alternative If This Fails
Switch reasoning layer to OpenAI or Claude if DeepSeek API is unavailable or underperforms. Exa can be supplemented with SerpAPI or Tavily for search.

### Who Approved
David Dandanell

### Status
- [ ] In progress (API keys required from operator)

---

## 2026-05-21 — D5: Confidence Labels Enforced on Every Claim

### Decision
Every claim, recommendation, data point, and research finding in the system must carry a confidence label: UNVERIFIED / PARTIALLY_CONFIRMED / CONFIRMED / CONTRADICTED / OUTDATED. No exceptions.

### Context
The core problem this project solves is scattered, unverified business data being treated as fact. The dashboard must not replicate the same problem at a higher level of abstraction. Confidence labels are the mechanism that prevents this.

### Options Considered
1. **Confidence labels on every claim (selected):** Non-negotiable. Operator stated explicitly in non-negotiables. Pros: prevents bad decisions from unverified data, builds trust, differentiates from generic dashboards. Cons: adds overhead to every data entry.
2. **Labels only on uncertain data:** Rejected. Creates inconsistency — users cannot trust unlabeled data either.
3. **No labels:** Rejected. Violates the core non-negotiable and the brand voice.

### Why This Option
This is a non-negotiable stated explicitly by the operator. It is the mechanism that makes the dashboard trustworthy and different from alternatives.

### Alternative If This Fails
N/A — this rule has no alternative. If a claim cannot be labeled, it cannot appear in the dashboard.

### Who Approved
David Dandanell

### Status
- [x] Implemented (enforced in quality standards, decision rules, brand voice, and risk rules)

---

## Template for Future Decisions

Copy this for each significant decision:

```markdown
## [Date] — [Decision Title]

### Decision
[What did you decide?]

### Context
[Why did you need to decide?]

### Options Considered
1. Option A: [Description, pros, cons]
2. Option B: [Description, pros, cons]

### Why This Option
[What made this the best choice?]

### Alternative If This Fails
[What's your backup plan?]

### Who Approved
[Name, role]

### Status
- Implementation status
```

---

## Important Notes

- Record decisions as they are made, not weeks later
- Include the reasoning (future-you will thank you)
- Link to related architecture or changelog entries
- If a decision is later revised, note it and explain why
