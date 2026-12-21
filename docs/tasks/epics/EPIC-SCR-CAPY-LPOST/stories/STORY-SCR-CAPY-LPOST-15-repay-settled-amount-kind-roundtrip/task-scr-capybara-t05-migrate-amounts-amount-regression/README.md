## Task workspace — `task-scr-capybara-t05-migrate-amounts-amount-regression`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P1
**Сложность:** M
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t05** · AC-L15-04 · AC-L15-05
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: test — migrate `amounts.amount` regression

### Purpose
File migrate NDJSON with nested `amounts.amount` still writes event amount and posting amount.

### Code Facts
- [`ledgerJsonMigratePlan.js`](../../../../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L724 · L739–740 · **Present**

### AC/DoD
- [x] **AC-L15-04:** fixture with nested `amounts.amount` behavior preserved
- [x] **AC-L15-05:** orphan gate not weakened
- [x] Soft≠Live · ≠ Live Pass

### Where to change (P2)
- `capybara/tests/unit/` migrate/plan fixtures for repay-settled

### Verification (P2)
```bash
cd capybara && npm test -- --grep LPOST-15
```