## Task workspace — `task-scr-capybara-t02-plan-amount-fallback`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t02** · AC-L15-01 · AC-L15-05
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: implement — plan amount fallback for debt_event

### Purpose
`debt_event.amount_raw` uses `amounts.amount ?? amount`, matching posting amount logic; kind map `repay-settled` → `repay` unchanged.

### Code Facts
- [`ledgerJsonMigratePlan.js`](../../../../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L680 · L724 posting · L739–740 `amountPart` only `amounts?.amount` · **Present**
- Orphan gate L851–870 · **Present** · do not weaken

### AC/DoD
- [x] **AC-L15-01:** `amount_raw` aligns with `posting.debt_repay`
- [x] **AC-L15-05:** lone uncovered LPOST-02 orphan gate text/behavior unchanged
- [x] Soft≠Live · ≠ invent LPOST Pass

### Where to change (P2)
- `packages/core/src/journals/ledgerJsonMigratePlan.js` (repay-settled event amount)

### Verification (P2)
```bash
cd capybara && npm test -- --grep LPOST-15
rg "LPOST-02: orphan day" packages/core/src/journals/ledgerJsonMigratePlan.js
```