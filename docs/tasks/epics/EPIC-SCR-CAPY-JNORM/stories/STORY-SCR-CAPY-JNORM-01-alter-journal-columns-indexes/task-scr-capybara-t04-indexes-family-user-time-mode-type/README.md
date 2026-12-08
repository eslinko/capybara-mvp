## Task workspace — `task-scr-capybara-t04-indexes-family-user-time-mode-type`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-04T15:42:56Z`
**Wave:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-01 · `task-scr-capybara-t04-indexes-family-user-time-mode-type`
**Scaffolded:** `2026-12-04T15:40:00Z`
---

## Task: indexes-family-user-time-mode-type Soft≠Live

### Цель
Indexes `(family_id, user_id, recorded_at)` + `(mode, entry_type)` Soft≠Live

### Code Facts
- indexes Present on all three tables Soft≠Live: `*_family_user_recorded_idx` · `*_mode_entry_type_idx` Soft≠Live
- path: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live

### AC/DoD
- [x] DoD (AC-N02) Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live

### Проверка
file Present Soft≠Live · ≠ invent Live Pass
