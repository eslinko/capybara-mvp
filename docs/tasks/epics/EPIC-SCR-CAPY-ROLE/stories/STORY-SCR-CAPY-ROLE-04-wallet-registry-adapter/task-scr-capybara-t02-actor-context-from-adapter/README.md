## Task workspace — `task-scr-capybara-t02-actor-context-from-adapter`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t02-actor-context-from-adapter`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — ActorContext from adapter

### Цель
Build ActorContext from adapter-seeded Membership when Membership persistence Absent.

### Code Facts
- Implemented: resolveActorContextFromAdapter / resolveActorContextFromEnvWallet.
- buildActorContext Present (ROLE-01).
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] Adapter returns ActorContext for a wallet name
- [x] Works without Supabase / persistence invent

### Где менять
- `packages/core/src/membership/walletRegistryAdapter.js`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
