# Acceptance verification — t09 F-COV-01 listDebtPayloads

- **Task:** `task-scr-capybara-t09-audit-f-cov-01-list-debt-payloads-roundtrip`
- **Wave:** `run_mode=capylpost15_dec21_p5_gap`
- **Closed:** `2026-12-21T10:56:30Z`
- **Gaps closed:** F-COV-01

## Checks

| Check | Result |
|-------|--------|
| Mock `PostgresJournalStore.listDebtPayloads` create+repay | PASS |
| `projectDebtRemainder` 100M−30M = 70M · no `EDEBT_CORRUPT` | PASS |
| `npx mocha … lpost15…` **7** passing | PASS |
| `debtProjection` fail-closed unchanged | PASS |
| **≠** live postgres · **≠** LPOST Pass | PASS |

## Evidence paths

- `capybara/tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js`