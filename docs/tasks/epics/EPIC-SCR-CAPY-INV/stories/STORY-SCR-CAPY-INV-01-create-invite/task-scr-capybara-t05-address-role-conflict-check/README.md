## Task workspace — `task-scr-capybara-t05-address-role-conflict-check`

- Story: [`../STORY-SCR-CAPY-INV-01-create-invite.md`](../STORY-SCR-CAPY-INV-01-create-invite.md)
- Prerequisite: soft ROLE+AUTH Done · Invite Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000058-20261120-capy-inv-01-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-01 · `task-scr-capybara-t05-address-role-conflict-check`  
**Scaffolded:** 2026-11-20T11:29:48Z  
---

## Task: implement — Address↔role conflict check

### Цель
- Implemented: INV-01 P3 2026-11-20T11:36:57Z · npm test 381 · `packages/core/src/invite/` + `tests/unit/invite-create-invite.test.js`

Deny if `to` already bound to conflicting role/membership/open invite. FR-M03 / ROLE invariant.

Target zone lock: `packages/core/src/invite/` · tests `tests/unit/` (invite createInvite suite; name TBD P3).

### Code Facts
- Invite entity / createInvite: **Absent** as-of scaffold (REQ §0 / backlog Verified).
- Present deps: `packages/core/src/membership/` (normalizeAddress, bootstrapped), `packages/core/src/roleGate/capabilities.js` (`family.members_settings`), `packages/core/src/auth/` DualAuthGate.

### AC/DoD
- [x] conflicting existing membership/role → deny
- [x] open invite conflict for same to/family → deny

### Где менять
- `packages/core/src/invite/` (new)
- reuse: `packages/core/src/membership/normalize.js`, MembershipStore bootstrapped helpers, DualAuthGate, capabilities

### Out of scope
- Bind / activate membership (INV-02); full refusal harness (INV-03); soft-disable; AUTH crypto; invent opaque invite token; new RoleGate id `family.invite_member`; invent DDL / Railway YAML.

### Проверка
`cd capybara && npm test`
