## Task workspace — `task-scr-capybara-t03-alter-activity-shared-attrs`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-04T15:42:56Z`
**Wave:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-01 · `task-scr-capybara-t03-alter-activity-shared-attrs`
**Scaffolded:** `2026-12-04T15:40:00Z`
---

## Task: alter-activity-shared-attrs Soft≠Live

### Цель
Activity shared nullable money/address + `attrs` jsonb Soft≠Live

### Code Facts
- activity: `amount_raw` · `amount_human` · `from_addr` · `to_addr` · `tx_hash` · `block` · `submission_id` · `attrs` jsonb Present Soft≠Live
- `from_addr` / `to_addr` = chain evidence · not subject FK Soft≠Live

### AC/DoD
- [x] DoD (AC-N01 · REQ §2.1) Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live

### Проверка
file Present Soft≠Live · ≠ invent Live Pass
