## Task workspace — `task-scr-capybara-t06-doc-note-tech-debt`

- Story: [`../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`](../STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:12:08Z  
**Wave:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-04 · `task-scr-capybara-t06-doc-note-tech-debt`  
**Scaffolded:** 2026-11-19T22:08:54Z  
---

## Task: implement — Doc note tech debt

### Цель
Document adapter as temporary tech debt; removal date Unknown (U3).

### Code Facts
- Implemented: docs/ARCHITECTURE.md section 7 adapter deprecation + module header Unknown removal.
- Arch Deprecation section.
- Verified as-of scaffold: WalletRegistry fixed names Present; Membership/RoleGate Present.

### AC/DoD
- [x] Deprecation note Present in docs/ARCHITECTURE.md and/or adapter module header
- [x] Removal date stated Unknown — no invented calendar date

### Где менять
- `docs/ARCHITECTURE.md · packages/core/src/membership/walletRegistryAdapter.js`

### Out of scope
- Deleting `.env` keys; custody change; invent Supabase; permanent dual ungated CLI; rewriting all actions; invent multi-parent seed algorithm beyond default-family bridge.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/wallet-registry-membership-adapter.test.js` (t07) and/or focused asserts for this task.
