## Task workspace — `task-scr-capybara-t03-wire-core-create-invite`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: t01–t02 host surface / store

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:09:37Z  
**Wave:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-04 · `task-scr-capybara-t03-wire-core-create-invite`  
**Scaffolded:** 2026-11-25T15:05:20Z  
---

## Task: implement — Wire core createInvite

### Цель
Reuse core gates; no reimplement DualAuth/RoleGate.

### Code Facts
- Core Present — `packages/core/src/invite/createInvite.js` (DualAuth → `family.members_settings` + bootstrapped family)
- Arch — `docs/architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`

### AC/DoD
- [x] AC-G3-01: host path uses core `createInvite` (not parallel gate invent)
- [x] AC-G3-03: Co-parent invite `role=parent` same path (AC-M04)

### Где менять
- host compose → call `createInvite` from `packages/core/src/invite/`
- reuse DualAuthGate / RoleGate / MembershipStore already on host

### Out of scope
- Reimplement DualAuth/RoleGate · new `family.invite_member` id · opaque token

### Проверка
Host createInvite path cites core module; co-parent `role=parent` accepted under same gates.
