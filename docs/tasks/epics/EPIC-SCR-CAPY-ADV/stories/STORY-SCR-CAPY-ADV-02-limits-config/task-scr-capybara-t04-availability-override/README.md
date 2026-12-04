## Task workspace — `task-scr-capybara-t04-availability-override`

- Story: [`../STORY-SCR-CAPY-ADV-02-limits-config.md`](../STORY-SCR-CAPY-ADV-02-limits-config.md)
- Prerequisite: ADV-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000045-20261110-capy-adv-02-limits-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-02 · t04  
**Scaffolded:** 2026-11-10T13:14:22Z  
---

## Task: Availability override

### Цель
Функция, которую вызовет issue: превышение `max_open` запрещает выпуск. Override с причиной разрешает и записывает нарушение. Forgive и settle этой функцией не запрещаются.

### Code Facts
- Сам CLI issue — ADV-03. Здесь только вызов проверки, как если бы его сделал issue.
- Причина override обязательна.

### AC/DoD
- [x] AC-02 unit: max_open violation → deny; override+reason → allow + violation recorded (при вызове из issue)

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- Полный CLI UX. Settle transfer.

### Проверка
Без override вызов отклоняется. С причиной вызов проходит и нарушение остаётся в результате.
