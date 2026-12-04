## Task workspace — `task-scr-capybara-t04-logging-debt-journal`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: DEBT-01 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog DEBT-06 · t04  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: LOGGING debt journal path

### Цель
Описать путь Debt journal `logs/capybara/debt/…`.

### Code Facts
- `capybara/docs/LOGGING.md` does not mention `logs/capybara/debt/`.
- The journal is separate from payment `logs/capybara/{wallet}.ndjson`.

### AC/DoD
- [ ] LOGGING.md names the Debt journal path

### Где менять
- `capybara/docs/LOGGING.md`

### Out of scope
- Product code; payment journal format

### Проверка
LOGGING.md points at `logs/capybara/debt/` and does not describe a live transfer.
