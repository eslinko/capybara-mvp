## Task workspace — `task-scr-capybara-t02-alter-debt-advance-flat`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-04T15:42:56Z`
**Wave:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-01 · `task-scr-capybara-t02-alter-debt-advance-flat`
**Scaffolded:** `2026-12-04T15:40:00Z`
---

## Task: alter-debt-advance-flat Soft≠Live

### Цель
Flat debt/advance obligation + `scope_*` + residual `attrs` Soft≠Live

### Code Facts
- debt: `debt_id` · `amount_raw` · remainders · `tx_hash` · `comment` · `operation_id` · `scope_chain_id` / `scope_token` / `scope_pool` · `attrs` jsonb Present Soft≠Live
- advance: `advance_id` + same flat set Present Soft≠Live
- no child tables Soft≠Live

### AC/DoD
- [x] DoD (AC-N01 · REQ §2.1) Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live

### Проверка
file Present Soft≠Live · ≠ invent Live Pass
