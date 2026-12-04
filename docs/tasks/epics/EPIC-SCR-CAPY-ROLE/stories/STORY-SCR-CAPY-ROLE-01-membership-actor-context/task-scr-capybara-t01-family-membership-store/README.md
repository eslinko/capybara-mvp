## Task workspace — `task-scr-capybara-t01-family-membership-store`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t01  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: In-memory / fixture Family + Membership store

### Цель
Store без Supabase; persistence Unknown → REQ-04. Logical entities Family + Membership в core (in-memory или test fixture).

### Code Facts
- Implemented: `packages/core/src/membership/MembershipStore.js` (`createFamily`, `addMembership`, list/get helpers).
- Export: `packages/core/src/membership/index.js` · wired in `packages/core/src/index.js` as `membership`.
- WalletRegistry names unchanged (`WalletRegistry.js:5-6`); adapter OOS.

### AC/DoD
- [x] Prep store for AC-R01/R02 fixtures (entities exist without Supabase schema)

### Где менять
- `capybara/packages/core/src/membership/`

### Out of scope
- RoleGate; dual-auth; invite; WalletRegistry adapter; attribution journal; REQ-06 catalog; invent Supabase schema.

### Проверка
`tests/unit/membership-actor-context.test.js` — store fixtures; `npm test` 316 passing.
