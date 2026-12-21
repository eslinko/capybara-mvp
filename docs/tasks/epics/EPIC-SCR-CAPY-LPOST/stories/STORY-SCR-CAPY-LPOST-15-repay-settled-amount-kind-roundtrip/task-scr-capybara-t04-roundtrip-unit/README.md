## Task workspace — `task-scr-capybara-t04-roundtrip-unit`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P0
**Сложность:** L
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t04** · AC-L15-01–03 · AC-L15-05
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: test — roundtrip unit (writer → mapper → projection)

### Purpose
writer → `listDebtPayloads` → `projectDebtRemainder` counts repayment; no `EDEBT_CORRUPT`.

### Code Facts
- [`PostgresJournalStore.js`](../../../../../../../packages/core/src/journals/PostgresJournalStore.js) L298–341 · **Present**
- [`debtProjection.js`](../../../../../../../packages/core/src/debt/debtProjection.js) L91–103 repay-settled only · **Present**
- [`lpost04-writers-soft.test.js`](../../../../../../../tests/unit/lpost04-writers-soft.test.js) L166–191 posting-only today · **Present**

### AC/DoD
- [x] **AC-L15-01–03:** roundtrip remainder decreases; no corrupt
- [x] **AC-L15-05:** grep orphan gate L851–870 unchanged
- [x] Add/extend `tests/unit/*lpost15*` Soft≠Live contour

### Where to change (P2)
- `capybara/tests/unit/` (new or extended LPOST-15 soft tests)

### Verification (P2)
```bash
cd capybara && npm test -- --grep LPOST-15
```