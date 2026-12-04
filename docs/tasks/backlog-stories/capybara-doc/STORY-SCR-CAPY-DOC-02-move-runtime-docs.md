# STORY-SCR-CAPY-DOC-02 — Move runtime docs to capybara/docs/capybara/

## Meta
- **Key:** `STORY-SCR-CAPY-DOC-02-move-runtime-docs`
- **Epic:** `EPIC-SCR-CAPY-DOC`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-03
- **Closes:** D4, D6
- **Execution skill:** `code-documenter`

## Зачем простыми словами
ARCHITECTURE, USER-MANUAL, LOGGING должны жить рядом с кодом в `capybara/docs/capybara/`, а не в `scripts/docs/capybara/`.

## Scope
- Move `scripts/docs/capybara/*` → `capybara/docs/capybara/`
- Update internal links (paths to packages/core)
- Leave redirect stub or note in old location
- Fix story links across backlog that point to `scripts/docs/capybara/`

## Out of scope
- Analysis/interview move (DOC-03)

## Acceptance Criteria
- [ ] ARCHITECTURE, USER-MANUAL, LOGGING exist under `capybara/docs/capybara/`
- [ ] All backlog story links to LOGGING resolve
- [ ] ARCHITECTURE §10 test command points to `cd capybara && npm test`

## Validation Gate
- [ ] Link check on updated story files
- [ ] ROADMAP.md #8 → validated
**Validated:** _pending_

## Mockup mapping
—
