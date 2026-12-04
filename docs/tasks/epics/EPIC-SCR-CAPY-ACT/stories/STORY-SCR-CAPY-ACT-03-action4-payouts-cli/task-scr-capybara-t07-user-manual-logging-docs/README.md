## Task workspace — `task-scr-capybara-t07-user-manual-logging-docs`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01–t06 (env names locked)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope docs · AC USER-MANUAL  
---

## Task: docs — USER-MANUAL § action 4 + LOGGING

### Цель
Документировать действие 4 в USER-MANUAL (env table + examples mock); обновить LOGGING.md для types `activity_validated` / `payout` если раздел journal types есть.

### Факты из кода
1. [`USER-MANUAL.md`](../../../../../../../docs/manuals/USER-MANUAL.md) — action 3 present; action 4 absent.
2. [`LOGGING.md`](../../../../../../../docs/LOGGING.md) — journal type docs.
3. Env names from t02 implementation.

### AC/DoD
- [x] (P0) USER-MANUAL documents action 4 (AC).
- [x] (P0) Env names match implementation.
- [x] (P1) LOGGING mentions new types if applicable.

### Где менять код
- `capybara/docs/manuals/USER-MANUAL.md`
- `capybara/docs/LOGGING.md` (if needed)

### Out of scope
- Product code changes

### Проверка
```bash
rg -n 'ACTION=4|действие 4|activity_validated' capybara/docs/manuals/USER-MANUAL.md capybara/docs/LOGGING.md
```
