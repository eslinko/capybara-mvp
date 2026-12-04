# Story acceptance gate — STORY-SCR-CAPY-REC-04-tests-and-manual

- **Story:** Tests + USER-MANUAL for journal-trust
- **Package:** `pkg-000034-20261020-capy-rec-04-tests-and-manual.yaml`
- **Result:** PASS
- **Date:** 2026-10-20T12:03:34Z

`cd capybara && npm test` → 209 passing. No new tests. USER-MANUAL and ARCHITECTURE name journal as the no-key source. Mock journal action 2 returned in 4 ms with no scan. Epic goal «Blockscan доступен если Q2 это требует» stays open: `actualSource === 'blockscan'` still enters `fetchTransferEvents`, and a key still selects the indexer. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| `npm test` green | PASS · 209 passing |
| USER-MANUAL описывает journal-trust + риск | PASS |
| ARCHITECTURE: indexer \| journal \| blockscan | PASS |
| Epic Goal checkboxes closable | PASS · 5 of 6; blockscan-with-key stays open |
| `cd capybara && npm test` | PASS · 209 passing |
| Doc review no secrets | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
