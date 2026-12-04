## Task workspace — `task-scr-capybara-t04-actor-context-builder`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t04  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: ActorContext builder

### Цель
ActorContext: membershipId, role, address, familyId; optional userId slot unused until REQ-04.

### Code Facts
- `packages/core/src/membership/actorContext.js` — `buildActorContext(membership)`.
- Copies `userId` only when present; does not invent.

### AC/DoD
- [x] Builder yields ActorContext with membershipId, role, address, familyId (Scope)

### Где менять
- `capybara/packages/core/src/membership/actorContext.js`

### Out of scope
- RoleGate; dual-auth; persistence / REQ-04 userId wiring; attribution journal.

### Проверка
`membership-actor-context.test.js` ActorContext builder; `npm test` 316 passing.
