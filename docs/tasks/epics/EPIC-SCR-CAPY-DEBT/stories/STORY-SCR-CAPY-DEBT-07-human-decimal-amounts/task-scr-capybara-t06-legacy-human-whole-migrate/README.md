## Task workspace — `task-scr-capybara-t06-legacy-human-whole-migrate`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t06  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Migrate human-whole journals once

### Цель
Строки до DEBT-07 без `amount_unit` умножаются на `10^decimals` один раз. Повторный проход не меняет уже помеченные суммы.

### Code Facts
- The story names `debt-001-260901` remainder `"15000"` as human whole CAPY.
- New events use `amount_unit: "token_raw"` as the idempotent marker.
- Do not rewrite payment NDJSON. Do not silently drop a corrupt line.

### AC/DoD
- [x] Legacy `"15000"` human-whole migrates to raw `15000 × 10^decimals`
- [x] A second pass leaves the migrated raw value unchanged

### Где менять
- Debt journal reader and writer under `capybara/packages/core/src/debt/`

### Out of scope
- Actions 2/3/4 journals. Changing token decimals.

### Проверка
A fixture with `"15000"` and no `amount_unit` scales once and stays stable.
