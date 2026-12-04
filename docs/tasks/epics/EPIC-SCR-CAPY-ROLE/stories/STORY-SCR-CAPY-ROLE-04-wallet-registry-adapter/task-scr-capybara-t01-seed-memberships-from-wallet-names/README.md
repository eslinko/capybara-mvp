## Task workspace — `task-scr-capybara-t01-seed-memberships-from-wallet-names`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t01-seed-memberships-from-wallet-names`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Seed Memberships from wallet names

### Цель
Map tristan|bastian|parent + config addresses → seed Membership(s) in one default family.

### Code Facts
- Implemented: walletRegistryAdapter.seedMembershipsFromWalletNames — parent/tristan/bastian → Memberships.
- WalletRegistry.js:5-6 fixed names; config parent/tristan/bastian addresses Present.
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] parent → role parent; tristan/bastian → role child with config addresses
- [x] Single default family id for adapter seed

### Где менять
- `packages/core/src/membership/walletRegistryAdapter.js`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
