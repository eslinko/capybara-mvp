# MHARD-09 residual note — orphan day · data vs code (Soft≠Live)

**Date observed (baseline):** 2026-12-18 mock e2e window  
**Story:** `STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual` · **AC-H09-02**

## Summary

| Class | Assessment |
|-------|------------|
| **Code path** | **Present** — MCP `payout.daily` reaches LPOST-02 plan gate; failure surfaces as `EJOURNAL_PERSIST_FAILED` with `LPOST-02: orphan day with positive debt` |
| **Gate behavior** | **Present by design** — `ledgerJsonMigratePlan.js` rejects orphan day rows with positive owed when no matching payment day exists |
| **Likely residual owner** | **Journal state / event alignment (data)** — orphan `type: day` history vs payment days in store, not absence of LPOST-02 implementation |
| **Product Pass** | **Not asserted** — ≠ invent Pass without root-cause hygiene or scoped fix wave |

## Data vs code (honesty)

**Code (confirmed):**

- LPOST-02 orphan gate exists and runs during activity journal persist.
- Distinct error code wrapping: `EJOURNAL_PERSIST_FAILED` in `ledgerWriterFromJournalPayload.js`.

**Data / operator context (hypothesis — verify with journal export):**

- Prior `day` events in Postgres/mocked journal may reference days with `owed > 0` while Phase B payment append does not register a payment day covering that date for the child wallet.
- Mock confirm path still appends breakdown + payment rows; **full ledger plan** may reconcile against accumulated history and trip orphan rule.

**Out of scope this story:**

- Dockerfile / image bake (MHARD-06).
- Changing LPOST-02 rule or silently disabling orphan detection.
- Live Pass / REQ-15 Accept from this note alone.

## Operator next steps (OOS wire)

1. Inventory inventory SSOT: [`../MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md`](../MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md)
2. Compare child wallet day rows vs payment rows for failing period (soft JCUT/LPOST tools).
3. Record outcome in mock evidence template fail row — **≠** claim MHARD-09 Done without explicit disposition wave.

**≠ invent Live Pass**