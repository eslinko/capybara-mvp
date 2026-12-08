## Task workspace — `task-scr-capybara-t08-audit-f-doc-03-arch-req16-present-sync`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P1
**Сложность:** S
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-05T08:37:44Z`
**Wave:** `run_mode=capyjnorm01_audit_followup` · tip pkg-000123 immutable
**Skill declared:** javascript-pro (docs-only · N/A code)
**Decision Ref:** [`audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md`](../../../../../analysis/audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md) · **F-DOC-03** CLOSED
**Scaffolded:** `2026-12-05T08:32:14Z`
**Gap:** F-DOC-03 Info Soft≠Live
---

## Task: docs — sync arch-02 + REQ-16 migration path Present Soft≠Live

### Цель
Обновить arch / REQ wording Absent → Present Soft≠Live для named migration (honesty).

### Code Facts (docs)
- migration Present Soft≠Live: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql`
- arch `02-schema-alter-and-column-contracts.md` Named path **Present Soft≠Live ** (cite `20261204154057_…`)
- REQ-16 §6 / AC-N10: migration **Present Soft≠Live ** · remigrate **Absent ** (JNORM-02)
- Soft≠Live · tip pkg unchanged

### AC/DoD
- [x] arch `02-schema-alter-and-column-contracts.md` Named future path → **Present Soft≠Live ** (cite `20261204154057_req16_journal_normalized_columns.sql`)
- [x] REQ-16 §6 / AC-N10 path row: migration **Present Soft≠Live ** · remigrate tooling may remain Absent (JNORM-02)
- [x] ≠ invent Live Pass / REQ-16 Done · Soft≠Live · tip pkg unchanged

### Где менять
- `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`
- `capybara/docs/requirements/16-journal-normalized-columns-user-bind-remigration.md` (§6 / related Absent rows for migration only)

### Проверка
`rg -n "Absent|Present Soft≠Live|20261204154057" capybara/docs/architecture/16-…/02-…md capybara/docs/requirements/16-….md` Soft≠Live
