## Task workspace — `task-scr-capybara-t02-thread-actor-into-activity-payout`

- Story: [`../STORY-SCR-CAPY-ROLE-03-actor-attribution.md`](../STORY-SCR-CAPY-ROLE-03-actor-attribution.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:06:25Z  
**Wave:** `pkg-000052-20261119-capy-role-03-actor-attribution`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-03 · `task-scr-capybara-t02-thread-actor-into-activity-payout`  
**Scaffolded:** 2026-11-19T22:03:34Z  
---

## Task: implement — Thread ActorContext into ActivityPayout

### Цель
Pass ActorContext into representative ActivityPayoutAction on gated path only (after RoleGate allow).

### Code Facts
- Implemented: ActivityPayoutAction options.actor + CapybaraActionsManager.action4ActivityPayoutGated.
- roleGate Present (ROLE-02). Arch: Actions after gate.
- Weak attribution still at ActivityPayoutAction.js:370 as-of scaffold (literal parent).

### AC/DoD
- [x] Gated entry accepts ActorContext
- [x] Ungated/legacy path not expanded into full CLI rewrite

### Где менять
- `packages/core/src/actions/ActivityPayoutAction.js · actions/index.js (thin)`

### Out of scope
- Full journal-writer sweep; historical NDJSON rewrite; dual-auth beyond ActorContext; ROLE-04 wallet adapter; invent Supabase; child-only paths; full CLI rewrite.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/activity-payout-actor-attribution.test.js` (t04) and/or focused asserts for this task.
