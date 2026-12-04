## Task workspace — `task-scr-capybara-t03-debt-mkdir-lock`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t03  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: File lock (mkdir)

### Цель
Exclusive mkdir-lock рядом с child NDJSON; сериализация изменений остатка.

### Code Facts
- Story technical subtask t03 already selects mkdir, not flock.
- Lock sits next to the child Debt file from t01. Stay CommonJS.

### AC/DoD
- [x] Exclusive mkdir-lock next to the child NDJSON
- [x] Remainder updates on that file are serialized

### Где менять
- `capybara/packages/core/src/debt/**` lock helper

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
A second lock attempt fails while the first mkdir lock is held.
