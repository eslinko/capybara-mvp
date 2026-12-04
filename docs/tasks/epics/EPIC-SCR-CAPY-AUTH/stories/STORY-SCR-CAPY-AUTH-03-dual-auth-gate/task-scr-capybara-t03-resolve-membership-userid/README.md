## Task workspace — `task-scr-capybara-t03-resolve-membership-userid`

- Story: [`../STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md`](../STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md)
- Prerequisite: AUTH-01+02 Present · DualAuthGate Absent · RoleGate Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000056-20261120-capy-auth-03-dual-auth-gate`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-03 · `task-scr-capybara-t03-resolve-membership-userid`  
**Scaffolded:** 2026-11-20T08:55:39Z  
---

## Task: implement — Resolve membership by userId/address

### Цель
- Implemented: AUTH-03 P3 2026-11-20T08:58:39Z · npm test 364 passing · DualAuthGate + runWithDualAuthThenRoleGate · `tests/unit/auth-dual-auth-gate.test.js`

Use listMembershipsByUserId / address lookup; set membership.userId when linking Supabase Auth user.

### Code Facts
- AUTH-01+02 Present under `packages/core/src/auth/`.
- RoleGate Present under `packages/core/src/roleGate/` · runWithRoleGate in actions.
- DualAuthGate Absent as-of scaffold.
- Target zone lock: `packages/core/src/auth/` · tests `tests/unit/auth-dual-auth-gate.test.js`
- Do not merge dual-auth into capabilities.js.

### AC/DoD
- [x] Resolve membership by userId and/or address
- [x] Can set membership.userId on link path

### Где менять
- `packages/core/src/auth/`
- `packages/core/src/membership/`

### Out of scope
- Bootstrap (AUTH-04); invite; REQ-06 catalog; change RoleGate capability ids; claim CLI dual-auth Done; cookie gate; invent Railway YAML.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/auth-dual-auth-gate.test.js` (t07) and/or focused asserts for this task.
