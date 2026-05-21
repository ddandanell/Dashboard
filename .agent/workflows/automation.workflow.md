# Automation Workflow

Event-driven workflow for agent-led execution with controlled escalation.

---

## Before Execution

Read:
- `/hooks/trigger-matrix.md`
- `/hooks/decision-thresholds.md`
- `/docs/tracking.md`
- `/context/05-decision-rules.md`

---

## Flow

### 1. Initialize
- [ ] Create or refresh `docs/tracking.md` task rows.
- [ ] Assign owner agent for each task.
- [ ] Mark only one task per owner as `in-progress` unless parallelization is required.

### 2. Execute
- [ ] Owner agent implements task output.
- [ ] Owner agent updates status and notes in tracking.
- [ ] For UI work, check references in `screenshots/system/` and `screenshots/frontend/`.

### 3. Validate (Mandatory Second Pass)
- [ ] Re-check the completed work separately from implementation.
- [ ] Run tests/reviews/checklists based on task type.
- [ ] Update status to `review` or `done` only after validation.

### 4. Escalate If Needed
- [ ] If decision crosses thresholds, ask for explicit yes/no.
- [ ] Log the decision in `docs/decisions.md`.

### 5. Close Loop
- [ ] Update `docs/changelog.md`.
- [ ] Update `docs/architecture.md` if system structure changed.
- [ ] Confirm tracking reflects current truth.

---

## Rules

- Agent leads decisions by default.
- Human approval is required only for major changes.
- Do not create new implementation paths after repeated failures without first cleaning up old attempts.
