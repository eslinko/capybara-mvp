## Task workspace — `task-scr-capybara-t03-fail-closed-missing-port`

- Story: [`../STORY-SCR-CAPY-HOST-01-host-entry-health.md`](../STORY-SCR-CAPY-HOST-01-host-entry-health.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000064-20261121-capy-host-01-host-entry-health`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog HOST-01 · `task-scr-capybara-t03-fail-closed-missing-port`  
**Scaffolded:** 2026-11-21T12:54:29Z  
---

## Task: implement — Fail-closed missing PORT

### Цель
- Implemented: HOST-01 P3 2026-11-21T12:57:31Z · npm test 431 · host/ + start

Exit/error when PORT absent in host start.

Target zone: `capybara/host/` + `package.json` `start`. Tests under `tests/unit/` (name TBD P3).

### Code Facts
- `capybara/host/`: Absent as-of scaffold.
- HTTP `/health`: Absent.
- `package.json` has no `start` script.

### AC/DoD
- [x] missing PORT → fail-closed

### Где менять
- `capybara/host/` (new entry modules)
- `package.json` scripts (`start`)
- `tests/unit/` (health harness)

### Out of scope
- Dockerfile / railway.toml (HOST-02); Live Railway (HOST-03); DualAuth; Express CRUD; MCP/Skill.

### Проверка
`cd capybara && npm test`
