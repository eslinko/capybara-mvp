## Task workspace — `task-scr-capybara-t03-fail-closed-params`

- Story: [`../STORY-SCR-CAPY-ADV-02-limits-config.md`](../STORY-SCR-CAPY-ADV-02-limits-config.md)
- Prerequisite: ADV-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000045-20261110-capy-adv-02-limits-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-02 · t03  
**Scaffolded:** 2026-11-10T13:14:22Z  
---

## Task: Fail-closed params

### Цель
Разобрать `max_open_advances` и `max_advance_outstanding`: сумма или явный disabled. Молчание не значит «без лимита».

### Code Facts
- Стартовые числа семьи живут в рабочем конфиге оператора, не константой в исходнике.
- Overdue/Tallinn в REQ-02 нет.

### AC/DoD
- [x] Invalid/missing required semantics → clear error

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- Хардкод стартовых чисел. CLI UX.

### Проверка
Пустое обязательное поле и неявный «выключенный» outstanding дают ошибку. Явный disabled принимается.
