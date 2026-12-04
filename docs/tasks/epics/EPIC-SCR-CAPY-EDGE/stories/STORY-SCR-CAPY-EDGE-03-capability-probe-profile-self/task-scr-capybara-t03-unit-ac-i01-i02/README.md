## Task workspace — `task-scr-capybara-t03-unit-ac-i01-i02`

- Story: [`../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`](../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000069-20261122-capy-edge-03-capability-probe-profile-self`  
**Skill declared:** secure-code-guardian  
**Decision Ref:** backlog EDGE-03 · `task-scr-capybara-t03-unit-ac-i01-i02`  
**Scaffolded:** 2026-11-22T11:35:38Z  
---

## Task: test — Unit AC-I01/I02 deny/allow matrix

### Цель
Unit/harness: unauth deny · authed allow via DualAuth→RoleGate on `profile.self` · client role ignored. Do **not** claim Phase 2 Done from unit alone.

### Code Facts
- EDGE-01/02 harness patterns Present under `tests/unit/host-auth-http-*.test.js`.
- Host capability HTTP Absent as-of scaffold.

### AC/DoD
- [ ] Unit deny/allow matrix covers AC-I01/I02
- [ ] Unit green alone ≠ Phase 2 Done

### Где менять
- `capybara/tests/unit/` (new probe harness)

### Out of scope
- Live Railway proof · invent AC · full CRUD API tests.

### Проверка
`cd capybara && npm test`
