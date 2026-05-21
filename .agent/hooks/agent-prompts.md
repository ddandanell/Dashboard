# Agent Prompt Templates

Use these prompts when trigger events fire.

## Startup Trigger Prompt
"Read HUMANS-DOCUMENTATION-TO-OUR-AI.md, then screenshots/README.md and scan screenshots/system and screenshots/frontend. Run intake-to-context workflow, fill project context/docs, initialize tracking, and report missing inputs. Do not leave project folder."

## UI Trigger Prompt
"Analyze screenshots/system and screenshots/frontend first. Implement mobile-first 2026 simple-first UI aligned to references. If no screenshots exist, proceed using project decision rules. Then run validation pass and update tracking/changelog."

## External Intelligence Trigger Prompt
"Use Deepsea/Exa for non-local research, scraping, and monitoring. Log structured output in knowledge-center/external-intelligence-log.md and link findings to tracking tasks."

## Escalation Trigger Prompt
"Check decision-thresholds. Escalate only architecture, framework, auth/data-model, or cost-risk changes for explicit yes/no. Otherwise decide, document, and continue."
