## Task workspace — `task-scr-capybara-t02-wire-dualauth-rolegate`

- Story: [`../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`](../STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md)
- Prerequisite: t01 route surface

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000069-20261122-capy-edge-03-capability-probe-profile-self`  
**Skill declared:** secure-code-guardian  
**Decision Ref:** backlog EDGE-03 · `task-scr-capybara-t02-wire-dualauth-rolegate`  
**Scaffolded:** 2026-11-22T11:35:38Z  
---

## Task: implement — Wire DualAuthGate → RoleGate/CatalogAlias

### Цель
Order: DualAuthGate → RoleGate/CatalogAlias. Fail-closed unauth (AC-I01). Authed → ACL on `profile.self` (AC-I02). Client-claimed role ignored.

### Code Facts
- DualAuthGate Present: `packages/core/src/auth/dualAuthGate.js`
- `runWithDualAuthThenRoleGate` Present
- RoleGate/CatalogAlias Present: `packages/core/src/roleGate/`

### AC/DoD
- [ ] Unauthenticated probe → denied (AC-I01)
- [ ] With valid dual-auth session → RoleGate/CatalogAlias on `profile.self` (AC-I02)
- [ ] Client-claimed role ignored

### Где менять
- host probe handler wire to core gates
- same `npm start` process

### Out of scope
- Trust client role · other capability ids · REQ-09 live Supabase invent.

### Проверка
`cd capybara && npm test`
