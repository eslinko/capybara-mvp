## Task workspace — `task-scr-capybara-t04-logging-advance-paths`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: ADV-01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog ADV-06 · t04  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: docs — LOGGING advance journal paths

### Цель
В LOGGING описать пути журнала аванса, включая mock-подкаталог.

### Code Facts
- `docs/LOGGING.md` L24–L25 — журнал выплат `logs/capybara/` и `logs/capybara/mock/`. L36–L37 — журнал долга `logs/capybara/debt/`. Каталога `advance` в этом файле нет.
- Код: `ADVANCE_LOG_ROOT` = `logs/capybara/advance` (`advancePath.js` L6). Режим не `gfl_reality` пишет в `mock/` (L7, L32–L33).
- Архитектура: `logs/capybara/advance/` для боя и `logs/capybara/advance/mock/` иначе (`docs/architecture/02-activity-payout-advance/01-journal-and-projection.md` L9).

### AC/DoD
- [x] LOGGING: `logs/capybara/advance/…`

### Где менять
- `capybara/docs/LOGGING.md`

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Менять пути в коде. Боевой перевод.

### Проверка
Прочитать LOGGING: есть `logs/capybara/advance/…` и mock-подкаталог.
