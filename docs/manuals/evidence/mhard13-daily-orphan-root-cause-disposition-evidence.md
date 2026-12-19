# MHARD-13 daily orphan root-cause — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ LPOST Pass · ≠ lifecycle DONE**

| Field | Value |
|-------|-------|
| UTC probe | 2026-12-19T13:59:16.751Z |
| Overall | **BLOCKED** Soft≠Live (root-cause disposition recorded · gate unchanged · product Pass not claimed) |
| Prod dump / Railway | **not used** |
| Local supabase | 55322 reachable |
| memberships / posting / allowance / allowance_line / debt | 3 / 84 / 26 / 352 / 8 |
| activity_journal_entries | 0 rows (runtime journal table empty · LPOST payment `days[]` from archive NDJSON) |
| Archive NDJSON | `logs/capybara/tristan.ndjson` · `logs/capybara/bastian.ndjson` (host FS read-only · not committed) |
| Journal inventory | **recorded (postgres + archive LPOST payment days)** |
| Residual period (E24 class) | tristan 2026-09-30..2026-10-23 · day_rows=24 · owed_days=24 · LPOST payment_days=24 |
| Residual day LPOST check | 2026-10-07 ∈ archive payment days[] (postgres allowance_line owed ≠ LPOST orphan semantics alone) |
| E24 bind (MHARD-12) | Present — MHARD-12 E24 residual row · AC-H13-04 |
| Disposition | **data (MHARD-12 mutator drift on postgres allowance_line · archive payment days[] Present on host · persist-time orphan = journal merge vs payment set · gate intentional · ≠ code defect closed · hygiene before product Pass)** |
| LPOST-02 gate | **unchanged** (no silent disable) |
| Code fix t04 | **waived** — disposition data · scoped fix not required |
| Period inventory dump | `/tmp/mhard13-period-inventory-2026-12-19T1359.tsv` (not committed) |

## Inventory (day rows vs payment days — postgres + archive LPOST)

Command: `node scripts/mhard13-probe-journal-inventory.js` · postgres `55322` · payment-day sets from archive `type:payment` `days[]` (same semantics as `ledgerJsonMigratePlan.js` collectPaymentDaysByChild)

| child | period | day rows | payment days (LPOST) | Notes |
|--------|----------------|----------|----------------------|-------|
| tristan | 2026-06-17..2026-06-30 | 14 | 14 | owed=14 settled=0 · pg batch=1 · payout 2026-07-02 |
| tristan | 2026-07-01..2026-07-07 | 7 | 7 | owed=6 settled=1 · pg batch=1 · payout 2026-07-07 |
| tristan | 2026-07-08..2026-07-27 | 20 | 20 | owed=20 settled=0 · pg batch=1 · payout 2026-07-27 |
| tristan | 2026-07-28..2026-08-13 | 17 | 17 | owed=16 settled=1 · pg batch=1 · payout 2026-08-13 |
| tristan | 2026-08-14..2026-08-28 | 15 | 15 | owed=15 settled=0 · pg batch=1 · payout 2026-08-28 |
| tristan | 2026-08-29..2026-09-19 | 22 | 22 | owed=22 settled=0 · pg batch=1 · payout 2026-09-19 |
| tristan | 2026-09-20..2026-09-22 | 3 | 3 | owed=3 settled=0 · pg batch=1 · payout 2026-09-22 |
| tristan | 2026-09-23..2026-09-29 | 7 | 7 | owed=7 settled=0 · pg batch=1 · payout 2026-09-29 |
| tristan | 2026-09-30..2026-10-23 | 24 | 24 | owed=24 settled=0 · pg batch=1 · payout 2026-10-23 |
| tristan | 2026-10-24..2026-10-28 | 5 | 5 | owed=5 settled=0 · pg batch=1 · payout 2026-10-28 |
| tristan | 2026-10-29..2026-11-09 | 12 | 12 | owed=12 settled=0 · pg batch=1 · payout 2026-11-09 |
| tristan | 2026-11-10..2026-11-11 | 2 | 2 | owed=2 settled=0 · pg batch=1 · payout 2026-11-11 |
| tristan | 2026-11-12..2026-12-01 | 20 | 20 | owed=20 settled=0 · pg batch=1 · payout 2026-12-01 |
| bastian | 2026-06-01..2026-06-30 | 30 | 30 | owed=29 settled=1 · pg batch=1 · payout 2026-07-02 |
| bastian | 2026-07-01..2026-07-07 | 7 | 7 | owed=6 settled=1 · pg batch=1 · payout 2026-07-07 |
| bastian | 2026-07-08..2026-07-27 | 20 | 20 | owed=20 settled=0 · pg batch=1 · payout 2026-07-27 |
| bastian | 2026-07-28..2026-08-13 | 17 | 17 | owed=17 settled=0 · pg batch=1 · payout 2026-08-13 |
| bastian | 2026-08-14..2026-08-28 | 15 | 15 | owed=15 settled=0 · pg batch=1 · payout 2026-08-28 |
| bastian | 2026-08-29..2026-09-19 | 22 | 22 | owed=22 settled=0 · pg batch=1 · payout 2026-09-19 |
| bastian | 2026-09-20..2026-09-22 | 3 | 3 | owed=3 settled=0 · pg batch=1 · payout 2026-09-22 |
| bastian | 2026-09-23..2026-09-29 | 7 | 7 | owed=7 settled=0 · pg batch=1 · payout 2026-09-29 |
| bastian | 2026-09-30..2026-10-23 | 24 | 24 | owed=24 settled=0 · pg batch=1 · payout 2026-10-23 |
| bastian | 2026-10-24..2026-10-28 | 5 | 5 | owed=5 settled=0 · pg batch=1 · payout 2026-10-28 |
| bastian | 2026-10-29..2026-11-09 | 12 | 12 | owed=12 settled=0 · pg batch=1 · payout 2026-11-09 |
| bastian | 2026-11-10..2026-11-11 | 2 | 2 | owed=2 settled=0 · pg batch=1 · payout 2026-11-11 |
| bastian | 2026-11-12..2026-12-01 | 20 | 20 | owed=20 settled=0 · pg batch=1 · payout 2026-12-01 |

## Residual day 2026-10-07 (fixture class)

| child | day | expected_raw | actual_raw | Notes |
|-------|-----|--------------|------------|-------|
| tristan | 2026-10-07 | 22200000000 | 0 | E24 class day · owed>0 in postgres row |
| bastian | 2026-10-07 | 22200000000 | 0 | E24 class day · owed>0 in postgres row |

## Persist-path (unit)

- `writeActivityJournalPayload` orphan `day` → `EJOURNAL_PERSIST_FAILED` (see `mhard13-daily-orphan-root-cause-disposition-soft.test.js`)
- Mapper-only `buildLedgerMigratePlan` **≠** sole AC-H13-03 proof

## Honesty

- MHARD-12 overall BLOCKED · E24 residual @ `mhard12-local-mock-mcp-e2e-execute-evidence.md` · full matrix not re-run this wave
- Silent LPOST-02 disable **forbidden**
- Hygiene: align persist-time journal `day` events with payment `days[]` before claiming product Pass (data path)
