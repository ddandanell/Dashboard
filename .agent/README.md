# Project Template

## ⚠️ CRITICAL: PROJECT BOUNDARY LOCK

**This project operates within a strict boundary. All work, all context, all decisions, and all resources live ONLY in this folder and its subfolders.**

- Do not reference external projects
- Do not import from sibling directories  
- Do not link to shared systems without explicit approval in `/context/01-project-brief.md`
- Do not assume context from other projects
- Do not bypass this structure to "save time"

**Everything you need is in this folder. Everything you create stays in this folder.**

---

## Project Structure

Before you start work on this project, fill out EVERY marked section in the files below, in order.

### Step 0: Select Project Mode
- **With database** — use Supabase and DemoDemo login defaults
- **Without database** — no database/auth layer unless scope changes
- Record mode in `/context/01-project-brief.md`

### Intake File (Fill Once)
- **File:** `/HUMANS-DOCUMENTATION-TO-OUR-AI.md`
- **Purpose:** one file for the human to fill; agent uses it to populate the rest.

### Step 1: Define the Project (READ FIRST)
**Start here.** Read this file completely before you touch anything else.
- **File:** `/context/00-router-map.md`
- **Why:** Shows you exactly what needs to be filled out and in what order

### Step 2: Project Facts (FILL THESE FIRST)
Fill these out completely before any work begins:

1. **Project Brief** — `/context/01-project-brief.md`
   - What is this? Why does it exist? What must it accomplish?
   
2. **Operator Profile** — `/context/02-operator-profile.md`
   - How do you work? What are your defaults? When should I ask vs. decide?
   
3. **Audience Profile** — `/context/03-audience-profile.md`
   - Who is this for? What do they care about? How do they think?
   
4. **Brand Voice & Style** — `/context/04-brand-voice-style.md`
   - How should this project communicate? Show examples.
   
5. **Decision Rules** — `/context/05-decision-rules.md`
   - When you prioritize X over Y, what's the rule? When do you say no?
   
6. **Performance Patterns** — `/context/06-performance-patterns.md`
   - What has worked before? What failed? Why?

### Step 3: Standards (REVIEW, CUSTOMIZE)

7. **Quality Standards** — `/context/07-quality-standards.md`
   - What does "done" mean? How do you test it?
   
8. **Risk & Safety Rules** — `/context/08-risk-and-safety-rules.md`
   - What could break this? What's off-limits?
   
9. **Tools & Access** — `/context/09-tools-and-access.md`
   - What tools will you use? What APIs? What credentials?
   
10. **Glossary** — `/context/10-glossary.md`
    - Define project-specific terms so there's no confusion

### Step 4: How You Work (CUSTOMIZE)

