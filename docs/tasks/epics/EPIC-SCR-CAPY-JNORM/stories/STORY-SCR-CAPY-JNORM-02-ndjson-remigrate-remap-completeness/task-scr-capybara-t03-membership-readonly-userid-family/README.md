## Task workspace — `task-scr-capybara-t03-membership-readonly-userid-family`

- Story: [`../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md`](../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-05T08:58:49Z`
**Wave:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-02 · `task-scr-capybara-t03-membership-readonly-userid-family`
**Scaffolded:** `2026-12-05T08:46:43Z`
---

## Task: membership-readonly-userid-family Soft≠Live

### Цель
Read `memberships` only Soft≠Live · set `user_id` + `family_id` Soft≠Live · ≠ invent / upsert Soft≠Live (AC-N04).

### Code Facts
- Identity DDL Present Soft≠Live: `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` Soft≠Live
- remigrate script **Present ** Soft≠Live (`scripts/remigrate-journals-normalized.js` Soft≠Live)
- Soft≠Live · ≠ create memberships Soft≠Live (story OOS)

### AC/DoD
- [x] DoD Soft≠Live · AC-N04 Soft≠Live · no identity writes Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Где менять
- remigrate CLI Soft≠Live — **Present ** Soft≠Live: `scripts/remigrate-journals-normalized.js` Soft≠Live
- DDL Soft≠Live: `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` Soft≠Live

### Проверка
Read-only membership bind Soft≠Live · ≠ invent / upsert · ≠ invent Live Pass
