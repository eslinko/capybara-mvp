## Task workspace — `task-scr-capybara-t01-dual-read-prefer-columns`

- Story: [`../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-04 · `task-scr-capybara-t01-dual-read-prefer-columns`
**Scaffolded:** `2026-12-05T09:39:06Z`
---

## Task: dual-read-prefer-columns Soft≠Live

### Purpose
Readers prefer columns; payload fallback during transition Soft≠Live. **Arch:** [`02-schema-alter-and-column-contracts.md`](../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) · AC-N08

### Code Facts
- Store still payload-centric Soft≠Live: `packages/core/src/journals/PostgresJournalStore.js` `_append` L150–154 Soft≠Live
- List filter Soft≠Live: `packages/core/src/journals/journalListFilter.js` Soft≠Live
- Arch Soft≠Live: `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md` · FR-N06

### AC/DoD
- [ ] DoD Soft≠Live · Readers prefer normalized columns when Present; payload fallback during transition Soft≠Live
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live
- `packages/core/src/journals/journalListFilter.js` Soft≠Live

### Verification
Soft≠Live · ≠ invent Live Pass Soft≠Live
