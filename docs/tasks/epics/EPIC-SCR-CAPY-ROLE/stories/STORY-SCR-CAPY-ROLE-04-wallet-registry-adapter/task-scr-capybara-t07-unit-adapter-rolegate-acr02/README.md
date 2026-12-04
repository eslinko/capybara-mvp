## Task workspace — `task-scr-capybara-t07-unit-adapter-rolegate-acr02`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t07-unit-adapter-rolegate-acr02`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Unit adapter + RoleGate + AC-R02 bridge

### Цель
Unit file tests/unit/wallet-registry-membership-adapter.test.js — adapter→gate; ≥2 without name-as-sole-id.

### Code Facts
- Implemented: tests/unit/wallet-registry-membership-adapter.test.js · npm test 340 passing.
- mocha/chai under tests/unit/.
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] Map three wallet names → roles/addresses
- [x] RoleGate accepts adapter ActorContext
- [x] AC-R02: model still allows ≥2 without literal names as sole identity
- [x] npm test green

### Где менять
- `tests/unit/wallet-registry-membership-adapter.test.js`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
