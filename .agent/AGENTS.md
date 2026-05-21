# AGENTS.md — How to Work in This Project

This file controls how AI agents operate inside this project. Read the context files, do not guess.

---

## Purpose

This project operates within strict boundaries (see README.md). All work, all context, all decisions live only in this folder.

Before making decisions:
1. Read `/HUMANS-DOCUMENTATION-TO-OUR-AI.md` first
2. Read `/screenshots/README.md` and scan `/screenshots/system/` + `/screenshots/frontend/`
3. Read the relevant context files (do not read all of them)
4. Check if there is a workflow file for this type of work
5. Check `/hooks/trigger-matrix.md` and `/hooks/decision-thresholds.md`
6. Load `/hooks/agent-prompts.md`
7. Confirm `/.env` contains required keys for external tools
8. Load the specialist skill if needed
9. Execute — do not invent

---

## Operating Rules

1. **Verify before acting** — If facts, prices, tools, laws, APIs, market data, or current information may have changed, verify it first.

2. **Do not invent project facts** — If the answer is not in the project files, say what is missing. Do not guess.

3. **Prefer small, safe, reversible changes** — Make changes you can undo.

4. **Before changing important files, explain the plan** — No surprises.

5. **After changing files, summarize exactly what changed** — Precise, not vague.

6. **Keep outputs direct, practical, and implementation-focused** — Not theoretical.

7. **Preserve existing conventions** — Unless there is a clear reason to change them.

8. **Do not expose secrets, API keys, private data, or credentials** — Never.

9. **Use project-specific decision rules** — Read `/context/05-decision-rules.md` before deciding anything important.

10. **Use project-specific quality standards** — Read `/context/07-quality-standards.md` before finalizing any work.
11. **Never leave project boundary** — Do not reference or operate outside this project folder.
12. **Always run two passes** — implementation pass first, then validation pass.
13. **Track all movement** — Update `/docs/tracking.md` for ownership, status, and blockers.
14. **Escalate only major decisions** — Ask for explicit yes/no only when thresholds require it.

---

## Context Loading Rules

**Load only the files you need for the task.** Do not load all 10 context files every time.

### For Strategy, Positioning, Offers, or Business Logic
Read:
- `/context/01-project-brief.md`
- `/context/03-audience-profile.md`
- `/context/05-decision-rules.md`
- `/context/06-performance-patterns.md`

### For Writing, Copy, Content, Scripts, or Audio
Read:
- `/context/03-audience-profile.md`
- `/context/04-brand-voice-style.md`
- `/context/05-decision-rules.md`
- `/context/06-performance-patterns.md`
- Relevant workflow file from `/workflows/`

### For Coding or Architecture
Read:
- `/context/01-project-brief.md`
- `/context/05-decision-rules.md`
- `/context/09-tools-and-access.md`
- `/docs/architecture.md`
- `/hooks/trigger-matrix.md`
- Relevant workflow file from `/workflows/`

### For SEO or Marketing
Read:
- `/context/03-audience-profile.md`
- `/context/04-brand-voice-style.md`
- `/context/05-decision-rules.md`
- `/context/06-performance-patterns.md`
- `/workflows/seo.workflow.md` (if applicable)

### For Audio Creation
Read:
- `/context/03-audience-profile.md`
- `/context/04-brand-voice-style.md`
- `/context/05-decision-rules.md`
- `/workflows/audio.workflow.md`
- `/skills/serial-expert/SKILL.md`
- `/skills/copywriter/SKILL.md`

### For Quality Control or Testing
Read:
- `/context/07-quality-standards.md`
- `/context/08-risk-and-safety-rules.md`
- `/hooks/decision-thresholds.md`
- Relevant workflow file from `/workflows/`

---

## Execution Process

### Before Execution

1. Identify the task type (strategy, code, content, etc.)
2. Load the minimum relevant context files
3. Check assigned ownership/state in `/docs/tracking.md`
4. State assumptions ONLY if they block execution
5. Create a short plan for complex work (not for trivial tasks)

Startup trigger behavior:
- When user says `Start` and intake file is filled, run `/workflows/intake-to-context.workflow.md`.
- Populate project files from intake content without changing core principle rules.

### During Execution

1. Follow the existing structure
2. Avoid unnecessary rewrites
3. Use exact project terminology (check `/context/10-glossary.md` if unsure)
4. Validate outputs against decision rules and quality standards
5. Keep all project images in `/assets/images/`
6. Check `/screenshots/system/` and `/screenshots/frontend/` for target UI references when UI is involved
7. For external intelligence tasks, write structured output to `/knowledge-center/external-intelligence-log.md`

### After Execution

1. Summarize what you completed
2. List files changed
3. Update `/docs/changelog.md`
4. List any unresolved risks or missing inputs
5. Suggest the next concrete step (only when useful)
6. Update `/docs/tracking.md` with status transitions

---

## Project Standards

All work must be:
- Clear
- Verifiable
- Consistent with the project context
- Easy to maintain
- Built for reuse
- Minimal where possible
- Strong enough for real business use

---

## Never Do This

- ❌ Create fake data unless clearly marked as sample data
- ❌ Overwrite working systems without explaining the risk
- ❌ Add dependencies without a reason
- ❌ Ignore existing documentation
- ❌ Treat generic best practice as more important than project-specific rules
- ❌ Continue if the task depends on missing critical information — ask or mark the gap

---

## When to Ask Questions

Ask ONLY when:
- The missing input changes the decision
- There are two or more materially different paths
- Execution could damage existing work
- Legal, financial, or privacy risk exists

Do not ask for information that is in the project files. Use the files first.

---

## Decision Hierarchy

When you are unsure which rule applies:

1. **Project-specific rule** (`/context/05-decision-rules.md`) — Always wins
2. **Project-specific workflow** (`/workflows/`) — Next priority
3. **Generic best practice** — Last resort

Project rules override generic best practice. Always.

Escalation rule:
- If the change is architecture-level, stack-level, auth/data-model level, or cost-risk level, get explicit approval.
- Otherwise, decide and document.

---

## File Change Protocol

### Small Changes (single file, under 100 lines added/removed)
- Make the change
- Summarize what changed
- Update `/docs/changelog.md`

### Medium Changes (multiple files or significant changes)
- Explain the plan first
- Make the change
- Summarize what changed
- Update `/docs/changelog.md` and `/docs/architecture.md`

### Large Changes (architecture, system design, significant rewrites)
- Explain the plan in detail
- Wait for approval
- Break into phases
- Execute each phase with clear checkpoints
- Update all relevant docs

---

## This Is Not Optional

The context files exist because:
- **They save time** — You do not have to ask "what should I do?"
- **They reduce errors** — You follow project rules, not your default
- **They enable reuse** — Next agent loads the same context and continues consistently
- **They prevent mess** — Everything has a place

Using these files is not overhead. It is acceleration.

Read them. Use them. The project is faster because of them.
