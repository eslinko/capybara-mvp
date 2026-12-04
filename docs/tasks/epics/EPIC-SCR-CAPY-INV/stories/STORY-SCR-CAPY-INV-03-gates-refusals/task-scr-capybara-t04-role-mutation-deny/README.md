## Task workspace — `task-scr-capybara-t04-role-mutation-deny`

- Story: [`../STORY-SCR-CAPY-INV-03-gates-refusals.md`](../STORY-SCR-CAPY-INV-03-gates-refusals.md)
- Prerequisite: INV-01 Present · soft INV-02 · refusal harness Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000060-20261120-capy-inv-03-gates-refusals`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-03 · `task-scr-capybara-t04-role-mutation-deny`  
**Scaffolded:** 2026-11-20T11:46:54Z  
---

## Task: tests — Role mutation deny

### Цель
- Implemented: INV-03 P3 2026-11-20T11:49:40Z · npm test 396 · invite refusal matrix + CLI residual

No API to change Invite.role or membership role. AC-M07.

Target zone: harden/document `packages/core/src/invite/` refusal paths · reuse DualAuthGate/RoleGate/MembershipStore. Tests: `tests/unit/` refusal matrix (name TBD P3).

### Code Facts
- Invite refusal harness (dedicated matrix): **Absent** as-of scaffold.
- Present: createInvite gates, assertInviteeNoFamilyCaps (INV-02), InviteStore role immutable, MembershipStore address conflict.

### AC/DoD
- [x] Invite.changeRole/setRole throw immutable
- [x] MembershipStore.changeRole/setRole throw immutable

### Где менять
- `packages/core/src/invite/` (extend JSDoc / thin helpers if needed)
- tests under `tests/unit/`
- reuse: MembershipStore, DualAuthGate, RoleGate

### Out of scope
- Soft-disable/hard delete; adding `family.invite_member` RoleGate id; invent DDL; claim CLI invite Done.

### Проверка
`cd capybara && npm test`
