# Story acceptance gate — task-scr-capybara-t07-indexer-error-neutral

- **Task:** GAP-CAPYEVM03-L1 indexer error brand
- **Wave:** `run_mode=capyevm03_audit_followup`
- **Result:** PASS
- **Date:** 2026-10-14T13:39:52Z

## AC checklist

| AC | Status | Evidence |
|----|--------|----------|
| Three throw strings have no Polygonscan brand | PASS | `PolygonscanClient.js` throws `Indexer HTTP`, `Indexer API error`, `Indexer API key is required` |
| Unit reads the client-thrown message | PASS | `polygonscan-indexer.test.js` `not.match(/Polygonscan/i)` on API, HTTP, and missing-key throws |
| Class and file stay `PolygonscanClient` | PASS | file path unchanged |
| `cd capybara && npm test` | PASS | 190 passing |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
