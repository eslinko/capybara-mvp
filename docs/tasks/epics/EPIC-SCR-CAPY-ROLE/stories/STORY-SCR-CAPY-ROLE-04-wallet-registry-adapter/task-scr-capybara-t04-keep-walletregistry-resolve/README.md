## Task workspace — `task-scr-capybara-t04-keep-walletregistry-resolve`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t04-keep-walletregistry-resolve`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Keep WalletRegistry.resolve

### Цель
WalletRegistry.resolve remains address/key resolver; no custody change.

### Code Facts
- Implemented: WalletRegistry.resolve unchanged — unit asserts address/privateKey.
- As-is WalletRegistry.js:22+.
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] resolve still returns address/privateKey for known names
- [x] Adapter does not replace resolve for transfers

### Где менять
- `packages/core/src/WalletRegistry.js (verify unchanged behavior)`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
