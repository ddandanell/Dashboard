# External Intelligence Log

Structured reporting for all data pulled from DeepSeek, Exa, or other external sources. Every research action must create or update one entry here.

---

## Purpose

This log is the project's external memory. When an AI agent researches competitor strategies, market data, search trends, platform updates, or any other external intelligence, the findings are recorded here in a structured format. This prevents repeating the same research, makes findings auditable, and ensures every claim is traced back to a source.

---

## Entry Template

Copy this block for each new research entry:

```
### [YYYY-MM-DD] — [Topic or Research Question]

- Date: [YYYY-MM-DD]
- Source tool: [DeepSeek | Exa | Firecrawl | Tavily | SerpAPI | Jina | Manual]
- Source URL or reference: [URL, API endpoint, or "manual input"]
- Trigger: [What event or task requested this research?]
- Objective: [What specific question or problem did this research answer?]
- Query or scope: [Exact search query, URL scraped, or topic monitored]
- Extracted facts:
  1. [Fact with source]
  2. [Fact with source]
  3. [Fact with source]
- Confidence status: [UNVERIFIED | PARTIALLY_CONFIRMED | CONFIRMED | CONTRADICTED | OUTDATED]
- Confidence notes: [Why this confidence level? What would upgrade it?]
- Relevance to project: [How does this affect the Data Control Center?]
- Affected project area: [Which project area or feature does this apply to?]
- Missing information: [What was not found? What gaps remain?]
- Next action: [Concrete next step based on these findings]
- Related task ID: [docs/tracking.md task ID, e.g. T-004]
- Owner: [OPERATOR | STRATEGIST | ANALYST | ENGINEER]
- Raw / Partial / Confirmed / Contradicted / Outdated: [repeat confidence tag here for quick scan]
```

---

## Logging Rules

1. Every external research action creates or updates one entry — no exceptions.
2. Confidence status is mandatory. UNVERIFIED is valid. Unlabeled is not.
3. Source URL or reference is mandatory. "I found it online" is not a valid source.
4. Missing information must be filled — if you found everything, write "None identified."
5. Next action must be concrete — "follow up" is not an action. Name who does what.
6. If a finding contradicts a previous entry, mark the old entry CONTRADICTED and link to the new one.

---

## Entries

*(No entries yet. First entry will be added when the first external intelligence task runs.)*
