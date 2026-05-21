# Trigger Matrix

Standard triggers for every project.

| Trigger | Action | Owner | Output | Prompt Source |
|---------|--------|-------|--------|---------------|
| New project initialized | Create baseline task list in `docs/tracking.md` | project-manager | Task board seeded | `hooks/agent-prompts.md` Startup Trigger Prompt |
| New task created | Assign owner role based on task type | project-manager | Owner set and status `todo` | `hooks/agent-prompts.md` Startup Trigger Prompt |
| Task started | Move status to `in-progress` | owner agent | Updated tracking row | `hooks/agent-prompts.md` Escalation Trigger Prompt |
| Code changed | Run validation pass (tests/lint/manual checks) | frontend/backend/database-expert | Validation notes | `hooks/agent-prompts.md` Escalation Trigger Prompt |
| Content changed | Run clarity + voice + SEO review | copywriter + serial-expert | Review notes | `hooks/agent-prompts.md` Escalation Trigger Prompt |
| UI changed | Check `screenshots/system/` and `screenshots/frontend/` alignment | frontend-expert | Visual match report | `hooks/agent-prompts.md` UI Trigger Prompt |
| External intelligence requested | Use Deepsea/Exa and log structured output in knowledge center | serial-expert + project-manager | Updated `knowledge-center/external-intelligence-log.md` | `hooks/agent-prompts.md` External Intelligence Trigger Prompt |
| Architecture-impacting change detected | Escalate for explicit yes/no | lead agent | Approval decision logged | `hooks/agent-prompts.md` Escalation Trigger Prompt |
| Task completed | Double-check: implementation + validation | owner agent | Status moved to `review`/`done` | `hooks/agent-prompts.md` Escalation Trigger Prompt |
| Release candidate | Confirm changelog + docs + tracking updated | project-manager | Ready-to-release state | `hooks/agent-prompts.md` Startup Trigger Prompt |

## Double Validation Rule
Every completed task requires two passes:
1. Work pass (implementation).
2. Validation pass (verification).
