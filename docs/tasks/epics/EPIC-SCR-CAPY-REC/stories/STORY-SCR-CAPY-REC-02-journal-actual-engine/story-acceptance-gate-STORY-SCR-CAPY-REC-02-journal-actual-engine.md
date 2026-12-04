# Story acceptance gate — STORY-SCR-CAPY-REC-02-journal-actual-engine

- **Story:** Journal actual in reconcileEngine
- **Package:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine.yaml`
- **Result:** PASS
- **Date:** 2026-10-20T11:47:54Z

`cd capybara && npm test` → 208 passing. `actualSource=journal` reads prod NDJSON and does not call `queryTransfers`. Gap days owe the full daily rate. Indexer and blockscan callers are unchanged. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Q5 = A зафиксирован | PASS |
| Journal mode: zero `queryFilterInBlockChunks` / `queryTransfers` (unit mock) | PASS |
| Gap-only period → owed = sum(dailyRate) за дни | PASS |
| Days with journal rows → actual from journal amounts | PASS |
| Indexer+key и forced blockscan paths unchanged | PASS |
| `cd capybara && npm test` | PASS · 208 passing |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
