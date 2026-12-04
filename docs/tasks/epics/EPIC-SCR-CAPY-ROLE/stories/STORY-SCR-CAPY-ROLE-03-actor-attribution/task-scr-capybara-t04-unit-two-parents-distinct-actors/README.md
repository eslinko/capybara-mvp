## Task workspace — `task-scr-capybara-t04-unit-two-parents-distinct-actors`

- Story: [`../STORY-SCR-CAPY-ROLE-03-actor-attribution.md`](../STORY-SCR-CAPY-ROLE-03-actor-attribution.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:06:25Z  
**Wave:** `pkg-000052-20261119-capy-role-03-actor-attribution`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-03 · `task-scr-capybara-t04-unit-two-parents-distinct-actors`  
**Scaffolded:** 2026-11-19T22:03:34Z  
---

## Task: implement — Unit two parents distinct actor ids

### Цель
Unit/harness: two parent memberships → different actor membershipIds on otherwise equal ops (AC-R05).

### Code Facts
- Implemented: tests/unit/activity-payout-actor-attribution.test.js · two parents distinct membershipIds.
- mocha/chai under tests/unit/. APPLY lock: tests/unit/activity-payout-actor-attribution.test.js
- Weak attribution still at ActivityPayoutAction.js:370 as-of scaffold (literal parent).

### AC/DoD
- [x] Two parents → distinct membershipId on attribution payload
- [x] npm test green for new cases

### Где менять
- `tests/unit/activity-payout-actor-attribution.test.js`

### Out of scope
- Full journal-writer sweep; historical NDJSON rewrite; dual-auth beyond ActorContext; ROLE-04 wallet adapter; invent Supabase; child-only paths; full CLI rewrite.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/activity-payout-actor-attribution.test.js` (t04) and/or focused asserts for this task.
