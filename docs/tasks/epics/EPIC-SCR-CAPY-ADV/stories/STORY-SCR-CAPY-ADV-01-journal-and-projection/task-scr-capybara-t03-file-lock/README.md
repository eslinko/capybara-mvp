## Task workspace — `task-scr-capybara-t03-file-lock`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t03  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: File lock

### Цель
Сериализовать дозапись одного child NDJSON. Примитив — как у Debt, на файл аванса.

### Code Facts
- Lock Debt-журнала не переиспользовать на чужом пути так, чтобы Advance писал в Debt.
- Отдельного AC у этой задачи нет. Критерий — сериализация на child-файле.

### AC/DoD
У этой задачи нет отдельного пункта AC истории. Сериализация — подзадача t03 из таблицы истории.

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- Новый AC истории. CLI и USER-MANUAL.

### Проверка
Параллельные append одного файла дают целые NDJSON-строки.
