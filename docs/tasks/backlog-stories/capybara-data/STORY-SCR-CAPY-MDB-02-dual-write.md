# STORY-SCR-CAPY-MDB-02 — Dual-write hook

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-02-dual-write`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · dual-write forever Forbidden Soft≠Live · JNORM AC-N08
- **Depends:** MDB-01
- **Blocks:** MDB-04
- **Execution skill:** `javascript-pro`

## Scope
- Hook in `ndjsonLogWriter` after successful NDJSON append
- Insert into `ledger_entries`; store full row in `raw`
- Mongo failure **must not** block NDJSON write (log warning)
- CLI and API paths both trigger dual-write

## Out of scope / conflict note (Target Path Soft≠Live)
- **Do not raise this track** against REQ-16 / JNORM Soft≠Live: dual-write forever conflicts with JNORM AC-N08 / [`assertNoDualWriteForever`](../../../../packages/core/src/journals/dualReadPreferColumns.js) (blob+columns forever Forbidden Soft≠Live). Mongo dual-write = separate legacy Backlog track Soft≠Live.

## Acceptance Criteria
- [ ] Every new journal row appears in Mongo when URI set
- [ ] NDJSON write succeeds if Mongo down
- [ ] Unit test: mongo fail → ndjson still written

## Validation Gate
- [ ] Dual-write integration test
- [ ] ROADMAP.md #33 → validated
**Validated:** _pending_

## Mockup mapping
—
