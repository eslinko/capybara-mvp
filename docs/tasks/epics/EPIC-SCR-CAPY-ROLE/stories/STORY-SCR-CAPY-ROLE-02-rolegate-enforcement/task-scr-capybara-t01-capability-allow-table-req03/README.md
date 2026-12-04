## Task workspace — `task-scr-capybara-t01-capability-allow-table-req03`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t01-capability-allow-table-req03`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Capability allow table from REQ-03 §3

### Цель
Stable capabilityId strings **only** for REQ-03 §3 matrix rows (not full REQ-06). Module under `packages/core/src/roleGate/`.

### Code Facts
- Implemented: capybara/packages/core/src/roleGate/capabilities.js — CAPABILITIES + ALLOW_BY_ROLE for 12 REQ-03 section-3 rows.
- RoleGate Absent; REQ-03 §3 Present as SSOT rows; arch DP4-B — matrix not copied into arch package.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] capabilityId constants / table for §3 product rows only
- [x] No invent of full REQ-06 catalog

### Где менять
- `packages/core/src/roleGate/`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
