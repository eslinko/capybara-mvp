## Task workspace — `task-scr-capybara-t05-unit-host-harness`

- Story: [`../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](../STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md)
- Prerequisite: t01–t04 host verify compose

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-25T15:32:18Z  
**Wave:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-05 · `task-scr-capybara-t05-unit-host-harness`  
**Scaffolded:** 2026-11-25T15:28:35Z  
---

## Task: test — Unit/host harness

### Цель
AC-M03/M06: accept happy path; mismatch deny; no-invite Auth-only; client-claimed role ignored.

### Code Facts
- Host auth/invite harness patterns Present — `tests/unit/host-*.test.js`
- Core invite units Present — `tests/unit/invite-*.test.js`

### AC/DoD
- [x] AC-G4-01…05 covered by host harness (accept · Auth-only · mismatch · AC-M06 · client role ignored)
- [x] npm test alone ≠ invent family onboarding Done (honesty in gate/run-summary)

### Где менять
- `tests/unit/` host verify+invite harness (name TBD P3)
- reuse authPort / InviteStore / Membership inject patterns

### Out of scope
- Live MetaMask invent Pass · opaque token · family onboarding Done claim

### Проверка
`cd capybara && npm test` · gate honesty.
