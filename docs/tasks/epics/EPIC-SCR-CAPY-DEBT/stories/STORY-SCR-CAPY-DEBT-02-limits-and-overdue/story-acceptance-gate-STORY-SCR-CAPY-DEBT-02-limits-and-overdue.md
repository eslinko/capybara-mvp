# Story acceptance gate — STORY-SCR-CAPY-DEBT-02-limits-and-overdue

- **Story:** Limits config + overdue (Tallinn)
- **Package:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue.yaml`
- **Result:** PASS
- **Date:** 2026-10-26T20:32:25Z

`cd capybara && npm test` → 231 passing (exit 0). Twelve new cases in `capybara/tests/unit/debt-limits.test.js`. Epic goals stay unchecked. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-08, AC-09 (пересчёт due API), AC-10…14 (unit + fixture journal) | PASS |
| AC-19: invalid limit config → clear error | PASS |
| Example template committed; no family secrets | PASS |
| Unit tests for limits + overdue matrix | PASS (231) |

Tallinn overdue starts the next local day (`debtOverdue.js`). Missing `max_outstanding` throws `EDEBT_LIMITS`. Example `config/debt-limits.example.json` disables the amount. Working `config/debt-limits.json` is gitignored. `dateUtils.js` and `ndjsonLogWriter.js` were not edited.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
