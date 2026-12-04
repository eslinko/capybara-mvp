## Task workspace — `task-scr-capybara-t02-rolegate-allow-deny`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t02-rolegate-allow-deny`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — RoleGate allow|deny API

### Цель
`RoleGate(actor, capabilityId, resourceScope) → allow|deny` fail-closed before Action (DP1-B).

### Code Facts
- Implemented: capybara/packages/core/src/roleGate/decide.js — fail-closed decide().
- No RoleGate module Present; membership ActorContext Present (ROLE-01).
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] API returns allow|deny
- [x] deny is fail-closed (no Action side effects on deny path)

### Где менять
- `packages/core/src/roleGate/`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
