# Automation Hooks

This folder defines event-driven automation and decision ownership.

## Goal
- Keep projects moving automatically.
- Ensure decision ownership is explicit.
- Trigger the right role at the right time.

## Files
- `trigger-matrix.md` - event to action mapping
- `decision-thresholds.md` - what needs approval vs auto-decide
- `agent-prompts.md` - prompt templates per trigger

## Operating Rule
Hooks coordinate movement. The lead agent executes by default and escalates only for major changes.

For each trigger, use the matching prompt from `agent-prompts.md`.
