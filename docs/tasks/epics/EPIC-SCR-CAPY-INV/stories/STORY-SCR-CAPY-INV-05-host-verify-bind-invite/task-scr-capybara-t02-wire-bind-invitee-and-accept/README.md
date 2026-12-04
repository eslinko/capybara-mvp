## Task workspace — `task-scr-capybara-t02-wire-bind-invitee-and-accept`

- Story: [`../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md)
- Prerequisite: t01 resolve open Invite (or same wave compose)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-25T15:32:18Z  
**Wave:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-05 · `task-scr-capybara-t02-wire-bind-invitee-and-accept`  
**Scaffolded:** 2026-11-25T15:28:35Z  
---

## Task: implement — Wire bindInviteeAndAccept

### Цель
Accept → Membership + Invite.role + Auth `userId` + Invite accepted (AC-M03). Reuse AUTH bind; no fork.

### Code Facts
- Core `bindInviteeAndAccept` Present — `packages/core/src/invite/` (INV-02)
- Host `POST /auth/verify` does **not** call bind (G4) — `host/authHttp.js`

### AC/DoD
- [x] AC-G4-01: Open invite + valid Sign/verify for `to` → Membership with Invite.role + Auth `userId` + Invite accepted
- [x] AC-G4-03: Proof/`to` mismatch → deny accept
- [x] AC-G4-05: Client-claimed role ignored

### Где менять
- `host/authHttp.js` verify success path → core `bindInviteeAndAccept`
- reuse AUTH bind / Invite.role — never client-claimed role

### Out of scope
- Reimplement DualAuth · opaque token · role change invent

### Проверка
Open invite + valid proof → membership role from Invite; mismatch deny; client role ignored.
