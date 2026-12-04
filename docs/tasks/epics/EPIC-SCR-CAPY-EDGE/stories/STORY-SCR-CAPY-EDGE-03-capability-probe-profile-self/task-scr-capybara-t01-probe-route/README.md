## Task workspace — `task-scr-capybara-t01-probe-route`

- Story: [`../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`](../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md)
- Prerequisite: EDGE-01 `/auth` Present · DualAuth/RoleGate Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000069-20261122-capy-edge-03-capability-probe-profile-self`  
**Skill declared:** secure-code-guardian  
**Decision Ref:** backlog EDGE-03 · `task-scr-capybara-t01-probe-route`  
**Scaffolded:** 2026-11-22T11:35:38Z  
---

## Task: implement — Probe route `/v1/capabilities/profile.self`

### Цель
One gated path `/v1/capabilities/profile.self` for capability id `profile.self`. Minimal membership/role echo (U3) — no Express CRUD. Do not invent AC.

### Code Facts
- Arch lock: capability probe under `/v1/capabilities/…` · id `profile.self`.
- Host gated capability HTTP: Absent as-of scaffold.
- EDGE-01 compose Present: `host/authHttp.js` / `host/server.js`.

### AC/DoD
- [ ] Probe route Present for `profile.self`
- [ ] Not a full family CRUD API

### Где менять
- `capybara/host/` (new probe module or extend compose)
- tests under `capybara/tests/unit/` (t03)

### Out of scope
- EDGE-02 bootstrap · EDGE-04 manual · other capability ids · MCP · invent payloads.

### Проверка
`cd capybara && npm test`
