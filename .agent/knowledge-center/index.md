# Knowledge Index

The Knowledge Center is the project's structured external intelligence repository. It stores research findings, market data, competitor analysis, and platform intelligence gathered by AI tools (DeepSeek and Exa) and manual research.

Everything here is sourced, dated, and labeled with a confidence status. Nothing in the Knowledge Center is treated as fact unless it is CONFIRMED. UNVERIFIED entries are kept to track what was found and what still needs verification.

---

## How Entries Get Added

1. An AI agent (or the operator) triggers a research task — either from `docs/tracking.md` or from an ad-hoc question.
2. The agent uses DeepSeek, Exa, Firecrawl, Tavily, SerpAPI, Jina, or manual research to gather external data.
3. The agent writes a structured entry to `external-intelligence-log.md` using the entry template in that file.
4. Every entry must include: date, source, confidence status, affected project area, missing information, and next action.
5. If a new finding contradicts a previous entry, the old entry is marked CONTRADICTED and the new entry links to it.

No external data is stored anywhere else in the project without a corresponding log entry here.

---

## Files

| File | Purpose | Last Update |
|------|---------|-------------|
| `external-intelligence-log.md` | All external research entries: competitor data, market signals, platform updates, search trends | 2026-05-21 |

---

## Notes

- Add new knowledge files to this index when created.
- Keep the Last Update column current.
- The Knowledge Center is append-only — do not delete old entries, only mark them CONTRADICTED or OUTDATED.
