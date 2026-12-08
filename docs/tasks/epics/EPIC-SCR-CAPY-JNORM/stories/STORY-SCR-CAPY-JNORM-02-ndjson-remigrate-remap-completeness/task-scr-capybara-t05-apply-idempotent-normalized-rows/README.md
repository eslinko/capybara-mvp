## Task workspace — `task-scr-capybara-t05-apply-idempotent-normalized-rows`

- Story: [`../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md`](../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-05T08:58:49Z`
**Wave:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-02 · `task-scr-capybara-t05-apply-idempotent-normalized-rows`
**Scaffolded:** `2026-12-05T08:46:43Z`
---

## Task: apply-idempotent-normalized-rows Soft≠Live

### Цель
Apply columnar rows Soft≠Live · re-apply no dupes Soft≠Live · remigrate tool path Present after implement Soft≠Live (AC-N03 · AC-N10).

### Code Facts
- remigrate script **Present ** Soft≠Live (`scripts/remigrate-journals-normalized.js` Soft≠Live) (AC-N10 until P3)
- JNORM-01 columns Present Soft≠Live: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live
- Import etalon Present Soft≠Live: `capybara/scripts/import-journals.js` Soft≠Live

### AC/DoD
- [x] DoD Soft≠Live · AC-N03 Soft≠Live · AC-N10 Soft≠Live · idempotent apply Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- remigrate CLI Soft≠Live — **Present ** Soft≠Live: `scripts/remigrate-journals-normalized.js` Soft≠Live (name≠create until P3)
- Patterns Soft≠Live: `capybara/scripts/import-journals.js` Soft≠Live

### Проверка
Apply Soft≠Live · re-apply no dupes Soft≠Live · tool path Present Soft≠Live · ≠ invent Live Pass
