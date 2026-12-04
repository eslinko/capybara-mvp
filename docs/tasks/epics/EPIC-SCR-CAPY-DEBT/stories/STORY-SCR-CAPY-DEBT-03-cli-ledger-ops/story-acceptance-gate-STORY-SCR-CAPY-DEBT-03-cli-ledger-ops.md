# Story acceptance gate — STORY-SCR-CAPY-DEBT-03-cli-ledger-ops

- **Story:** CLI action 6 + ledger ops (no repay)
- **Package:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops.yaml`
- **Result:** PASS
- **Date:** 2026-10-26T20:49:26Z

`cd capybara && npm test` → 241 passing (exit 0). Ten new cases in `capybara/tests/unit/debt-ledger-ops.test.js`. Epic goals stay unchecked. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Action **6** routes to Debt handler; unknown/invalid sub-op → clear error | PASS |
| AC-01, AC-05–07, AC-09, AC-19, AC-25, AC-26 (offline/mock where possible) | PASS |
| Exit codes: validation vs cancel vs success (prep REQ §10.11) | PASS |
| Unit + CLI dispatch tests for action 6 ledger ops | PASS (241) |

Action 6 is `DebtLedgerAction`. Create does not call a token transfer. Cancel exits with code `ECANCEL` (CLI exit 2). Validation stays exit 1. `ndjsonLogWriter.js` and `dateUtils.js` were not edited.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
