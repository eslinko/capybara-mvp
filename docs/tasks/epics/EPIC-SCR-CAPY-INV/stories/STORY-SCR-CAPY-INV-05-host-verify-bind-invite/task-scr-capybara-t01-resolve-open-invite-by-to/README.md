## Task workspace — `task-scr-capybara-t01-resolve-open-invite-by-to`

- Story: [`../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md)
- Prerequisite: INV-04 · INV-02 core bind Present · soft WPROOF-07

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-25T15:32:18Z  
**Wave:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-05 · `task-scr-capybara-t01-resolve-open-invite-by-to`  
**Scaffolded:** 2026-11-25T15:28:35Z  
---

## Task: implement — Resolve open Invite by `to`

### Цель
After valid proof: lookup open Invite for proof address (+ family when needed). **As-is:** `findOpenInviteByTo`.

### Code Facts
- `findOpenInviteByTo` Present (core) — `packages/core/src/invite/`
- Host verify does not lookup invite (G4) — `host/authHttp.js`

### AC/DoD
- [x] AC-G4-01 (prep): open Invite resolvable by proof address after valid verify
- [x] AC-G4-02 (branch): absent open invite detectable for Auth-only path

### Где менять
- `host/authHttp.js` (verify compose) — reuse core `findOpenInviteByTo`
- Arch: `docs/architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`

### Out of scope
- Opaque token · invent createInvite · invent alternate IdP

### Проверка
After proof, host can resolve open Invite by `to` (or none).
