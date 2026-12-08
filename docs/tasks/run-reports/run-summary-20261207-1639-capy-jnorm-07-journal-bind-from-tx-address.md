# Run summary — STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address

- **Wave:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`
- **Date:** `2026-12-07T16:39:25Z`
- **Result:** Done Soft≠Live · Soft AC Present · Live Pass Absent · ≠ invent Live Pass / REQ-16 Done
- **Code:** `membershipBindLookup.js` (address-first) · `journalAppendBindContext.js` · Actions 2/4/6/7 + writers + MCP wire via `enrichJournalAppendParams` · NDJSON import `legacyUnbound` carveout for historical lines
- **Tests:** `npm test` 715 passing · `npm test -- --grep JNORM-07` 4 passing Soft≠Live
- **Gate:** PASS Soft≠Live · remigrate apply / Live CLI smoke OOS · await OP P4