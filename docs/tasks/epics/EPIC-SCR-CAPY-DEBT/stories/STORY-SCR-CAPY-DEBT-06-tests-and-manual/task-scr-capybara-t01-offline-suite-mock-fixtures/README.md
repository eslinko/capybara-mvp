## Task workspace — `task-scr-capybara-t01-offline-suite-mock-fixtures`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: DEBT-01…05 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog DEBT-06 · t01  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: Offline suite and mock fixtures

### Цель
Добавить offline-кейсы AC-18 и AC-23 там, где их можно автоматизировать. Mock-данные Debt остаются изолированными. Живого transfer нет.

### Code Facts
- The suite is mocha + chai and CommonJS. Do not switch it to Jest.
- No unit test is named AC-18 or AC-23.
- Stay offline. Do not call a live RPC.

### AC/DoD
- [ ] AC-18: Mock не отправляет transfer и не меняет боевую доступность новых долгов
- [ ] AC-23: смена сети/токена/пула или кошелька не смешивает чужие обязательства

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Live transfers in CI; device automation

### Проверка
The new cases pass under `cd capybara && npm test` and do not send a live transfer.
