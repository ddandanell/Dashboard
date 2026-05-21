# Todo

What is next? What is blocked? What is waiting?

---

## In Progress

- [x] Scan humans documentation and populate all context + docs files (completed 2026-05-21)

---

## Ready to Start

Priority order — start from the top:

- [ ] **1. Scaffold Next.js + Supabase project** under repo root (`git@github.com:ddandanell/Dashboard.git`). Use App Router. Install `next`, `react`, `@supabase/supabase-js`, `typescript`. Confirm project name and domain with operator before scaffolding. (T-004)
- [ ] **2. Create Supabase schema** for the 21 entities listed in `docs/architecture.md` (projects, data_sources, api_connections, dashboard_metrics, kpis, research_logs, intelligence_sources, competitors, market_signals, sales_signals, leads, customer_segments, recommendations, tasks, decisions, confidence_statuses, missing_info, changelog_entries, users, roles, reports). Write as Supabase migrations. (T-005)
- [ ] **3. Implement connected-source status cards** on the main Control Center Dashboard. Each card shows: source name, status (connected/disconnected/error), last sync timestamp, confidence label. Sources to cover: Google Ads, GA4, Search Console, call tracking, WhatsApp/Telegram, CRM input, External Intelligence. (T-006)
- [ ] **4. Implement area progress + confidence cards** on the main Control Center Dashboard. Each card shows: area name, progress %, confidence label, missing-info count, next action. (T-007)
- [ ] **5. Wire `knowledge-center/external-intelligence-log.md` ingestion** — parse markdown log entries and display them in the Knowledge Center sub-page with filtering by confidence status and project area. (T-008)
- [ ] **6. Wire DeepSeek + Exa recommendation endpoint** — POST `/api/intelligence/research` accepts topic + scope + targetArea, calls Exa for external data, processes via DeepSeek, writes structured entry to knowledge-center log, returns key findings. Requires real API keys. (T-009)
- [ ] **7. Add Google Ads / GA4 / Search Console integration stubs** — API route handlers that read from connected APIs when keys are available, or return DISCONNECTED status when not. (T-010)

---

## Blocked / Waiting

### Real API Keys
- **Status:** Waiting for operator to fill real keys into `.agent/.env`
- **Owner:** David Dandanell
- **Expected:** TBD — pending operator action
- **Severity:** High — blocks all live data integrations (T-012)

### UI Screenshots / Visual References
- **Status:** Waiting for operator to add screenshots to `screenshots/frontend/`
- **Owner:** David Dandanell
- **Expected:** TBD — optional, not blocking MVP logic build
- **Severity:** Medium — affects UI design decisions (T-013)

### Domain / Project Name Confirmation
- **Status:** Waiting for operator to confirm production domain for Vercel deployment
- **Owner:** David Dandanell
- **Expected:** TBD
- **Severity:** Medium — needed before first production deploy

---

## Backlog (Future/Nice to Have)

- [ ] Add call tracking / WhatsApp / Telegram integration stubs (T-011)
- [ ] Add TTL-based caching in Supabase for external API responses
- [ ] Add scheduled intelligence runs (cron via Vercel) to auto-update knowledge-center entries
- [ ] Add subdomain routing for client-facing views (`client.domain.com`)
- [ ] Add billing/subscription features (explicitly out of MVP scope)
- [ ] Add advanced automation (explicitly out of MVP scope until basic dashboard is stable)

---

## Completed Recently

- [x] Project folder structure, context files, workflows, knowledge-center files, tracking file, changelog, and decision log created (2026-05-21)
- [x] `.env.example` populated with all required placeholder keys (2026-05-21)
- [x] All context files populated from humans documentation (2026-05-21)
- [x] Architecture documented in `docs/architecture.md` (2026-05-21)
- [x] Tracking board initialized in `docs/tracking.md` (2026-05-21)
- [x] Decisions logged in `docs/decisions.md` (2026-05-21)
- [x] Phase state set to `page-1-setup` (2026-05-21)

---

## Known Issues

### No Real Data Yet
- **Description:** All integrations are placeholder-only. No real API keys are connected. Dashboard will show DISCONNECTED / UNVERIFIED for all sources until operator provides keys.
- **Impact:** Operator cannot see real data yet.
- **Workaround:** Review architecture and tracking docs. Provide API keys to `.agent/.env`.
- **Priority:** High

---

## Notes

- Update this regularly
- Move completed items to "Completed Recently" section
- For major decisions, link to `/docs/decisions.md`
- For architecture changes, link to `/docs/architecture.md`
