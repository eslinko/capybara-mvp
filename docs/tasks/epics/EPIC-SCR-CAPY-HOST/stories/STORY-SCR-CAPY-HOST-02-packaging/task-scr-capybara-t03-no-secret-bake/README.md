## Task workspace — `task-scr-capybara-t03-no-secret-bake`

- Story: [`../STORY-SCR-CAPY-HOST-02-packaging.md`](../STORY-SCR-CAPY-HOST-02-packaging.md)
- Prerequisite: HOST-01 Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000065-20261121-capy-host-02-packaging`  
**Skill declared:** devops-engineer  
**Decision Ref:** backlog HOST-02 · `task-scr-capybara-t03-no-secret-bake`  
**Scaffolded:** 2026-11-21T13:00:06Z  
---

## Task: implement — No secret bake

### Цель
Health works with runtime env only; no secrets baked into image (AC-H02).

Target zone: `capybara/Dockerfile` · `capybara/railway.toml` · honesty docs as needed. Do not invent AC.

### Code Facts
- HOST-01: `host/start.js` + `npm start` Present.
- Dockerfile / railway.toml: Absent as-of scaffold.

### AC/DoD
- [x] no secrets in image layers/docs claim
- [x] PORT from runtime env

### Где менять
- `capybara/Dockerfile` (new)
- `capybara/railway.toml` (new)
- docs note for AC-H04 (path TBD P3; not invent)

### Out of scope
- Live Railway remote health (HOST-03); DualAuth; Express CRUD; multi-family fleet.

### Проверка
`cd capybara && npm test`
