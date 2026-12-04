## Task workspace — `task-scr-capybara-t02-append-only-writer`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t02  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: Append-only writer

### Цель
Дописывать issue, settle-intent, pending, settled и forgive. У события есть `schema_version`, `event_id` и `amount_unit` `token_raw`.

### Code Facts
- Журнал Advance не делит файл с Debt и не пишет payment `charge`.
- CommonJS. Имена файлов внутри `packages/core/src/advance/` выбираются при исполнении.

### AC/DoD
- [x] Debt + payment NDJSON unchanged by Advance writer (prep AC-11)

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- CLI, limits, перевод токена, action 4.

### Проверка
После записи Advance байты Debt-файла и payment-файла те же.
