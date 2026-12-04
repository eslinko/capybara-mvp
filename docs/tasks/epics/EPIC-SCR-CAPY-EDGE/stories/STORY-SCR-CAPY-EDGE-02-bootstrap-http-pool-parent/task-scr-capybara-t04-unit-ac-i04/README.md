## Task workspace — `task-scr-capybara-t04-unit-ac-i04`

- Story: [`../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`](../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-02 · `task-scr-capybara-t04-unit-ac-i04`  
**Scaffolded:** 2026-11-22T11:30:22Z  
---

## Task: test — Unit AC-I04 harness

### Цель
Unit/harness: same/diff pool vs parent addresses; reject replay/second bootstrap. Do **not** claim Phase 2 Done from unit alone.

### Code Facts
- EDGE-01 harness pattern: `tests/unit/host-auth-http-edge.test.js` Present.
- HTTP bootstrap Absent as-of scaffold.

### AC/DoD
- [ ] Unit/harness covers AC-I04 cases (same/diff addresses; reject replay)
- [ ] Unit green alone ≠ Phase 2 Done

### Где менять
- `capybara/tests/unit/` (new or extend host auth edge tests)

### Out of scope
- Live Railway proof · REQ-09/10 · invent AC.

### Проверка
`cd capybara && npm test`
