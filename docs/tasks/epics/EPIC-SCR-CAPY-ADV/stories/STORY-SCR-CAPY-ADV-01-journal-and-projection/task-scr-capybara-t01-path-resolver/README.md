## Task workspace — `task-scr-capybara-t01-path-resolver`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t01  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: Path resolver

### Цель
Корень `logs/capybara/advance/`. Prod только для `gfl_reality`. Иные mode — под `mock/`. Каталог scope = mode + chainId + token + pool, файл — `<child>.ndjson`.

### Code Facts
- Эталон: `packages/core/src/debt/debtPath.js` строки 5–59. Debt path не менять.
- Модуль живёт в `packages/core/src/advance/`. CommonJS.

### AC/DoD
- [x] Mock vs prod paths isolated (prep AC-09)
- [x] Scope/child isolation (prep AC-12)

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- CLI, limits, CapyToken, action 4, USER-MANUAL. Запись Debt и payment `charge`.

### Проверка
Два mode и два child дают разные пути. `gfl_reality` не попадает в `mock/`.
