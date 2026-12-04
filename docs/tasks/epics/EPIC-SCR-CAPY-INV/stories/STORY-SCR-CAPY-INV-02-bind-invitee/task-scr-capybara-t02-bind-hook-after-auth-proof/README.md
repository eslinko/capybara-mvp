## Task workspace — `task-scr-capybara-t02-bind-hook-after-auth-proof`

- Story: [`../STORY-SCR-CAPY-INV-02-bind-invitee.md`](../STORY-SCR-CAPY-INV-02-bind-invitee.md)
- Prerequisite: INV-01 Invite Present · Invite→Membership bind Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000059-20261120-capy-inv-02-bind-invitee`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-02 · `task-scr-capybara-t02-bind-hook-after-auth-proof`  
**Scaffolded:** 2026-11-20T11:40:07Z  
---

## Task: implement — Bind hook after AUTH proof

### Цель
- Implemented: INV-02 P3 2026-11-20T11:43:26Z · npm test 388 · `packages/core/src/invite/` + `tests/unit/invite-bind-invitee.test.js`

Reuse verifyAddressProof / bindAddressToAuthUser / bearer; proof address must equal Invite.`to`.

Target zone: extend `packages/core/src/invite/` · reuse `packages/core/src/auth/` · MembershipStore · actorContext. Tests under `tests/unit/` (bind invitee suite; name TBD P3).

### Code Facts
- Invite→Membership bind: **Absent** as-of scaffold.
- Present: `packages/core/src/invite/` (INV-01), `packages/core/src/auth/`, MembershipStore.addMembership, buildActorContext.

### AC/DoD
- [x] bind requires AddressProof address == Invite.to
- [x] reuses AUTH modules; no SIWE/bearer fork

### Где менять
- `packages/core/src/invite/` (extend)
- reuse: auth challenge/verify/bind/bearer, MembershipStore, actorContext, RoleGate (pre-accept deny)

### Out of scope
- createInvite (INV-01); live MetaMask-only Done; catalog expand; invent opaque invite token; invent DDL.

### Проверка
`cd capybara && npm test`
