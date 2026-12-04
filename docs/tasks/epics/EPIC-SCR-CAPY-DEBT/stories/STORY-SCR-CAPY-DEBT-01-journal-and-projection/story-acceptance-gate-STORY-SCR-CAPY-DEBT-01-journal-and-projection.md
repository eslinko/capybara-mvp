# Story acceptance gate — STORY-SCR-CAPY-DEBT-01-journal-and-projection

- **Story:** Debt journal + remainder projection
- **Package:** `pkg-000035-20261026-capy-debt-01-journal-and-projection.yaml`
- **Result:** PASS
- **Date:** 2026-10-26T20:08:14Z

`cd capybara && npm test` → 219 passing (exit 0). Ten new cases in `capybara/tests/unit/debt-journal.test.js`. Epic goals stay unchecked. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation | PASS |
| Mock vs prod paths isolated (prep AC-18) | PASS |
| Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23) | PASS |
| Payment journal files unchanged by Debt writer | PASS |
| `cd capybara && npm test` | PASS (219) |

Create 100 + fine 10 − forgive 25 = 85. Bare `repay-intent` / `repay-pending` leave 85. `repay-settled` 30 → 55. Amounts are integer strings (`debtProjection.js`). Payment sentinel `logs/capybara/bastian.ndjson` stayed `SENTINEL`. `ndjsonLogWriter.js` was not edited.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
