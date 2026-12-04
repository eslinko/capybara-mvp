## Task workspace — `task-scr-capybara-t05-deny-role-mutation-capability`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t05-deny-role-mutation-capability`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Deny role-mutation capability id

### Цель
Synthetic/mutation capabilityId → deny (AC-R08).

### Code Facts
- Implemented: ROLE_MUTATION_CAPABILITY membership.change_role -> role_mutation.
- ROLE-01 already forbids changeRole on store; gate must deny mutation ids.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] synthetic role-mutation id → deny

### Где менять
- `packages/core/src/roleGate/`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
