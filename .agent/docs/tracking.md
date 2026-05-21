# Project Tracking

Single source of truth for execution status across agents.

## Scope
- Track project scope items and tasks.
- Track owner per task/tag.
- Track current state so blocked work is visible.

## Status Legend
- `todo` - ready but not started
- `in-progress` - actively worked
- `blocked` - waiting on dependency
- `review` - done, waiting for approval
- `done` - completed and validated

## Task Board

| ID | Task | Owner Agent | Status | Priority | Dependencies | Last Update | Notes |
|----|------|-------------|--------|----------|--------------|-------------|-------|
| T-001 | Create project folder structure, context files, workflows, knowledge-center files, tracking file, changelog, and decision log | project-manager | done | High | None | 2026-05-21 | Completed via intake scan |
| T-002 | Build first dashboard MVP with connected-source cards, area progress percentages, confidence labels, missing-info count, and next-action panel | frontend-expert + backend-expert | todo | High | T-003, T-004 | 2026-05-21 | Requires scaffold first |
| T-003 | Set up external-intelligence logging and API placeholder configuration in `.env.example` without exposing real secrets | backend-expert | done | High | None | 2026-05-21 | `.env.example` already populated with all keys |
| T-004 | Scaffold Next.js + Supabase project under repo root | backend-expert | todo | High | None | 2026-05-21 | Operator must confirm domain/project name first |
| T-005 | Create Supabase schema for entities listed in `docs/architecture.md` | database-expert | todo | High | T-004 | 2026-05-21 | 21 tables defined in architecture |
| T-006 | Implement connected-source status cards in dashboard | frontend-expert | todo | High | T-004, T-005 | 2026-05-21 | Show: connected/disconnected/error per source |
| T-007 | Implement area progress + confidence cards in dashboard | frontend-expert | todo | High | T-004, T-005 | 2026-05-21 | Per area: progress %, confidence, missing-info, next action |
| T-008 | Wire `knowledge-center/external-intelligence-log.md` ingestion into dashboard | backend-expert | todo | Medium | T-004 | 2026-05-21 | Read markdown, parse entries, display in Knowledge Center page |
| T-009 | Wire DeepSeek + Exa recommendation endpoint | backend-expert + Intelligence Analyst | todo | Medium | T-004, T-008 | 2026-05-21 | Requires real API keys in `.agent/.env` |
| T-010 | Add Google Ads / GA4 / Search Console integration stubs | backend-expert | todo | Medium | T-004 | 2026-05-21 | Stubs only — real data requires operator to provide keys |
| T-011 | Add call tracking / WhatsApp / Telegram integration stubs | backend-expert | todo | Medium | T-004 | 2026-05-21 | Stubs only — real data requires operator to provide keys |
| T-012 | Operator provides real API keys to `.agent/.env` | David Dandanell (operator) | blocked | High | None | 2026-05-21 | Blocked: waiting for operator to fill in keys |
| T-013 | Operator provides screenshots for `screenshots/frontend/` | David Dandanell (operator) | blocked | Medium | None | 2026-05-21 | No visual references provided yet |
| T-014 | Operator confirms pricing model for client-facing version | David Dandanell (operator) | blocked | Low | None | 2026-05-21 | Not required for MVP |
| T-015 | Operator approves architecture document | David Dandanell (operator) | todo | High | None | 2026-05-21 | See `docs/architecture.md` |

## Decision Escalation
Use explicit approval (`yes/no`) only for big changes:
- architecture rewrites
- framework change
- data model or auth model change
- production risk change
- cost-changing infra decisions

All other decisions should be made by the lead agent and logged.
