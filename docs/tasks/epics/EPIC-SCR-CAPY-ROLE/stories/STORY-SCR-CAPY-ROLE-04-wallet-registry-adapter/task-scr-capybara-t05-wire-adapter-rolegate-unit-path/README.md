## Task workspace — `task-scr-capybara-t05-wire-adapter-rolegate-unit-path`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t05-wire-adapter-rolegate-unit-path`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Wire adapter to RoleGate unit path

### Цель
CAPYBARA_WALLET / wallet name → ActorContext → RoleGate (unit path; no full CLI rewrite).

### Code Facts
- Implemented: adapter ActorContext → RoleGate decide/runWithRoleGate allow.
- roleGate Present (ROLE-02).
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] Unit path: adapter ActorContext accepted by decide/runWithRoleGate
- [x] No rewrite of all actions

### Где менять
- `packages/core/src/membership/walletRegistryAdapter.js · roleGate`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
