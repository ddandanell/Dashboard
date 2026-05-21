# Skills

Specialist knowledge modules that agents load on demand when needed.

Each skill is a folder with a SKILL.md file that describes:
- When to use this skill
- What inputs it needs
- Step-by-step process
- Examples
- References and templates

---

## Available Skills

Create folders here as needed:

```
skills/
├── frontend-expert/
│   └── SKILL.md
├── backend-expert/
│   └── SKILL.md
├── database-expert/
│   └── SKILL.md
├── agency-operator/
│   └── SKILL.md
├── copywriter/
│   └── SKILL.md
├── serial-expert/
│   └── SKILL.md
└── project-manager/
    └── SKILL.md
```

These are the default operational skills for new projects.

---

## How to Create a Skill

1. Create a folder with a clear name (e.g., `audio-creation`)
2. Add a `SKILL.md` file
3. Add `references/` folder with documentation or links
4. Add `templates/` folder with example outputs or templates
5. Link from the relevant workflow file

For this template, keep `project-manager` as the routing owner for tracking and handoffs.

---

## Example Skill Structure

### SKILL.md
Should contain:
- Skill name and description
- When to use this skill
- Required inputs
- Step-by-step process
- Quality checklist
- Examples
- Common mistakes

### references/
- Links to external documentation
- Industry standards
- Best practices
- Tools and resources

### templates/
- Example outputs
- Starter templates
- Checklists
- Prompts

---

## Using Skills in Workflows

In your workflow files, link to skills like this:

```markdown
For audio creation, load:
- `/skills/serial-expert/SKILL.md`
- `/skills/copywriter/SKILL.md`
```

The agent will then load only that skill when needed.
