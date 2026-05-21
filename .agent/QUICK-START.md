# Quick Start Checklist

Print this. Check it off as you fill out your project context.

---

## Single-File Start Mode (Recommended)

- [ ] Fill `/HUMANS-DOCUMENTATION-TO-OUR-AI.md` first
- [ ] Add screenshots to `/screenshots/system/` and `/screenshots/frontend/` if UI work is expected
- [ ] Run: `Start: Scan humans documentation and build full setup.`
- [ ] Agent follows `/workflows/intake-to-context.workflow.md`
- [ ] Confirm phase in `/docs/phase-state.md` is `page-1-setup`

---

## Pre-Work (Before Any Development)

### Copy Template
- [ ] Copied entire PROJECT-TEMPLATE folder to new project location
- [ ] Renamed folder to project name
- [ ] Opened in editor
- [ ] Selected project mode: `with-database` or `without-database`

### Read Foundation
- [ ] Read HUMANS-DOCUMENTATION-TO-OUR-AI.md
- [ ] Read screenshots/README.md and scan screenshots/system + screenshots/frontend
- [ ] Read README.md completely
- [ ] Read docs/agent-onboarding.md
- [ ] Read AGENTS.md
- [ ] Read agents/README.md and agents/role-map.md
- [ ] Read SETUP.md
- [ ] Read skills/README.md
- [ ] Understood project boundary lock

### Fill Context Files (2–4 hours)

#### Tier 1: Define Project
- [ ] **context/01-project-brief.md** — Project name, type, goal, metrics, status, constraints, non-negotiables
- [ ] **context/02-operator-profile.md** — Your role, how you work, defaults, communication style, biases
- [ ] **context/03-audience-profile.md** — Who is this for? Their pain, goals, objections, proof needed
- [ ] **context/05-decision-rules.md** — Your 5 principles, priority order, when to say no, defaults

#### Tier 2: Define Brand & Data
- [ ] **context/04-brand-voice-style.md** — Voice, tone rules, words to use/avoid, REAL EXAMPLES (most important)
- [ ] **context/06-performance-patterns.md** — What worked, why, patterns to reuse, best hooks, best offers, data

#### Tier 3: Standards & Safety
- [ ] **context/07-quality-standards.md** — Quality bar, review checklist, definition of done, tests
- [ ] **context/08-risk-and-safety-rules.md** — Legal, privacy, brand, technical, financial risks + mitigation
- [ ] **context/09-tools-and-access.md** — Dev tools, APIs, database, credentials location, deployment
- [ ] **context/10-glossary.md** — Project terms, abbreviations, role names

#### Tier 4: Navigation
- [ ] **context/00-router-map.md** — Review and understand where to read for each task type

### Validate
- [ ] All 10 context files are 100% complete (not 90%, not "mostly")
- [ ] Someone else reviewed the context files
- [ ] Got approval to proceed
- [ ] Brand voice examples are REAL (not generic)
- [ ] Decision rules are YOURS (not templates)
- [ ] Performance patterns include DATA (not guesses)

### Initialize Docs
- [ ] **docs/architecture.md** — Started (describe what you are building)
- [ ] **docs/decisions.md** — Created
- [ ] **docs/changelog.md** — Created  
- [ ] **docs/todo.md** — Created
- [ ] **docs/tracking.md** — Created and seeded with owners/tasks

### Initialize Operations
- [ ] Reviewed **hooks/trigger-matrix.md**
- [ ] Reviewed **hooks/decision-thresholds.md**
- [ ] Reviewed **hooks/agent-prompts.md**
- [ ] Reviewed **workflows/project-phases.workflow.md**
- [ ] Added visual references to **screenshots/system/** and **screenshots/frontend/** if UI work is expected
- [ ] Confirmed all project images will be stored under **assets/images/**
- [ ] Filled local secrets in **.env** (using **.env.example** template)
- [ ] Reviewed **knowledge-center/README.md**
- [ ] Reviewed **docs/homework-checklist.md**

---

## First Work Session

- [ ] Read `/context/00-router-map.md` to find which files to read
- [ ] Load ONLY relevant context files (not all 10)
- [ ] Load relevant workflow file (e.g., `/workflows/code.workflow.md`)
- [ ] Load automation workflow (`/workflows/automation.workflow.md`) for ownership and escalation rules
- [ ] Implement with context
- [ ] Update `/docs/tracking.md` (owner + status + blockers)
- [ ] Update `/docs/changelog.md` when done

---

## Ongoing

### After Each Session
- [ ] Updated `/docs/changelog.md` with what changed and why
- [ ] Updated `/docs/tracking.md` with current task state
- [ ] Committed changes to git

### Monthly
- [ ] Reviewed `/docs/todo.md` — still relevant?
- [ ] Reviewed `/context/06-performance-patterns.md` — any new patterns?
- [ ] Updated `/docs/architecture.md` if structure changed

### After Big Decisions
- [ ] Documented in `/docs/decisions.md` (what, why, alternatives, who approved)

---

## Time Investment

| Phase | Effort | Payoff |
|-------|--------|--------|
| Fill context files | 2–4 hours | Saves 10+ hours later |
| Review context | 1 hour | Catches errors early |
| Work with proper context | Normal | 30% faster execution |
| **Total upfront** | **3–5 hours** | **10+ hours saved** |

**It is worth it.**

---

## Do Not Skip

These steps exist because they work:

✅ Project boundary lock — keeps you focused
✅ Context files — prevent guessing
✅ Router map — find the right info fast
✅ Workflows — repeatable quality
✅ Documentation — remember why you made choices
✅ Quality standards — finish faster with fewer revisions
✅ Hooks + tracking — automatic movement with clear ownership

Skipping any of these will cost you time later.

---

## You Are Ready When

- [x] All 10 context files are filled out
- [x] Someone reviewed them
- [x] You understand the project boundary
- [x] You have read AGENTS.md
- [x] You have REAL examples in brand voice file
- [x] You have DATA in performance patterns file
- [x] You have hooks + tracking configured for automatic movement

**Go build.**
