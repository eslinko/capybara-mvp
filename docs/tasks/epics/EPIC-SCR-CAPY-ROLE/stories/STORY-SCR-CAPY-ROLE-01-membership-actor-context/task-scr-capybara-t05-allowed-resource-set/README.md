## Task workspace — `task-scr-capybara-t05-allowed-resource-set`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: t01–t04

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t05  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: Allowed resource set helper

### Цель
Child=self; parent=family members — pure domain helper, **no RoleGate yet** (AC-R04 prep).

### Code Facts
- `packages/core/src/membership/allowedResources.js` — `allowedResourceSet(actor, familyMemberships)`.
- No RoleGate / enforcement wiring.

### AC/DoD
- [x] Helper: child → self; parent → family members (prep only; RoleGate OOS)

### Где менять
- `capybara/packages/core/src/membership/allowedResources.js`

### Out of scope
- RoleGate enforcement (ROLE-02); CLI adapter; attribution.

### Проверка
`membership-actor-context.test.js` allowed resource set; `npm test` 316 passing.
