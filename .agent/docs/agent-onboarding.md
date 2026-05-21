# Agent Onboarding Map

Use this map to get up to speed without repeating instructions.

## Read Order (When User Says Start)
1. `/HUMANS-DOCUMENTATION-TO-OUR-AI.md`
2. `/screenshots/README.md` then scan `/screenshots/system/` and `/screenshots/frontend/`
3. `/README.md`
4. `/docs/operating-system-14-modules.md`
5. `/context/00-router-map.md`
6. Relevant `/context/*.md` files for the task
7. `/workflows/intake-to-context.workflow.md` and `/workflows/project-phases.workflow.md`
8. Relevant `/workflows/*.workflow.md` files
9. `/agents/role-map.md` and `/agents/handoff-protocol.md`
10. Relevant `/skills/*/SKILL.md` files
11. `/hooks/trigger-matrix.md` and `/hooks/decision-thresholds.md`
12. `/hooks/agent-prompts.md`

## Operational Locations
- Tracking board: `/docs/tracking.md`
- Phase marker: `/docs/phase-state.md`
- Backlog / blockers: `/docs/todo.md`
- Change log: `/docs/changelog.md`
- Architecture: `/docs/architecture.md`
- Major decisions: `/docs/decisions.md`
- Screenshot references: `/screenshots/system/` and `/screenshots/frontend/`
- Production images: `/assets/images/`
- Environment keys: `/.env` (template: `/.env.example`)
- External intelligence log: `/knowledge-center/external-intelligence-log.md`

## Working Rules
- Stay inside this project folder.
- Always execute with two passes: implementation then validation.
- Escalate only major decisions for explicit yes/no.
- Keep docs updated as work progresses.
