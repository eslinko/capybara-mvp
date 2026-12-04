## Task workspace — `task-scr-capybara-t08-unit-matrix-scope-denial`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t08-unit-matrix-scope-denial`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Unit matrix + scope denial

### Цель
Unit file `tests/unit/role-gate-enforcement.test.js` — parent vs child §3 rows, foreign child id deny, missing actor deny (AC-R03/R04/R09).

### Code Facts
- Implemented: tests/unit/role-gate-enforcement.test.js · npm test 328 passing.
- mocha/chai suite Present under `tests/unit/`.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] AC-R03/R09 matrix cases
- [x] AC-R04 foreign id deny
- [x] missing actor deny
- [x] `npm test` green

### Где менять
- `tests/unit/role-gate-enforcement.test.js`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
