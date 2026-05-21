# Screenshots

This folder is always checked after human documentation.

## Purpose
- Store screenshot inspiration and target references.
- Use these references when implementing system flows and frontend UI.
- If no screenshots exist, proceed with independent design decisions based on project rules.

## Structure
- `screenshots/system/` - full-system references, flows, dashboards, architecture-level UI patterns.
- `screenshots/frontend/` - page-level and component-level visual references.

## Rules
1. Always check this folder before UI/UX work.
2. Analyze screenshots first, then implement.
3. If empty, continue with project defaults.
4. Use clear filenames, for example: `home-mobile-v1.png`, `onboarding-flow-v2.jpg`.
5. Keep only current references; remove outdated files during phase transitions.

## Trigger Requirement
When user says "Start" and intake is complete:
1. Read `HUMANS-DOCUMENTATION-TO-OUR-AI.md`.
2. Read this `screenshots/README.md`.
3. Scan `screenshots/system/` and `screenshots/frontend/`.
4. Then continue startup read order.
