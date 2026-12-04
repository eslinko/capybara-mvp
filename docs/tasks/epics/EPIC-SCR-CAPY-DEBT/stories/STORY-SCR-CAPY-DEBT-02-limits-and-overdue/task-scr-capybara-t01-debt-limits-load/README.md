## Task workspace — `task-scr-capybara-t01-debt-limits-load`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: DEBT-01 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t01  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Load file SSOT + env overrides

### Цель
Чтение working limits + precedence optional env overrides (smoke/CI).

### Code Facts
- `capybara/config/debt-limits.json` is absent.
- No limits env names exist in code. Do not freeze env key strings in this README.
- Stay CommonJS under `packages/core/src/debt/**`.

### AC/DoD
- [x] File SSOT of limits is the working file
- [x] Optional env overrides win over the file for smoke/CI
- [x] No family secrets

### Где менять
- `capybara/packages/core/src/debt/**` loader

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
Load a temp limits file. Do not commit `config/debt-limits.json`.
