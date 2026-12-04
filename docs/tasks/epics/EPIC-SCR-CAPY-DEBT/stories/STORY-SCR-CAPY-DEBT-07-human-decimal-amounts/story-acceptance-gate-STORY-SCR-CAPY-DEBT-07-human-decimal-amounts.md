# Story acceptance gate — STORY-SCR-CAPY-DEBT-07-human-decimal-amounts

- **Story:** Human decimal amounts (token raw ledger)
- **Package:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts.yaml`
- **Result:** PASS
- **Date:** 2026-10-28T11:19:34Z

`npm test` 263 passing. Human `5.555` round-trips to token raw. Nine fractional digits at decimals 8 are rejected. Mock repay of `5.555` transfers `parseUnits` raw. Legacy `15000` scales once. Epic goals stay `[ ]`. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| `CAPYBARA_DEBT_AMOUNT=5.555` valid when decimals≥3; round-trip without float drift | PASS |
| Too many fractional digits (e.g. 9 places at decimals=8) → clear validation error | PASS |
| repay `5.555` (mock/`gfl_reality`) transfers raw = `parseUnits("5.555", decimals)` | PASS |
| create / fine / forgive / percent / all consistent in raw | PASS |
| Legacy `"15000"` human-whole migrates to raw `15000 × 10^decimals` | PASS |
| USER-MANUAL §6 + `.env.example` document fractional amounts | PASS |
| Unit matrix green; story gate PASS | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
