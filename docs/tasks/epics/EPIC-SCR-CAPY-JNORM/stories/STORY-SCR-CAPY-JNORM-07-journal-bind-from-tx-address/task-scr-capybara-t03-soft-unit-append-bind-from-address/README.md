## Task workspace — `task-scr-capybara-t03-soft-unit-append-bind-from-address`

- Story: [`../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md)
- Prerequisite: t01 · t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done Soft≠Live  
**Done Soft≠Live:** `2026-12-07T16:39:25Z`  
**Wave:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-07 t03  
**Scaffolded:** `2026-12-07T16:36:19Z`  
---

## Task: tests — soft unit append bind from address

### Purpose
Soft harness: append with tx address + memberships fixture → store receives `user_id` (+ `family_id` when Present). Pattern: existing `tests/unit/jnorm03-store-writer-userid-bind.test.js`.

### Code Facts
- Present: `capybara/tests/unit/jnorm03-store-writer-userid-bind.test.js` — bind unit patterns
- Present: mocha via `cd capybara && npm test`

### AC/DoD
- [x] AC-BIND-01: Soft harness — append with tx address + memberships fixture → store receives `user_id` (+ `family_id` when Present)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- New or extended file under `capybara/tests/unit/` (e.g. `jnorm07-journal-bind-from-tx-address.test.js`)

### Out of scope
- Live CLI smoke · remigrate apply

### Verification
```bash
cd capybara && npm test -- --grep JNORM-07
```