## Task workspace — `task-scr-capybara-t02-verify-two-address-proofs`

- Story: [`../STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md`](../STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md)
- Prerequisite: AUTH-01…03 Present · Bootstrap module Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000057-20261120-capy-auth-04-bootstrap-pool-founder`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-04 · `task-scr-capybara-t02-verify-two-address-proofs`  
**Scaffolded:** 2026-11-20T09:02:18Z  
---

## Task: implement — Verify two AddressProofs via AUTH-01

### Цель
- Implemented: AUTH-04 P3 2026-11-20T09:05:37Z · npm test 370 passing · bootstrapPoolAndFounder · `tests/unit/auth-bootstrap-pool-founder.test.js`

Verify pool + parent AddressProofs; same or different addresses allowed (AC-A06).

### Code Facts
- AUTH-01…03 Present under `packages/core/src/auth/`.
- MembershipStore createFamily/addMembership/bindUserId Present.
- Bootstrap Absent as-of scaffold.
- Target zone lock: `packages/core/src/auth/` · tests `tests/unit/auth-bootstrap-pool-founder.test.js`
- No invent DDL / Railway YAML / invite.

### AC/DoD
- [x] Both proofs verified via AUTH-01 seams
- [x] Same-address and diff-address paths accepted when proofs valid

### Где менять
- `packages/core/src/auth/`

### Out of scope
- Invite (REQ-05); Railway deploy YAML; address rebind; custody/money-sign; invent Supabase DDL.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/auth-bootstrap-pool-founder.test.js` (t06) and/or focused asserts for this task.
