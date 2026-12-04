# Story acceptance gate — task-scr-capybara-t07-architecture-indexer-hrefs

- **Task:** GAP-CAPYEVM05-L1 indexer hrefs
- **Wave:** `run_mode=capyevm05_audit_followup`
- **Result:** PASS
- **Date:** 2026-10-14T14:28:42Z

## AC checklist

| AC | Status | Evidence |
|----|--------|----------|
| L170 PolygonscanClient.js href resolves under `capybara/packages` | PASS | `../packages/core/src/indexer/PolygonscanClient.js` |
| L170 reconcileEngine.js href resolves under `capybara/packages` | PASS | `../packages/core/src/daily-payments/reconcileEngine.js` |
| Indexer sentence unchanged | PASS | optional indexer, `CAPY_CHAIN_ID`, block-scan WARN |
| Other decision-table rows unchanged | PASS | retry-on-137 row still uses `../../packages/core/src/CapyToken.js#L47` |

Docs-only. `npm test` was not run.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
