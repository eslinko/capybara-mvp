## Task workspace — `task-scr-capybara-t02-http-create-invite-surface`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: t01 InviteStore mounted (or same wave compose)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:09:37Z  
**Wave:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-04 · `task-scr-capybara-t02-http-create-invite-surface`  
**Scaffolded:** 2026-11-25T15:05:20Z  
---

## Task: implement — HTTP createInvite surface

### Цель
Bearer parent can create open Invite (`to` + `role` + family). Namespace TBD implement; contract locked.

### Code Facts
- Host `/invite*` Absent (scenario Step 2 / gap G3)
- Arch compose pointer — `docs/architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md`
- Identity HTTP edge Present — `host/authHttp.js`

### AC/DoD
- [x] AC-G3-01: Parent with valid Bearer can create open Invite for `to` + `role` on host HTTP
- [x] AC-G3-04: Invite visible for later accept by `to` address (feeds INV-05)

### Где менять
- `host/` composition (arch-08) — namespace TBD at implement (do not invent path as AC)

### Out of scope
- Opaque token · new RoleGate id · INV-05 verify→accept · invent DDL

### Проверка
Parent Bearer → open Invite stored; invitee `to` can be looked up later (INV-05 feed).
