## Task workspace — `task-scr-capybara-t03-membership-readonly-userid-family` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md`](../STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🟢 Done Soft Soft≠Live Soft  
**Closed Soft:** `2026-12-05T08:58:49Z` Soft  
**Wave Soft:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness` Soft  
**Skill declared Soft:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-02 Soft · `task-scr-capybara-t03-membership-readonly-userid-family` Soft  
**Scaffolded Soft:** `2026-12-05T08:46:43Z` Soft  
---

## Task Soft: membership-readonly-userid-family Soft Soft≠Live Soft

### Цель Soft
Read Soft Soft `memberships` Soft Soft only Soft Soft Soft≠Live Soft Soft · Soft Soft set Soft Soft `user_id` Soft Soft + Soft Soft `family_id` Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ Soft Soft invent Soft Soft / Soft Soft upsert Soft Soft Soft≠Live Soft Soft (AC-N04 Soft).

### Code Facts Soft
- Soft Soft Identity Soft Soft DDL Soft Soft Present Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` Soft Soft Soft≠Live Soft Soft
- Soft Soft remigrate Soft Soft script Soft Soft **Present Soft Soft** Soft Soft Soft≠Live Soft Soft (`scripts/remigrate-journals-normalized.js` Soft Soft Soft≠Live Soft Soft)
- Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ Soft Soft create Soft Soft memberships Soft Soft Soft≠Live Soft Soft (story Soft Soft OOS Soft Soft)

### AC/DoD Soft
- [x] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft AC-N04 Soft Soft Soft≠Live Soft Soft · Soft Soft no Soft Soft identity Soft Soft writes Soft Soft Soft≠Live Soft Soft
- [x] Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft Soft

### Где менять Soft
- Soft Soft remigrate Soft Soft CLI Soft Soft Soft Soft Soft≠Live Soft Soft — Soft Soft **Present Soft Soft** Soft Soft Soft≠Live Soft Soft: Soft Soft `scripts/remigrate-journals-normalized.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft DDL Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` Soft Soft Soft≠Live Soft Soft

### Проверка Soft
Soft Soft Read-only Soft Soft membership Soft Soft bind Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Soft Soft / Soft Soft upsert Soft Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft
