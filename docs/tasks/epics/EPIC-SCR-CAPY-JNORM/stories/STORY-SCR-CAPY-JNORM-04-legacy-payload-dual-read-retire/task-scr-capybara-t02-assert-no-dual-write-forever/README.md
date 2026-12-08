## Task workspace — `task-scr-capybara-t02-assert-no-dual-write-forever`

- Story: [`../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-04 · `task-scr-capybara-t02-assert-no-dual-write-forever`
**Scaffolded:** `2026-12-05T09:39:06Z`
---

## Task: assert-no-dual-write-forever Soft≠Live

### Purpose
Writers: no forever blob+columns dual-write Soft≠Live. **Arch:** 02 · FR-N06 · AC-N08

### Code Facts
- Store append Soft≠Live: `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live
- Forbid dual-write blob+columns forever Soft≠Live (AC-N08 · overview lock)
- Arch Soft≠Live: `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`

### AC/DoD
- [ ] DoD Soft≠Live · Writers must not forever write blob+columns in parallel Soft≠Live
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live
- write path design Soft≠Live (dual-write forever Absent)

### Verification
Soft≠Live · ≠ invent Live Pass Soft≠Live
