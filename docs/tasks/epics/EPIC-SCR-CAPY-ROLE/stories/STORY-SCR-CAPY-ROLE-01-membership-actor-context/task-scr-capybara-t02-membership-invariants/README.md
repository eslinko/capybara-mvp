## Task workspace — `task-scr-capybara-t02-membership-invariants`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: t01 store

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t02  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: Membership invariants

### Цель
role ∈ {parent,child}; address → one role globally; role immutable (нет API смены role).

### Code Facts
- `packages/core/src/membership/roles.js` — `assertRole` / `isRole` / `ROLES`.
- `MembershipStore.addMembership` enforces address→role map; conflict → `EMEMBERSHIP_ADDRESS_ROLE_CONFLICT`.
- `changeRole` / `setRole` throw `EMEMBERSHIP_ROLE_IMMUTABLE` (AC-R08).

### AC/DoD
- [x] Unit: только роли parent|child (AC-R01)
- [x] Unit: один address не может получить разные roles (AC-R07)
- [x] Unit: нет API/capability смены role (AC-R08)

### Где менять
- `capybara/packages/core/src/membership/`

### Out of scope
- RoleGate wiring; multi-family (t03); ActorContext builder (t04); WalletRegistry adapter.

### Проверка
`membership-actor-context.test.js` AC-R01/R07/R08; `npm test` 316 passing.
