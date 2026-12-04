## Task workspace — `task-scr-capybara-t05-corrupt-line-fail`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t05  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: Corrupt line fail

### Цель
Битая строка NDJSON даёт ошибку. Тихо пропускать её нельзя.

### Code Facts
- Отдельного пункта AC у истории нет. Правило — decision 8 архитектуры журнала.
- Пустой файл и отсутствие файла — не битая строка.

### AC/DoD
У этой задачи нет отдельного пункта AC истории. Ошибка на битой строке — подзадача t05 из таблицы истории.

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- Новый AC истории. Починка живого журнала.

### Проверка
Файл с одной не-JSON строкой приводит к throw.
