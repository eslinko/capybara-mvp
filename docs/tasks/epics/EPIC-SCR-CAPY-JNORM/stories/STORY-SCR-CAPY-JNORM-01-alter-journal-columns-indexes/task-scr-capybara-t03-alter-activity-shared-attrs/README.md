## Task workspace — `task-scr-capybara-t03-alter-activity-shared-attrs` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🟢 Done Soft Soft≠Live Soft  
**Closed Soft:** `2026-12-04T15:42:56Z` Soft  
**Wave Soft:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes` Soft  
**Skill declared Soft:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-01 Soft · `task-scr-capybara-t03-alter-activity-shared-attrs` Soft  
**Scaffolded Soft:** `2026-12-04T15:40:00Z` Soft  
---

## Task Soft: alter-activity-shared-attrs Soft Soft≠Live Soft

### Цель Soft
Activity shared nullable money/address Soft + `attrs` jsonb Soft Soft≠Live Soft

### Code Facts Soft
- Soft activity Soft: Soft `amount_raw` Soft · Soft `amount_human` Soft · Soft `from_addr` Soft · Soft `to_addr` Soft · Soft `tx_hash` Soft · Soft `block` Soft · Soft `submission_id` Soft · Soft `attrs` Soft jsonb Soft Present Soft Soft≠Live Soft
- Soft `from_addr` Soft / Soft `to_addr` Soft = Soft chain Soft evidence Soft Soft · Soft not Soft subject Soft FK Soft Soft≠Live Soft

### AC/DoD Soft
- [x] Soft DoD Soft (AC-N01 Soft · REQ §2.1 Soft) Soft Soft≠Live Soft
- [x] Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft Soft

### Где менять Soft
- `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft Soft≠Live Soft

### Проверка Soft
Soft Soft file Soft Present Soft Soft≠Live Soft · Soft ≠ invent Live Pass Soft Soft
