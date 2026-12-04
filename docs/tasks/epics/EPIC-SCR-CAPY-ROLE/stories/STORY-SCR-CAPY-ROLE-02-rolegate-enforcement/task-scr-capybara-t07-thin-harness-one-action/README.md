## Task workspace — `task-scr-capybara-t07-thin-harness-one-action`

- Story: [`../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`](../STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md)
- Prerequisite: ROLE-01 Done · membership Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:01:01Z  
**Wave:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-02 · `task-scr-capybara-t07-thin-harness-one-action`  
**Scaffolded:** 2026-11-19T21:57:01Z  
---

## Task: implement — Thin harness one action path

### Цель
Action path runs only after allow. **Wire lock:** export `runWithRoleGate` (+ optional one call-site candidate in `packages/core/src/actions/index.js`). No full CLI rewrite. UI bypass OOS.

### Code Facts
- Implemented: runWithRoleGate + CapybaraActionsManager.action6DebtLedgerGated.
- Actions use CAPYBARA_WALLET without membership gate today.
- Verified Absent RoleGate module under core (as-of scaffold).

### AC/DoD
- [x] harness/stub Action.execute only after allow
- [x] deny path has no Action side effects

### Где менять
- `packages/core/src/roleGate/ · packages/core/src/actions/index.js (thin)`

### Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; WalletRegistry adapter (ROLE-04); ROLE-03 attribution; invent Supabase; full CLI rewrite; UI privilege bypass.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/role-gate-enforcement.test.js` (t08) and/or focused asserts for this task.
