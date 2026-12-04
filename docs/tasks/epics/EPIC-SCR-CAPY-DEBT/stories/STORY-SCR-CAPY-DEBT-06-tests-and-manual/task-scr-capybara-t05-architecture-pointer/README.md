## Task workspace — `task-scr-capybara-t05-architecture-pointer`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: DEBT-01 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog DEBT-06 · t05  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: ARCHITECTURE pointer

### Цель
Поставить в ARCHITECTURE.md ссылку на `docs/architecture/01-child-debt-accounting/`.

### Code Facts
- `capybara/docs/ARCHITECTURE.md` does not mention `docs/architecture/01-child-debt-accounting/`.
- The architecture package already exists. This task only links it.

### AC/DoD
- [ ] ARCHITECTURE.md links to `docs/architecture/01-child-debt-accounting/`

### Где менять
- `capybara/docs/ARCHITECTURE.md`

### Out of scope
- Rewriting the architecture package; product code

### Проверка
The link resolves to the existing overview file.
