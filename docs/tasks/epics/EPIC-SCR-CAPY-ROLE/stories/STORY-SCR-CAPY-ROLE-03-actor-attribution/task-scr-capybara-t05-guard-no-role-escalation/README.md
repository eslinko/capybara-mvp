## Task workspace — `task-scr-capybara-t05-guard-no-role-escalation`

- Story: [`../STORY-SCR-CAPY-ROLE-03-actor-attribution.md`](../STORY-SCR-CAPY-ROLE-03-actor-attribution.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:06:25Z  
**Wave:** `pkg-000052-20261119-capy-role-03-actor-attribution`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-03 · `task-scr-capybara-t05-guard-no-role-escalation`  
**Scaffolded:** 2026-11-19T22:03:34Z  
---

## Task: implement — Guard no role-escalation

### Цель
Attribution wiring must not open role-mutation / privilege escalation (AC-R08).

### Code Facts
- Implemented: RoleGate deny membership.change_role; MembershipStore.changeRole still throws.
- ROLE-02 denies membership.change_role; ROLE-01 forbids changeRole on store.
- Weak attribution still at ActivityPayoutAction.js:370 as-of scaffold (literal parent).

### AC/DoD
- [x] No new API to change membership role via attribution path
- [x] Unit asserts no escalation / mutation capability

### Где менять
- `packages/core/src/actions/ActivityPayoutAction.js · roleGate / membership (guards)`

### Out of scope
- Full journal-writer sweep; historical NDJSON rewrite; dual-auth beyond ActorContext; ROLE-04 wallet adapter; invent Supabase; child-only paths; full CLI rewrite.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/activity-payout-actor-attribution.test.js` (t04) and/or focused asserts for this task.
