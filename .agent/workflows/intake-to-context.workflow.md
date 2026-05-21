# Intake To Context Workflow

Use this workflow when the user says: `Start: Scan humans documentation and build full setup.`

---

## Input
- `/HUMANS-DOCUMENTATION-TO-OUR-AI.md`
- `/screenshots/README.md`
- `/screenshots/system/`
- `/screenshots/frontend/`

## Output
- Filled project-specific sections in `/context/`
- Updated `/docs/architecture.md`, `/docs/tracking.md`, `/docs/changelog.md`, `/docs/todo.md`

## Guardrails
- Do not leave project folder boundary.
- Do not overwrite core principle rules unless explicitly requested.
- Fill execution details and project facts only.

## Steps
1. Read `HUMANS-DOCUMENTATION-TO-OUR-AI.md`.
2. Read `screenshots/README.md` and scan `screenshots/system/` + `screenshots/frontend/`.
3. Validate missing fields and list blockers.
4. Fill all relevant context files with available facts.
5. Initialize `docs/tracking.md` with owner-tagged tasks.
6. Align project mode (`with-database` or `without-database`) across docs.
7. If with-database, apply Supabase + DemoDemo defaults.
8. Ensure SEO structure sections include pillar + linking plan.
9. Add changelog entry describing generated setup.
10. Return summary: filled files, open gaps, next action.

## Validation (Second Pass)
- Re-read each filled file for consistency.
- Confirm no contradiction with decision rules.
- Confirm startup index paths are valid.
