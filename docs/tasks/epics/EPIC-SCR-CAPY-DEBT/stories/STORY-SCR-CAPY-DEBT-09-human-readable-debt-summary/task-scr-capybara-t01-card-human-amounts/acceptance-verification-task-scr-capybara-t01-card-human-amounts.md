# Acceptance verification — task-scr-capybara-t01-card-human-amounts

- **Result:** PASS
- **Date:** 2026-11-09T13:52:34Z

`DebtLedgerAction.cardFor` (`packages/core/src/actions/DebtLedgerAction.js`) returns `original_human`, `settled_human`, `fines_human`, `forgiven_human`, and the existing `remainder_human` from `formatRawAmount`. Raw strings stay. `tests/unit/debt-status-human.test.js` sees `9 438.89 CAPY`, `2 400 CAPY`, `3 CAPY`, `1 CAPY`, `2 CAPY`.
