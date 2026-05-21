# Code Workflow

Repeatable process for building, testing, and deploying code.

---

## Before You Code

Read:
- `/context/01-project-brief.md` — What are you building?
- `/context/05-decision-rules.md` — What are your technical rules?
- `/context/09-tools-and-access.md` — What tools are you using?
- `/docs/architecture.md` — How does the current system work?

---

## Development Process

### 1. Plan
- [ ] Understand the task/feature
- [ ] Check `/docs/decisions.md` — has this been decided already?
- [ ] Check `/docs/architecture.md` — how does this fit?
- [ ] For UI work: check `/screenshots/system/` and `/screenshots/frontend/` before implementation
- [ ] For UI work: enforce mobile-first and simple-first 2026 design direction
- [ ] Outline the implementation in 3–5 bullet points
- [ ] Identify any new dependencies or risks

### 2. Code
- [ ] Follow existing code style and conventions
- [ ] Keep functions small (<50 lines)
- [ ] Keep files focused (<800 lines)
- [ ] Write tests FIRST (before code)
- [ ] No hardcoded values — use constants or config
- [ ] No console.log or debug statements in production code

### 3. Test
- [ ] Unit tests: All new functions tested
- [ ] Integration tests: All new endpoints tested
- [ ] Manual testing: Test in browser or with curl
- [ ] Validation pass after implementation pass
- [ ] Target 80%+ coverage
- [ ] Run full test suite before committing

### 4. Review
- [ ] Check for security issues (no secrets, no injection vulnerabilities)
- [ ] Check for performance issues (no N+1 queries, caching)
- [ ] Check code quality (readability, naming, structure)
- [ ] Run formatter and linter
- [ ] Get code review from another person if possible

### 5. Deploy to Staging
- [ ] Push to staging branch
- [ ] Wait for CI/CD to pass
- [ ] Test in staging environment
- [ ] Check logs for errors
- [ ] Verify with real data if applicable

### 6. Deploy to Production
- [ ] Merge to main branch
- [ ] Wait for CI/CD to pass
- [ ] Monitor error logs and performance
- [ ] Be ready to rollback if issues emerge
- [ ] Update `/docs/changelog.md`
- [ ] Update `/docs/tracking.md`

---

## Git Workflow

### Commit Messages
Format: `type: description`

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`

Example: `feat: add OAuth login with GitHub`

### Branch Naming
- Feature: `feature/short-description`
- Bug fix: `fix/short-description`
- Refactor: `refactor/short-description`

### Pull Requests
- Title: Same as commit message
- Description: Why? What changed? How to test?
- Link any related issues or decisions

---

## Testing Checklist

Before considering code "done":

- [ ] All tests pass locally
- [ ] New tests added for new code
- [ ] No console.log or debug code
- [ ] No hardcoded values
- [ ] No security vulnerabilities
- [ ] Performance is acceptable
- [ ] Code follows project style
- [ ] Comments explain WHY, not WHAT
- [ ] Backwards compatible or migrations in place

---

## Debugging Process

When something is broken:

1. **Identify the problem** — What is broken? When? For whom?
2. **Gather evidence** — Logs? Error messages? Reproduction steps?
3. **Form hypothesis** — What do you think is wrong?
4. **Test hypothesis** — Write a test that reproduces the bug
5. **Fix** — Make the minimal change to fix it
6. **Verify** — Test passes. Manual testing confirms fix. No new issues introduced.
7. **Document** — Update `/docs/todo.md` if it was a known issue. Update `/docs/changelog.md`.

---

## Common Tasks

### Adding a New Endpoint
1. Update `/docs/architecture.md` with endpoint details
2. Write API tests first
3. Implement endpoint
4. Add documentation
5. Test with curl or Postman

### Updating Dependencies
1. Check for breaking changes
2. Update in package.json
3. Run tests
4. Deploy to staging
5. Monitor in production
6. Update `/docs/changelog.md`

### Refactoring Code
1. Ensure tests exist for current behavior
2. Make changes incrementally
3. Run tests after each change
4. Commit frequently
5. Update documentation if interfaces changed

### Deploying a Hotfix
1. Create `fix/` branch from main
2. Make minimal change
3. Test thoroughly
4. Merge to main with expedited review
5. Deploy to production
6. Document what happened in `/docs/todo.md`

---

## Rollback Procedure

If production is broken:

1. **Assess damage** — What is broken? Who is affected?
2. **Decide** — Rollback or quick fix?
3. **Rollback** (if decision is to rollback)
   - Identify last good deployment
   - Run rollback command
   - Verify system is stable
4. **Fix** — Create fix on new branch, test, redeploy
5. **Postmortem** — What happened? How to prevent next time?

---

## Rules

✅ Do This:
- Keep commits small and focused
- Write tests before code
- Verify locally before pushing
- Rebase instead of merge when possible
- Deploy during business hours (easier to monitor)

❌ Don't Do This:
- Force push to main
- Commit secrets or credentials
- Deploy without tests passing
- Skip CI/CD checks
- Leave console.log in production code
