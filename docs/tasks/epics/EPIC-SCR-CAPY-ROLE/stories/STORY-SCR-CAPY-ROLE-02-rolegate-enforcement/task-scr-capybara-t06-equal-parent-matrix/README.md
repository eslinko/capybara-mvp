## Task workspace — `task-scr-capybara-t06-equal-parent-matrix`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t06-equal-parent-matrix`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Equal-parent matrix allows

### Цель
Two parent memberships in same family → identical allow on representative §3 rows (AC-R03).

### Code Facts
- Implemented: Two parents identical allow on section-3 sample rows.
- REQ-03 §3 equal parents; AC-R03.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] two parents same allow outcomes on §3 sample rows

### Где менять
- `packages/core/src/roleGate/ + membership fixtures`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
