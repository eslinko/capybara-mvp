## Task workspace — `task-scr-capybara-t01-alter-common-columns`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-04T15:42:56Z`
**Wave:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-01 · `task-scr-capybara-t01-alter-common-columns`
**Scaffolded:** `2026-12-04T15:40:00Z`
---

## Task: alter-common-columns Soft≠Live

### Цель
ALTER three tables: common `family_id`/`user_id`/`entry_type`/`recorded_at` Soft≠Live

### Code Facts
- ALTER common columns Present in `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live
- columns: `family_id` (FK families) · `user_id` · `entry_type` · `recorded_at` on activity / debt / advance Soft≠Live
- nullable during transition (JNORM-02 remigrate) Soft≠Live

### AC/DoD
- [x] DoD (AC-N01 common) Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live

### Проверка
file Present Soft≠Live · ≠ invent Live Pass
