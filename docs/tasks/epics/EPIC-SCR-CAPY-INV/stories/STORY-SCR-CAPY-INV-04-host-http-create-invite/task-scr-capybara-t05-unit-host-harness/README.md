## Task workspace — `task-scr-capybara-t05-unit-host-harness`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: t01–t04 host compose + surface

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:09:37Z  
**Wave:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-04 · `task-scr-capybara-t05-unit-host-harness`  
**Scaffolded:** 2026-11-25T15:05:20Z  
---

## Task: test — Unit/host harness

### Цель
AC-M01/M02/M04/M05: parent create; co-parent `role=parent`; empty `to`; non-bootstrapped deny.

### Code Facts
- Host auth unit harness Present — e.g. `tests/unit/host-auth-http-bootstrap.test.js` pattern
- Core invite units Present — `tests/unit/invite-*.test.js`

### AC/DoD
- [x] AC-G3-01…04 covered by host harness (parent create · co-parent · deny paths · invite lookup feed)
- [x] AC-G3-05: Docs/unit alone ≠ claim family onboarding Done (honesty in gate/run-summary)

### Где менять
- `tests/unit/` host invite harness (name TBD P3)
- reuse authPort / membership inject patterns from host auth tests

### Out of scope
- Live MetaMask / Railway invent Pass · family onboarding Done claim · INV-05 bind

### Проверка
`cd capybara && npm test` · gate honesty AC-G3-05.
