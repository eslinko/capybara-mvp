## Task workspace — `task-scr-capybara-t03-unit-wire`

- Story: [`../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`](../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-05 · `task-scr-capybara-t03-unit-wire`  
**Scaffolded:** 2026-11-22T12:59:24Z  
**P3 Done:** 2026-11-22T13:02:43Z  
---

## Task: test — Call site + no-overwrite + no secret log

### Цель
Unit/wire: entry calls loader; missing-key fill; no-overwrite; no secret dump in start path (AC-H02 / AC-I05).

### Code Facts
- Extend `tests/unit/host-entry-health.test.js` and/or dedicated host-dotenv unit.
- Start path currently logs port only (AC-H02 comment Present).

### AC/DoD
- [x] Unit/wire green for call site + no-overwrite + silent missing file
- [x] No secret / env dump in start logs (AC-H02 / AC-I05)

### Где менять
- `capybara/tests/unit/host-entry-health.test.js` and/or new host-dotenv unit
- `capybara/host/start.js` (assert no dump)

### Out of scope
- Claim Phase 2 / live Done · EDGE-06 docs · invent AC.

### Проверка
`cd capybara && npm test`
