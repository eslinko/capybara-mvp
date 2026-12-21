## Task workspace — `task-scr-capybara-t09-audit-f-cov-01-list-debt-payloads-roundtrip`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)
- Prerequisite: t01–t07 P3 Done · P4 audit PASS · **F-COV-01** TASKED

---
**Приоритет:** P1
**Сложность:** M
**Статус:** 🟢 Done · P6 `2026-12-21T10:56:30Z`
**Wave:** `pkg-000214-20261221-capy-lpost-15-p5-gap` · `activation: none` · tip **pkg-000213** immutable
**Gap:** F-COV-01 **TASKED** (test)
**Skill declared:** javascript-pro
**Decision Ref:** [`capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md`](../../../../../../analysis/capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md) · **F-COV-01** · [`p5-lpost15-gap-decision-20261221.md`](../../../../../../run-reports/p5-lpost15-gap-decision-20261221.md)
**Scaffolded:** `2026-12-21T10:53:27Z`
---

## Task: tests — AC-L15-03 `listDebtPayloads` → `projectDebtRemainder`

### Purpose
Close P4 audit **F-COV-01** Soft≠Live: extend `lpost15-*-soft.test.js` with mock `PostgresJournalStore` + `listDebtPayloads` chain (pattern [`lpost08-reads-new-tables-only-soft.test.js`](../../../../../../../tests/unit/lpost08-reads-new-tables-only-soft.test.js) `createMockSection4Client`); **≠** live postgres.

### Code Facts
- **Partial:** AC-L15-03 @ [`lpost15-repay-settled-amount-kind-roundtrip-soft.test.js`](../../../../../../../tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js) L86–107 — manual mapper only
- **Present:** [`PostgresJournalStore.listDebtPayloads`](../../../../../../../packages/core/src/journals/PostgresJournalStore.js) L298–341 uses `debtEventRowToJournalPayload`
- **Present:** DDL kind `repay` + `amount_raw` → `repay-settled` journal type (P3 product)

### AC/DoD
- [x] **F-COV-01:** test exercises `listDebtPayloads` → `projectDebtRemainder` for create + repay rows
- [x] `npx mocha tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js` passing (count **7**)
- [ ] Soft≠Live · **≠** weaken `debtProjection` fail-closed · **≠** invent LPOST Pass / Live Pass

### Where to change (P6)
- `capybara/tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js`

### Verification (P6 execute)
```bash
cd capybara && npx mocha tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js --config tests/.mocharc.json
```