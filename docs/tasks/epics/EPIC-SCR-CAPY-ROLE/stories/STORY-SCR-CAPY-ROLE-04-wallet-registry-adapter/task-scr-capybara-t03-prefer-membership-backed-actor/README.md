## Task workspace — `task-scr-capybara-t03-prefer-membership-backed-actor`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t03-prefer-membership-backed-actor`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Prefer Membership-backed actor

### Цель
When Membership-backed actor Present, prefer it; adapter is fallback only.

### Code Facts
- Implemented: preferredActor wins over wallet-name seed.
- Arch DP3-B step 4.
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] API prefers explicit Membership actor over wallet-name seed when both available
- [x] Fallback still seeds from wallet name

### Где менять
- `packages/core/src/membership/walletRegistryAdapter.js`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
