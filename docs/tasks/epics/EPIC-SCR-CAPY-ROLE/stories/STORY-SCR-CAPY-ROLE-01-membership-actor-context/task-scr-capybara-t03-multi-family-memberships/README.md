## Task workspace — `task-scr-capybara-t03-multi-family-memberships`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t03  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: Multi-family memberships

### Цель
Same userId → several Memberships (different familyId).

### Code Facts
- `MembershipStore.listMembershipsByUserId` returns all memberships for a userId.
- Same address + same role across families allowed; different roles still blocked (t02).

### AC/DoD
- [x] Unit: один user — несколько Memberships (AC-R06)

### Где менять
- `capybara/packages/core/src/membership/MembershipStore.js`

### Out of scope
- RoleGate; ActorContext (t04); WalletRegistry adapter.

### Проверка
`membership-actor-context.test.js` multi-family; `npm test` 316 passing.
