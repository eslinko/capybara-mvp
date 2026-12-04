## Task workspace — `task-scr-capybara-t04-fail-closed-cases`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: t03 wire core createInvite

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:09:37Z  
**Wave:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-04 · `task-scr-capybara-t04-fail-closed-cases`  
**Scaffolded:** 2026-11-25T15:05:20Z  
---

## Task: implement — Fail-closed cases

### Цель
Non-parent / unauth / non-bootstrapped → deny (AC-M01/M05).

### Code Facts
- Core refusals Present (INV-03) — `packages/core/src/invite/` + `tests/unit/invite-gates-refusals.test.js`
- Arch — `docs/architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md`

### AC/DoD
- [x] AC-G3-02: Non-parent / unauthenticated / non-bootstrapped family → deny (AC-M01/M05)

### Где менять
- host HTTP surface fail-closed mapping (status/body honesty)
- reuse core `createInvite` denials — do not weaken gates

### Out of scope
- Soft-disable · invent new RoleGate id · CLI ungated `addMembership` as Pass

### Проверка
Unauth / non-parent / non-bootstrapped host calls deny.
