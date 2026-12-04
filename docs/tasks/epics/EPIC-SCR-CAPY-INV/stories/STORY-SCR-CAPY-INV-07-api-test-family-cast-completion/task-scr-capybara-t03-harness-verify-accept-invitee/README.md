## Task workspace — `task-scr-capybara-t03-harness-verify-accept-invitee`

- Story: [`../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`](../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md)
- Prerequisite: INV-05 Present · t02 soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:55:24Z  
**Wave:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-07 · `task-scr-capybara-t03-harness-verify-accept-invitee`  
**Scaffolded:** 2026-11-26T10:51:18Z  
---

## Task: implement — Harness verify-accept invitee

### Цель
Harness or documented path: verify-accept invitee → membership role from Invite. INV-05 Present · arch-05/02.

### Code Facts
- INV-05 bind-invite Present on host verify path
- Role frozen on Invite → membership after accept

### AC/DoD
- [x] AC-P07 (invite+accept path for cast roles)
- [x] Uses Present INV-05 contracts (no parallel accept invent)

### Где менять
- harness and/or documented verify-accept path · reuse INV-05

### Out of scope
- Invent new accept API · invent live MetaMask Pass · invent family onboarding Done

### Проверка
Role from Invite after accept in harness or documented path.

### Evidence
- `tests/unit/inv07-family-cast-completion.test.js` — verify → `inviteAccepted` · `membershipRole` from Invite for cast
