# Run summary — STORY-SCR-CAPY-LPOST-15 P3 Soft≠Live

- **Date:** 2026-12-21
- **Utc execute:** 2026-12-21T10:48:58Z
- **Package:** pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip
- **Result:** P3 Done · gate PASS (unit) · t01–t07 CLOSED
- **Tests:** `npx mocha tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js` — **6 passing**
- **Lock:** Soft≠Live · ≠ lifecycle DONE · ≠ LPOST Pass · ≠ REQ-17 Accept · ≠ Live Pass · tip no flip LPOST-02/04/08/14

## Product touch

- `section4JournalRead.js` — `repay` → `repay-settled`
- `ledgerJsonMigratePlan.js` — `amount_raw` fallback `amounts.amount ?? amount`