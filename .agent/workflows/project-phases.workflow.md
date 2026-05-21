# Project Phases Workflow

Defines page/phase transitions:
- Page 1: Build Setup
- Page 2: Start Project Execution
- Page 3: SEO Optimization + New Functions

---

## Page 1: Build Setup

### Objective
Convert human intake into full project setup.

### Inputs
- `HUMANS-DOCUMENTATION-TO-OUR-AI.md`

### Actions
1. Run `workflows/intake-to-context.workflow.md`.
2. Populate context and docs.
3. Initialize tracking with owner-tagged tasks.

### Exit Criteria
- Context complete enough to execute.
- Tracking board initialized.
- Hook matrix and decision thresholds active.

---

## Page 2: Start Project Execution

### Trigger
User confirms setup and says project should start.

### Actions
1. Mark phase in `docs/tracking.md` as `execution`.
2. Archive setup-only placeholders that are no longer needed.
3. Keep governance and core DNA files unchanged.
4. Execute project tasks via tracking ownership.

### Cleanup Rule
Remove or archive setup scaffolding that is not relevant to execution, but never remove:
- rules/principles
- decision thresholds
- tracking history
- architecture and changelog

### Exit Criteria
- "Pass two is finished" confirmed.
- Core execution scope complete and validated.

---

## Page 3: SEO Optimization + New Functions

### Trigger
User confirms: `pass two is finished`.

### Actions
1. Shift active workstream to SEO + optimization + feature growth.
2. Focus metrics: engagement time, click-through, conversion rate, bounce rate.
3. Keep customer profile as optimization anchor.
4. Archive phase-2 temporary artifacts not needed in phase 3.

### Exit Criteria
- SEO structure improved (pillar/cluster/internal links).
- Analytics-informed optimization loop running.
