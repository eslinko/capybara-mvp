## Task workspace — `task-scr-capybara-t04-failclosed-missing-bind-gfl`

- Story: [`../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md)
- Prerequisite: t01 · t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done Soft≠Live  
**Done Soft≠Live:** `2026-12-07T16:39:25Z`  
**Wave:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-07 t04 · AC-N07  
**Scaffolded:** `2026-12-07T16:36:19Z`  
---

## Task: tests — FailClosed missing bind on gfl_reality

### Purpose
Assert FailClosed on `gfl_reality` when membership/`user_id` absent for append bind path (store + writers).

### Code Facts
- Present: `packages/core/src/journals/PostgresJournalStore.js` — FailClosed semantics
- Present: `resolveJournalBindOrNull` / `throwBindRequired` in `membershipBindLookup.js`
- Present: `jnorm03` soft unit for missing-bind pattern (`t07-soft-unit-missing-bind-failclosed`)

### AC/DoD
- [x] AC-BIND-03: FailClosed on `gfl_reality` without membership/`user_id`
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- Soft unit(s) under `capybara/tests/unit/` aligned with t03 file or sibling describe block

### Out of scope
- Live env smoke · invent Live Pass

### Verification
```bash
cd capybara && npm test -- --grep JNORM-07
```