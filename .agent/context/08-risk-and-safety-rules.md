# Risk & Safety Rules

What could break this project? What is off-limits?

---

## Legal Risks

What legal issues could damage this project?

- Risk 1: Scraping or accessing data sources against their terms of service — legal and platform risk.
- Risk 2: Exposing private client data in dashboard output, logs, screenshots, or reports.
- Risk 3: Presenting unverified market data, prices, legal rules, or API status as confirmed — potential misrepresentation.

**Mitigation:** Never scrape without confirming ToS compliance. Never expose client data outside protected views. Every unverified claim must be labeled UNVERIFIED before output.

---

## Privacy & Security Risks

What could expose user data or violate privacy?

- Risk 1: API keys or secrets committed to GitHub in any file, including docs, logs, or screenshots.
- Risk 2: Private client lead or sales data exposed in shared dashboard views or public reports.
- Risk 3: `.env` file accidentally committed — would expose all integration credentials.

**Mitigation:** `.env` is gitignored. Only `.env.example` with blank values is tracked. All dashboard views must separate public and private data layers. Credentials live only in `.agent/.env`. Regular check: no secrets in any tracked file.

---

## Brand Risks

What could damage your brand reputation?

- Risk 1: Presenting fabricated analytics, leads, prices, or market data as real — destroys trust permanently.
- Risk 2: Dashboard showing "confirmed" data that is actually unverified — creates bad decisions downstream.
- Risk 3: Publishing hype-language or fake certainty in any user-facing surface.

**Mitigation:** Confidence labels are non-negotiable on every claim. Brand voice is serious, direct, data-driven. No hype. No fake certainty. All claims must pass the quality checklist before output.

---

## Technical Risks

What could break the system?

- Risk 1: API keys not set — integrations silently fail and show no data, which could be mistaken for real zero values.
- Risk 2: Supabase schema mismatch — dashboard entities do not map to DB tables, causing display errors.
- Risk 3: External API rate limits hit during monitoring — knowledge-center logging stops without warning.

**Mitigation:** Connected-source cards must show explicit connection status (connected / disconnected / error). Schema must be documented and version-controlled via Supabase migrations. Rate limit errors must be logged to knowledge center with an OUTDATED or UNVERIFIED status flag.

---

## Financial Risks

What could cost you money?

- Risk 1: External AI API (DeepSeek, Exa, Firecrawl, Tavily, SerpAPI) costs accumulating uncontrolled during testing.
- Risk 2: Google Ads API misuse causing unintended spend changes.
- Risk 3: Vercel usage exceeding free tier during heavy dev cycles.

**Mitigation:** Keep external API usage controlled during testing. No production write operations to Google Ads without explicit operator approval. Monitor Vercel usage. Log all external API calls to knowledge center.

---

## Reputational Risks

What could make you look bad publicly?

- Risk 1: Client-facing dashboard showing unverified data as confirmed fact.
- Risk 2: Any credential or key appearing in a screenshot, report, or shared doc.
- Risk 3: System showing "no data" silently when a source is disconnected — operator assumes system is working when it is not.

**Mitigation:** Dashboard must always show explicit source status. Disconnected sources must be clearly flagged, not hidden. No credentials in any shareable output.

---

## Absolute Rules (Never Do This)

These are non-negotiable:

1. ❌ Never commit API keys, secrets, or credentials in any tracked file.
2. ❌ Never expose private client data in logs, screenshots, shared views, or public reports.
3. ❌ Never present unverified research, analytics, leads, prices, or market data as confirmed.
4. ❌ Never scrape a source that prohibits scraping in its terms of service.
5. ❌ Never fabricate data — not analytics, not leads, not prices, not market signals, not API status.
6. ❌ `Never operate outside the project folder boundary.`
7. ❌ `Never abandon a broken approach and rebuild elsewhere without first cleaning the old implementation path.`
8. ❌ Never show "confirmed" on a dashboard claim that has not been verified against a live connected source.

---

## Safety Protocols

What should happen if a risk materializes?

### If a Secret Is Accidentally Committed
Immediately notify David Dandanell. Rotate the exposed key. Remove from git history. Check all downstream systems that used the key.

### If the System Goes Down
Identify the broken source or service. Mark affected dashboard areas as UNVERIFIED or DISCONNECTED. Log the incident to knowledge-center. Restore and validate before removing the status flag.

### If Unverified Data Is Published as Confirmed
Stop. Correct the confidence label immediately. Log the error. Notify the operator. Do not continue publishing until the label discipline is restored.

### If a Major Bug Is Found in Production
Flag affected data as potentially OUTDATED or CONTRADICTED. Roll back if possible. Fix and validate before re-deploying.

---

## Risk Owners

Who is responsible for managing each type of risk?

| Risk Type | Owner | Contact |
|-----------|-------|---------|
| Legal | David Dandanell | TBD — pending operator confirmation |
| Security | David Dandanell | TBD — pending operator confirmation |
| Brand | David Dandanell | TBD — pending operator confirmation |
| Technical | Lead Agent + David Dandanell | TBD — pending operator confirmation |
| Financial | David Dandanell | TBD — pending operator confirmation |

---

## Regular Reviews

How often do you audit risks?

- Security audit: After each phase transition. Owner: David Dandanell.
- Compliance review: Before any client-facing deployment.
- Incident postmortem: Within 24 hours of any incident.
- Risk assessment: At each phase transition — Setup → Execution → Optimization.
