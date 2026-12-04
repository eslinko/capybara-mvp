## Task workspace — `task-scr-capybara-t03-no-invite-auth-only-path`

- Story: [`../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md)
- Prerequisite: t01–t02 verify compose

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-25T15:32:18Z  
**Wave:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-05 · `task-scr-capybara-t03-no-invite-auth-only-path`  
**Scaffolded:** 2026-11-25T15:28:35Z  
---

## Task: implement — No-invite Auth-only path

### Цель
Absent open invite → verify stays Auth+session only (no silent membership).

### Code Facts
- Present verify = Auth+session — `host/authHttp.js`
- Must preserve Auth-only when no open Invite (AC-G4-02)

### AC/DoD
- [x] AC-G4-02: No open invite → verify remains Auth-only (no silent membership invent)

### Где менять
- `host/authHttp.js` — branch when `findOpenInviteByTo` returns none
- do not invent membership without Invite

### Out of scope
- Silent membership invent · opaque token · invent IdP

### Проверка
Valid proof without open Invite → Auth/session only; no Membership invent.
