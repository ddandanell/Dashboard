# Quality Standards

What does "done" mean? How do you verify it?

---

## General Quality Bar

Every output from this project must be:

1. Accurate — no made-up data, no guesses, no unlabeled claims.
2. Labeled — every claim carries a confidence status: UNVERIFIED / PARTIALLY_CONFIRMED / CONFIRMED / CONTRADICTED / OUTDATED.
3. Source-visible — every data point must show where it came from (connected API, knowledge-center log entry, or operator input).
4. Useful — it actually solves the stated problem or shows the stated status.
5. Specific — not generic, not template-like, not placeholder content.
6. Consistent — matches the style and standards of the rest of the project.
7. Validated twice — implementation pass and independent validation pass.
8. Documented — rationale and status reflected in project docs.

---

## Review Checklist

Before finalizing ANY work, check these boxes:

- [ ] Does it solve the actual problem/task that was requested?
- [ ] Is anything guessed or assumed without evidence?
- [ ] Are all claims labeled with a confidence status?
- [ ] Is the data source connection visible or logged?
- [ ] Is the structure easy to scan and understand?
- [ ] Does the tone match `/context/04-brand-voice-style.md`?
- [ ] Is there unnecessary complexity that could be removed?
- [ ] Are there hidden risks or edge cases not addressed?
- [ ] Are next steps clear?
- [ ] Can someone else maintain this without asking questions?
- [ ] Does this follow project conventions?
- [ ] Was `/docs/tracking.md` updated with owner and status?
- [ ] Was this reviewed in a second validation pass?

---

## Definition of Done

What counts as "finished" for different types of work?

### For Code
Every component, API route, or integration is done when:
- It passes implementation pass and validation pass.
- No secrets are hardcoded anywhere.
- The connected data source is visible in the dashboard or logged.
- Architecture and changelog updated when relevant.
- Tracking updated.
- Second-pass validation completed.

### For Dashboard Features
A dashboard feature is done when:
- Every claim displayed has a confidence label.
- The data source connection is visible.
- Every project area shows: progress %, confidence status, missing-info list, next action.
- Mobile-first layout tested.

### For Knowledge-Center Entries
A research/intelligence entry is done when it includes ALL of these fields:
- Date
- Source (URL or API name)
- Topic
- Extracted facts
- Confidence status (UNVERIFIED / PARTIALLY_CONFIRMED / CONFIRMED / CONTRADICTED / OUTDATED)
- Relevance to project area
- Affected project area
- Missing information
- Next action
- Raw / partial / confirmed / contradicted / outdated tag

### For Content/Copy
Read aloud without sounding robotic. Zero made-up facts. Confidence label on any claim that is not self-evident. Tone matches brand. CTA or next action is clear.

### For Design/Layout
Mobile-first tested. Works on desktop. Dashboard must feel like a business control center — not a decorative analytics template. Handoff to dev is clear.

### For Strategy/Planning
All assumptions documented with confidence labels. Risks identified. Success metrics defined. Operator sign-off obtained where required.

---

## Testing Requirements

### For Code
- [ ] No console errors in production paths.
- [ ] API integrations return real or clearly mocked data, never fabricated data presented as real.
- [ ] Connected-source status cards show actual connection state.
- [ ] Manual testing in staging before any client-facing deploy.
- [ ] Security review: no secrets in code, no private data exposed.

### For Content
- [ ] Every factual claim has a source or a confidence label.
- [ ] Scanned for tone match against `/context/04-brand-voice-style.md`.
- [ ] No hype language, no fake certainty.

### For Design
- [ ] Tested on mobile (iOS/Android).
- [ ] Tested on desktop (Chrome/Safari).
- [ ] No decorative elements that distract from data status panels.

---

## Unacceptable Quality

What would make you reject work?

- Red flag 1: Hardcoded secrets or credentials anywhere in code, logs, or screenshots.
- Red flag 2: Unverified claims presented as confirmed in the dashboard or any report.
- Red flag 3: Fabricated analytics, leads, prices, market data, legal rules, or API status.
- Red flag 4: Dashboard displaying data without a visible source connection or confidence label.
- Red flag 5: Knowledge-center entry missing required fields (date, source, confidence, next action).

---

## Quality by Type

- Dashboard data panels: Highest bar. Every number must be real or clearly marked as UNVERIFIED.
- Knowledge-center entries: Must follow the full entry template. No shortcuts.
- Code: Must be secure and maintainable. No secrets. No fabricated mock data presented as real.
- Internal documentation: Good enough to be understood by any agent picking this up fresh.

---

## Continuous Improvement

- Feedback channel: Operator review after each significant feature or phase.
- Review frequency: After each tracked task is marked done.
- Learning from failures: Log in `/knowledge-center/external-intelligence-log.md` when a data source connection fails, a confidence assumption is wrong, or a pattern produces unexpected results.
