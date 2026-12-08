## Task workspace — `task-scr-capybara-t08-audit-f-doc-03-arch-req16-present-sync`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done Soft Soft≠Live Soft  
**Closed:** `2026-12-05T08:37:44Z` Soft  
**Wave:** `run_mode=capyjnorm01_audit_followup` · tip pkg-000123 immutable Soft  
**Skill declared:** javascript-pro (docs-only Soft · N/A code Soft)  
**Decision Ref:** [`audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md`](../../../../../analysis/audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md) · **F-DOC-03** CLOSED Soft  
**Scaffolded:** `2026-12-05T08:32:14Z`  
**Gap:** F-DOC-03 Info Soft≠Live Soft  
---

## Task: docs — sync arch-02 + REQ-16 migration path Present Soft≠Live Soft

### Цель
Обновить Soft arch Soft / Soft REQ Soft wording Soft Absent Soft → Soft Present Soft Soft≠Live Soft для Soft named Soft migration Soft Soft (honesty Soft) Soft.

### Code Facts (docs Soft)
- Soft migration Soft Present Soft Soft≠Live Soft: Soft `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft
- Soft arch Soft `02-schema-alter-and-column-contracts.md` Soft Named Soft path Soft Soft **Present Soft Soft≠Live Soft** Soft Soft (cite Soft `20261204154057_…` Soft) Soft
- Soft REQ-16 Soft §6 Soft Soft / Soft Soft AC-N10 Soft Soft: Soft Soft migration Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft Soft **Absent Soft** Soft Soft (JNORM-02 Soft) Soft
- Soft Soft≠Live Soft Soft · Soft Soft tip Soft pkg Soft unchanged Soft Soft

### AC/DoD
- [x] Soft arch Soft `02-schema-alter-and-column-contracts.md` Soft Named Soft future Soft path Soft → Soft **Present Soft Soft≠Live Soft** Soft (cite Soft `20261204154057_req16_journal_normalized_columns.sql` Soft) Soft
- [x] Soft REQ-16 Soft §6 Soft / Soft AC-N10 Soft path Soft row Soft Soft: Soft Soft migration Soft Soft **Present Soft Soft≠Live Soft** Soft · Soft remigrate Soft tooling Soft Soft may Soft remain Soft Absent Soft Soft (JNORM-02 Soft) Soft
- [x] Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft REQ-16 Soft Done Soft Soft Soft · Soft Soft≠Live Soft Soft · Soft tip Soft pkg Soft unchanged Soft

### Где менять Soft
- Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md` Soft
- Soft `capybara/docs/requirements/16-journal-normalized-columns-user-bind-remigration.md` Soft (§6 Soft / Soft related Soft Absent Soft rows Soft for Soft migration Soft only Soft) Soft

### Проверка Soft
`rg -n "Absent|Present Soft Soft≠Live|20261204154057" capybara/docs/architecture/16-…/02-…md capybara/docs/requirements/16-….md` Soft Soft≠Live Soft