- **AGENTS.md** — How AI agents operate in this project
- **agents/** — Role ownership and handoff protocol
- **Workflows** folder — Repeatable procedures for each type of work
- **Skills** folder — Specialist knowledge modules
- **Hooks** folder — Trigger matrix and decision thresholds for automation
- **Hook prompts** — `/hooks/agent-prompts.md` for trigger-specific agent prompts
- **Screenshots** — `/screenshots/` for target UI inspiration and references
- **Images folder** — `/assets/images/` for centralized image storage
- **Environment file** — `/.env` for API keys and secrets (never commit real values)
- **Knowledge center** — `/knowledge-center/` for structured external intelligence logs

### Step 5: Build Log (START HERE, GROW AS YOU GO)

- **Architecture** — `/docs/architecture.md` — What you built and how it works
- **Decisions** — `/docs/decisions.md` — Why you made each big choice
- **Changelog** — `/docs/changelog.md` — What changed and when
- **Todo** — `/docs/todo.md` — What's next, what's blocked, what's waiting
- **Tracking** — `/docs/tracking.md` — Task ownership, status, blockers, and handoffs
- **Phase State** — `/docs/phase-state.md` — Current page (setup/execution/optimization)
- **Homework Checklist** — `/docs/homework-checklist.md` — Clear operator checklist
- **Operating System** — `/docs/operating-system-14-modules.md` — Layered architecture model
- **Human Understanding** — `/docs/human-understanding.md` — Human-readable system overview

---

## Before You Start Work

You are NOT ready to start until:

- [ ] All 10 context files are filled out completely (not 90%, not "mostly" — completely)
- [ ] You have read `/context/00-router-map.md` and understand every link
- [ ] You have customized `/context/04-brand-voice-style.md` with real examples from your brand
- [ ] You have filled `/context/05-decision-rules.md` with YOUR actual rules, not generic ones
- [ ] You have filled `/context/06-performance-patterns.md` with data and evidence from your business
- [ ] Someone has reviewed the entire context to ensure it is accurate
- [ ] You have an up-to-date `/docs/architecture.md` or understand you are building from zero
- [ ] `/docs/tracking.md` exists and task ownership is defined
- [ ] `/hooks/trigger-matrix.md` and `/hooks/decision-thresholds.md` are reviewed
- [ ] UI reference screenshots are stored in `/screenshots/system/` and `/screenshots/frontend/` when visual guidance is needed

**You will save 10 hours later by spending 2 hours now getting this right.**

---

## How to Use This Project

### When Starting Work

1. Read `/HUMANS-DOCUMENTATION-TO-OUR-AI.md`
2. Read `/screenshots/README.md` and scan `/screenshots/system/` + `/screenshots/frontend/`
3. Read `/README.md`
4. Read `/docs/agent-onboarding.md`
5. Open `/context/00-router-map.md` — it tells you what to read for your task
6. Load ONLY the context files relevant to that task (not all 10 every time)
7. Load the relevant workflow from `/workflows/`
8. Load trigger ownership rules from `/hooks/`
9. Load trigger prompts from `/hooks/agent-prompts.md`
9. Load `/workflows/project-phases.workflow.md` to identify active page
10. Load any specialist skill from `/skills/` if needed
11. Update `/docs/tracking.md` before and after execution
12. Go. Do not stop to invent context.

### When Making Decisions

1. Check `/context/05-decision-rules.md` — what's the rule?
2. If there is no rule, what does `/context/01-project-brief.md` say?
3. If still unclear, ask (do not guess)

### When You Are Done

1. Update `/docs/changelog.md` with exactly what changed
2. Update `/docs/architecture.md` if the structure changed
3. Update `/docs/decisions.md` if you made a big choice
4. Update `/docs/todo.md` with what is next
5. Update `/docs/tracking.md` with owner + status + blockers

---

## Project Size Variants

### Small Project (Landing page, micro-site, one-time deliverable)
Use all structure — just keep context files shorter and workflows simpler.

### Medium Project (Website, SaaS MVP, content system)
Use full structure. Context and workflows are more detailed.

### Large Project (Platform, system, multi-team)
Use full structure plus add:
- `/architecture` folder for subsystem detail
- `/standards` folder for coding/design standards
- `/integrations` folder for external system mappings

---

## Do Not Skip This

The structure exists because:

- **Project boundary** — you stay focused, not lost in 10 open projects
- **Context loading** — agents load only what they need, not everything
- **Consistency** — every project follows the same pattern
- **Speed** — you spend less time explaining, more time building
- **Reuse** — you can copy this structure into the next project in 30 seconds

**It is not overhead. It is acceleration.**

---

## Standard Technical Defaults

- Git hosting and workflow: GitHub
- Deployment: Vercel
- Frontend framework: latest stable React ecosystem for project scope
- Database mode:
   - `with-database`: Supabase by default
   - `without-database`: no DB/auth layer
- Auth/login starter identity when auth is needed: DemoDemo
- Multi-login projects should isolate logins by subdomain
- SEO is baseline for all projects: use pillar + internal linking structure even on small sites
- External intelligence APIs: Deepsea + Exa (configured via `/.env`)
- External research output location: `/knowledge-center/external-intelligence-log.md`

These defaults apply unless project-specific decision rules override them.

---

## Core Operating Rules

- Never leave the project folder boundary.
- Always run two passes: implementation pass and validation pass.
- Keep one chosen framework per project; do not switch midstream without approval.
- Keep all project images in `/assets/images/`.
- Keep empty/new files in correct folders and linked in docs when relevant.
- Always document why changes were made and keep docs current.
- If repeated attempts fail, clean up existing path before proposing a new build path.

## Core Principles

- Decide based on the main goal, not short-term convenience.
- Treat data structure and tagging as long-term leverage.
- Documentation quality is as important as implementation quality.
- Build simple first, validate UX first, then expand functionality.

---

## Next Step

For manual setup: open `/context/00-router-map.md` and fill it in order.

For single-file setup: fill `/HUMANS-DOCUMENTATION-TO-OUR-AI.md`, then run:

`Start: Scan humans documentation and build full setup.`
