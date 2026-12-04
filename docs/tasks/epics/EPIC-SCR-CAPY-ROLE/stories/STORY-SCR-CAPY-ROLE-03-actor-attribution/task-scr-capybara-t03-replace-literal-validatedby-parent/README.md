## Task workspace — `task-scr-capybara-t03-replace-literal-validatedby-parent`

- Story: [`../STORY-SCR-CAPY-ROLE-03-actor-attribution.md`](../STORY-SCR-CAPY-ROLE-03-actor-attribution.md)
- Prerequisite: ROLE-01 Done · ROLE-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-19T22:06:25Z  
**Wave:** `pkg-000052-20261119-capy-role-03-actor-attribution`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-03 · `task-scr-capybara-t03-replace-literal-validatedby-parent`  
**Scaffolded:** 2026-11-19T22:03:34Z  
---

## Task: implement — Replace literal validatedBy parent

### Цель
New journal writes use actor fields instead of literal validatedBy: 'parent' at ActivityPayoutAction.js:370.

### Code Facts
- Implemented: validatedBy: resolveValidatedBy(this.actor) at ActivityPayoutAction journal write.
- Verified weak attribution at ActivityPayoutAction.js:370.
- Weak attribution still at ActivityPayoutAction.js:370 as-of scaffold (literal parent).

### AC/DoD
- [x] New writes include concrete membershipId (not literal parent string alone)
- [x] Historical NDJSON rewrite OOS

### Где менять
- `packages/core/src/actions/ActivityPayoutAction.js`

### Out of scope
- Full journal-writer sweep; historical NDJSON rewrite; dual-auth beyond ActorContext; ROLE-04 wallet adapter; invent Supabase; child-only paths; full CLI rewrite.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/activity-payout-actor-attribution.test.js` (t04) and/or focused asserts for this task.
