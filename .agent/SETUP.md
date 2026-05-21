# Setup Instructions

How to use this template for a new project.

---

## Step 1: Copy This Folder

Create a new project folder and copy this entire template:

```bash
# Copy the template to your new project
cp -r PROJECT-TEMPLATE /path/to/your/new-project

# Or if you have a specific project folder, copy the contents into it
cp -r PROJECT-TEMPLATE/* /path/to/your/existing-project/
```

---

## Step 2: Fill Out Context Files

Single-file option:
- Fill `HUMANS-DOCUMENTATION-TO-OUR-AI.md`
- Run `Start: Scan humans documentation and build full setup.`
- Agent uses `workflows/intake-to-context.workflow.md`

Read the README.md in order. You need to complete these files before starting any work:

### Router + 10 Fill-Out Context Files (in order)

1. **`context/00-router-map.md`** — Understand where everything goes
2. **`context/01-project-brief.md`** — Define the project
3. **`context/02-operator-profile.md`** — Define how you work
4. **`context/03-audience-profile.md`** — Define who this is for
5. **`context/04-brand-voice-style.md`** — Define how you communicate (INCLUDE REAL EXAMPLES)
6. **`context/05-decision-rules.md`** — Define your rules
7. **`context/06-performance-patterns.md`** — Add data and proven patterns
8. **`context/07-quality-standards.md`** — Define what "done" means
9. **`context/08-risk-and-safety-rules.md`** — Define constraints and risks
10. **`context/09-tools-and-access.md`** — Define tools, stack, and access
11. **`context/10-glossary.md`** — Define project terms

**Estimated time:** 2–4 hours

**Do not skip.** Every section is important.

---

## Step 3: Customize for Your Project

### Select Project Mode
- `with-database` — use Supabase + DemoDemo login defaults
- `without-database` — no DB/auth layer unless scope changes
- Record the mode in `context/01-project-brief.md`

### Customize AGENTS.md
The template is already good. Just review it and make sure it matches your communication style.

### Add Workflows
The template includes `code.workflow.md` and `content.workflow.md`. Add more as needed:
- `seo.workflow.md` — For SEO work
- `audio.workflow.md` — For audio/podcast/voiceover work
- `design.workflow.md` — For design work
- `research.workflow.md` — For research work
- `qa.workflow.md` — For testing

### Create Skills
Add specialist knowledge folders as needed:
- `skills/frontend-expert/`
- `skills/backend-expert/`
- `skills/database-expert/`
- `skills/agency-operator/`
- `skills/copywriter/`
- `skills/serial-expert/`
- `skills/project-manager/`

### Configure Hooks and References
- Review `hooks/trigger-matrix.md`
- Review `hooks/decision-thresholds.md`
- Review `hooks/agent-prompts.md`
- Use `screenshots/system/` and `screenshots/frontend/` for UI target references
- Use `assets/images/` for all project images
- Fill local secrets in `/.env` (template in `/.env.example`)
- Review `knowledge-center/README.md` for external intelligence logging

---

## Step 4: Initialize Docs

Start with these doc files:

- **`docs/architecture.md`** — Describe what you are building
- **`docs/decisions.md`** — Record big choices
- **`docs/changelog.md`** — Log what changed
- **`docs/todo.md`** — Track what is next
- **`docs/tracking.md`** — Track owners, tags, blockers, and status

---

## Step 5: Validate

Before you start work:

- [ ] All 10 context files are filled out completely
- [ ] Someone has reviewed the context files
- [ ] You have read the router-map and understand the structure
- [ ] You have customized the brand voice file with real examples
- [ ] You have filled decision rules with your actual rules
- [ ] You have performance patterns with real data
- [ ] You reviewed hooks and decision thresholds
- [ ] You initialized tracking with owners and first tasks

If any of these are incomplete, do not start work.

---

## Project Size Variants

### Small Project
- Landing page, micro-site, one-time deliverable
- Use the full structure but keep context files concise
- 1–2 context files per person
- 1 workflow file

### Medium Project
- Website, SaaS MVP, content platform
- Use full structure with detailed context
- Multiple people involved
- 3–4 workflow files
- 2–3 specialist skills

### Large Project
- Platform, multi-team system, complex application
- Use full structure with extensive context
- Add `/architecture` folder for detailed subsystems
- Add `/standards` folder for code/design standards
- Add `/integrations` folder for external system mappings
- 5+ workflow files
- 5+ specialist skills

---

## Regular Maintenance

### Each Work Session
- Update `/docs/changelog.md` with what changed
- Commit your changes to git

### Monthly
- Review `/docs/todo.md` — what is still relevant?
- Review `/context/06-performance-patterns.md` — what has changed?
- Update `/docs/architecture.md` if structure changed

### Quarterly
- Full review of all context files
- Update `/context/05-decision-rules.md` if priorities changed
- Review `/docs/decisions.md` — did any decisions turn out wrong?

---

## Using This with AI Agents

### When Starting Work
1. The agent reads this README.md
2. The agent reads AGENTS.md
3. The agent reads the relevant context files (not all 10)
4. The agent reads the relevant workflow file
5. The agent checks `hooks/` trigger and decision ownership rules
6. The agent updates `docs/tracking.md`
7. The agent executes without guessing

### When You Brief the Agent
"Build a landing page for [product]. Use the context in `/context/` folder and the content workflow in `/workflows/`."

The agent now has:
- Project facts from `/context/01-project-brief.md`
- Audience info from `/context/03-audience-profile.md`
- Brand voice from `/context/04-brand-voice-style.md`
- Decision rules from `/context/05-decision-rules.md`
- Best practices from `/context/06-performance-patterns.md`
- Quality standards from `/context/07-quality-standards.md`
- Content process from `/workflows/content.workflow.md`

The agent no longer guesses. It executes.

---

## Folder Locking (IMPORTANT)

⚠️ This project operates within strict boundaries. All work stays in this folder.

- Do not reference external projects
- Do not import from sibling directories
- Do not link to shared systems without approval in `/context/01-project-brief.md`
- Everything you need is here. Everything stays here.

## Standard Stack Defaults

- GitHub for source and collaboration
- Vercel for deployment
- Latest stable React stack for frontend
- Supabase for projects in `with-database` mode
- DemoDemo as the default starter login identity when auth is needed
- Pillar + internal linking SEO structure as a default site architecture rule

See README.md for full context.

---

## Next Steps

1. Copy this template to your new project
2. Fill `HUMANS-DOCUMENTATION-TO-OUR-AI.md` (or fill all context files manually)
3. Get someone to review the generated/filled context
4. Read `docs/agent-onboarding.md` and `AGENTS.md`
5. Start work

**You are ready when all context files are complete.**
