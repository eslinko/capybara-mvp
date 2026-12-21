## Task workspace — `task-scr-capybara-t01-write-amount-on-repay-event`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t01** · AC-L15-01
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: implement — write amount on repay event

### Purpose
Persist `repay-settled` writes `debt_event.amount_raw` with the same amount that already goes to `posting.debt_repay`.

### Code Facts
- [`ledgerWriterFromJournalPayload.js`](../../../../../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) L151–163: top-level `amount` without nested `amounts` · **Present**
- Plan posting amount L724 `amounts.amount ?? amount` in [`ledgerJsonMigratePlan.js`](../../../../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) · **Present**

### AC/DoD
- [x] **AC-L15-01:** after persist `kind=repay` row has `amount_raw` and `posting_id`
- [x] Soft≠Live · ≠ invent LPOST Pass / Live Pass

### Where to change (P2)
- `packages/core/src/journals/ledgerWriterFromJournalPayload.js` (repay-settled persist path)

### Verification (P2)
```bash
cd capybara && npm test -- --grep LPOST-15
```