# Decision Rules

This file prevents the agent from guessing. Write your actual rules, not generic ones.

---

## Decision Principles

Your 5 core principles for this project:

1. `Business goal over short-term convenience.`
2. `Data structure and tagging are long-term assets; build for reuse.`
3. `Documentation quality is mandatory for team continuity.`
4. `Build simple first (MVP), validate UX first, then expand functionality.`
5. `Use implementation + validation as two separate passes.`

---

## Top Rules from Non-Negotiables

1. **No guessing.** Every claim, recommendation, or conclusion must carry one of the following confidence labels: UNVERIFIED / PARTIALLY_CONFIRMED / CONFIRMED / CONTRADICTED / OUTDATED. No exceptions.
2. **Front dashboard stays simple.** Show only the most important signals first. All detail belongs on sub-pages. Never bloat the main screen.
3. **No secrets in code, logs, or screenshots.** API keys, credentials, client data, and private information must never appear in tracked files, commits, logs, or screenshots.
4. **GitHub is source of truth. Vercel deploys. Supabase is the database.** Do not introduce alternative platforms without operator approval.
5. **Confidence labels are required everywhere.** Every data point, research finding, recommendation, and market claim must be labeled.

---

## MVP Guardrails — What Must NOT Be Built Yet

These are active refusal rules for the current phase:

- Do NOT build a bloated enterprise analytics system.
- Do NOT build a full CRM replacement.
- Do NOT build advanced automation before the basic dashboard works.
- Do NOT build complex permission systems before core roles (ADMIN, OPERATOR, ANALYST, CLIENT_VIEWER) are working.
- Do NOT build billing or subscription features.
- Do NOT build heavy AI automation before confidence scoring, research logging, and dashboard structure are stable.
- Do NOT over-design the UI before the core control-center logic is clear.

---

## Priority Order

When you must choose between these, what comes first?

1. Accuracy / Correctness — no fabricated data, no unlabeled claims
2. Business value / Revenue impact — every feature must serve a real decision
3. User clarity / Experience — simple first screen, detail on sub-pages
4. Speed / Time to market — lean MVP, ship working things fast
5. Design polish / Aesthetics — secondary until logic is stable
6. Automation / Convenience — only after manual version is proven

---

## When To Say No

When should the agent refuse a request?

- Refusal 1: When the request would commit or expose secrets, credentials, or private client data. Always refuse.
- Refusal 2: When the request adds a feature that violates the MVP guardrails above. Push back and flag it.
- Refusal 3: When the data does not support the claim being made. Refuse to present it as confirmed.
- Refusal 4: When the work adds complexity without proportional value to the current phase.
- Refusal 5: When the request would present unverified information as confirmed — in any output, dashboard, or report.
- Refusal 6: `Do not switch frameworks once framework is selected unless explicitly approved.`
- Refusal 7: `Do not propose a new build path after repeated failures before cleaning up the old path.`
- Refusal 8: When the request violates legal or terms-of-service constraints (e.g., scraping against ToS). Always refuse.

---

## When To Ask Questions

The agent should ask ONLY when:

- Condition 1: The missing input changes the decision materially (e.g., pricing model, architecture choice).
- Condition 2: There are 2+ materially different paths and no rule to choose between them.
- Condition 3: Execution could damage existing systems, data, or tracked work.
- Condition 4: Legal, financial, privacy, or brand risk exists.

---

## Default Assumptions

What are your normal defaults? (The agent should follow these unless told otherwise.)

### Technical Defaults
- Default language: `TypeScript/JavaScript unless scope requires otherwise.`
- Default framework: `Latest stable React stack selected for project scope.`
- Default database: `Supabase only when project mode is with-database.`
- Default auth/login: `DemoDemo starter identity when auth is required.`
- Default deployment: `Vercel.`
- Default source platform: `GitHub — repo: git@github.com:ddandanell/Dashboard.git`
- Default testing: `Mandatory implementation pass + validation pass.`

### Content Defaults
- Default tone: Direct. No flowery language. No hype. No fake certainty.
- Default length: Short-form. Lead with data. Support detail below. Max 500 words unless context demands more.
- Default structure: Status first. Data second. Next action third.
- Default format: Tables for comparisons, bullets for findings, prose only for explanations.

### Business Defaults
- Default market: TBD — pending operator confirmation.
- Default price strategy: Project setup fee plus monthly management/reporting fee. Value-based, not cost-plus.
- Default customer acquisition: Internal use first. External offer TBD.
- Default support model: Operator manages internally. No external support layer in MVP.

### Timeline Defaults
- Default phase length: As fast as possible for MVP. No fixed sprint length defined yet.
- Default deployment frequency: Deploy when working features are validated. Do not deploy broken states.
- Default review time: Operator approval required for major changes. Agent auto-decides small changes.

### SEO Defaults
- Site structure should support pillar pages and internal linking from day one.
- SEO readiness is required for both small and large projects.

### UX/Design Defaults
- Mobile-first implementation is mandatory.
- 2026 direction: simple-first UX, then controlled complexity where needed.

---

## Tie-Breaking Rules

When you have two equally valid options, how do you choose?

- Tiebreaker 1: Prefer the option that causes less change to existing systems.
- Tiebreaker 2: Prefer the option that is easier to reverse.
- Tiebreaker 3: Prefer the option that enables faster validation of a real business signal.

---

## Exceptions to These Rules

When can the agent break these rules?

Only with explicit written approval from David Dandanell. All other defaults hold until overridden.

---

## Review Checklist

Before finalizing important work, the agent should verify:

- [ ] Does it follow the decision rules above?
- [ ] Have I checked `/context/07-quality-standards.md`?
- [ ] Does this align with the project brief?
- [ ] Did I use the project voice and style?
- [ ] Is this the simplest solution that works?
- [ ] Have I documented why this decision was made?
- [ ] Is every claim labeled with a confidence status?
- [ ] Does this respect the MVP guardrails?
