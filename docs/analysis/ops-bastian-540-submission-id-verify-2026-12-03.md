# Ops verify — Bastian 540 journal pair `submission_id` Soft≠Live

**UTC:** `2026-12-03T13:39:14Z` (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · VAL / `analysis.mdc`  
**Project:** Supabase Capybara `bqtehieerguidfyydhxt`  
**Table:** `activity_journal_entries`  
**Method:** read-only SQL Soft · Soft≠Live ≠ invent Live Pass / Phase Done  
**Related restore:** [`dialog-restore-bastian-controlnaya-540-questions-2026-12-03.md`](./dialog-restore-bastian-controlnaya-540-questions-2026-12-03.md)

---

## Verdict

**Pass Soft** — `activity_validated` + `payout` share the same `payload.submission_id`.  
Action 4 pair rule (`activityJournal.js` shared `submission_id`) **Confirm Soft**.  
**No SQL repair** · no payload/id rewrite · debt/advance **out of scope**.

---

## Facts (SQL Soft)

| Row id | type | submission_id | Notes |
|--------|------|---------------|-------|
| `act:bastian:d20ac1fe-80be-4ac7-a00a-63394df3b2e7` | `activity_validated` | `d20ac1fe-80be-4ac7-a00a-63394df3b2e7` | `period=2026-11-29` · wallet `bastian` · `ops_note` Present Soft · `ts` ≈ `2026-12-01T16:45:00.000Z` |
| `pay:bastian:0x2873073e8dac9178ad4d7c5e4c663a10f5b9b7e61ce71b120b2619c282a531c6` | `payout` | `d20ac1fe-80be-4ac7-a00a-63394df3b2e7` | amount `540` · same `txHash` · same `period` · same `ts` Soft |

Canonical work-date Soft: **`period=2026-11-29`**.  
`ops_note` = human Soft only (manual SQL repair Soft; action 4 code Soft does not write it Soft).

---

## Smoke disclaimer Soft (do not touch)

| id | submission_id | period | amount |
|----|---------------|--------|--------|
| `cf8eef65-8039-44c3-a646-1be7cfa114e3:activity_validated` | `cf8eef65-8039-44c3-a646-1be7cfa114e3` | `smoke-journalstore-2026-12-02` | null Soft |

**Not** part of the controlnaya 540 pair Soft.

---

## Explicit non-actions Soft

- No UPDATE/DELETE on PG Soft  
- No edits to smoke Soft  
- No `debt_journal_entries` / `advance_journal_entries` Soft  
- Local `bastian.ndjson` Soft not required Soft when PG is SoT Soft for this Live tx Soft  
- Separate work-date field Soft = ACT-05 later Soft · interim Soft via Soft `period` Soft OK Soft  
