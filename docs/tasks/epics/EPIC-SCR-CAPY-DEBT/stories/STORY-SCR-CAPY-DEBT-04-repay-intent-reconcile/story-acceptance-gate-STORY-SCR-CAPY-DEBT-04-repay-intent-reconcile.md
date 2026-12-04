# Story acceptance gate — STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile

- **Story:** Repay + intent + reconcile
- **Package:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile.yaml`
- **Result:** PASS
- **Date:** 2026-10-26T21:04:23Z

`cd capybara && npm test` → 247 passing (exit 0). Six new cases in `capybara/tests/unit/debt-repay.test.js`. Epic goals stay unchecked. P4 not started. `ChargeToPoolAction.js` was not edited.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-02, AC-03, AC-04, AC-20, AC-21, AC-22 (lock/unit где feasible) | PASS |
| AC-24: action 3 unchanged; charge alone does not settle debt | PASS |
| Unit: intent → mock transfer → settle; reconcile idempotency; no charge NDJSON row | PASS (247) |

Repay writes `repay-intent` before `CapyToken` transfer and `repay-settled` only after a confirmed receipt. Reconcile does not send a second transfer. An insufficient balance writes nothing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
