## Task workspace — `task-scr-capybara-t04-scope-check-allowed-resources`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t04-scope-check-allowed-resources`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Scope check via allowedResourceSet

### Цель
After role×capability allow, resource ∈ ROLE-01 `allowedResourceSet` (AC-R04).

### Code Facts
- Implemented: decide uses membership.allowedResourceSet; foreign child id -> scope_denied.
- `packages/core/src/membership/allowedResources.js` Present.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] child + foreign membership/resource id → deny
- [x] parent can scope family members

### Где менять
- `packages/core/src/roleGate/ + membership/allowedResources.js`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
