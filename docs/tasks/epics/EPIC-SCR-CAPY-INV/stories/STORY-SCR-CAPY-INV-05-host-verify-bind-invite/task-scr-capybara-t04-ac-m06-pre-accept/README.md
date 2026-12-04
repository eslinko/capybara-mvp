## Task workspace — `task-scr-capybara-t04-ac-m06-pre-accept`

- Story: [`../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md)
- Prerequisite: t01–t03 verify/invite branches

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-25T15:32:18Z  
**Wave:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-05 · `task-scr-capybara-t04-ac-m06-pre-accept`  
**Scaffolded:** 2026-11-25T15:28:35Z  
---

## Task: implement — AC-M06 pre-accept

### Цель
Open Invite alone never grants family capabilities. **As-is:** `assertInviteeNoFamilyCaps`.

### Code Facts
- `assertInviteeNoFamilyCaps` Present (core)
- Until accept: invitee must not receive family capabilities (AC-M06 / AC-G4-04)

### AC/DoD
- [x] AC-G4-04: Pre-accept: no family capability grant from open Invite alone (AC-M06)

### Где менять
- host verify / capability path — reuse `assertInviteeNoFamilyCaps`
- ensure open Invite without accept ≠ family caps

### Out of scope
- Soft-disable invent · catalog invent · opaque token

### Проверка
Open Invite pre-accept → no family capability grant.
