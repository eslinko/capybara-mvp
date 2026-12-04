## Task workspace — `task-scr-capybara-t05-architecture-pointer`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: none

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog ADV-06 · t05  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: docs — ARCHITECTURE pointer to the advance overview

### Цель
Поставить в `docs/ARCHITECTURE.md` ссылку на `docs/architecture/02-activity-payout-advance/`. Это подзадача истории, не новая строка AC.

### Code Facts
- `docs/ARCHITECTURE.md` содержит разделы 1–12 (L10–L205). Поиск по `02-activity-payout-advance` и `ADVANCE` в этом файле совпадений не даёт.
- Обзор уже лежит в `docs/architecture/02-activity-payout-advance/00-overview.md`.

### AC/DoD
Подзадача таблицы истории: ссылка на `docs/architecture/02-activity-payout-advance/`. Отдельный чекбокс AC не заводить.

### Где менять
- `capybara/docs/ARCHITECTURE.md`

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Переписывать чужой незакоммиченный diff ARCHITECTURE.md целиком. Добавить указатель.
- Закрывать цели эпика.

### Проверка
Прочитать ARCHITECTURE.md: есть ссылка на `docs/architecture/02-activity-payout-advance/`.
