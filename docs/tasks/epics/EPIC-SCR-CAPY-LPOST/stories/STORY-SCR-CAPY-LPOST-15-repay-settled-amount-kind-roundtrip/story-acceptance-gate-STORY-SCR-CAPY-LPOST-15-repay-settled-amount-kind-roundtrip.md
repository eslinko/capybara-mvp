# Story acceptance gate — STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip

- **Story:** repay-settled amount and kind roundtrip Soft≠Live
- **Package:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip.yaml`
- **Result:** **PASS** Soft≠Live (unit) · P3 product · **≠** lifecycle DONE · **≠** LPOST Pass · **≠** REQ-17 Accept · **≠** Live Pass
- **Date:** 2026-12-21
- **Verified:** 2026-12-21T10:56:30Z (unit `LPOST-15` · **7** tests · mock `PostgresJournalStore.listDebtPayloads` · **≠** live postgres · **≠** Live Pass)
- **Skill:** javascript-pro
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- **Lock:** Soft≠Live · tip no flip LPOST-02/04/08/14 · `projectDebtRemainder` fail-closed unchanged · orphan gate L851–870 unchanged

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-L15-01 amount_raw + posting_id | PASS | plan top-level amount · writer persist · [`lpost15-repay-settled-amount-kind-roundtrip-soft.test.js`](../../../../../../tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js) |
| AC-L15-02 mapper repay → repay-settled | PASS | `section4JournalRead.js` `repay` key · same test file |
| AC-L15-03 roundtrip remainder | PASS | mapper-only 100−30 · **F-COV-01** `listDebtPayloads` create+repay → `projectDebtRemainder` 70M · no `EDEBT_CORRUPT` · Soft≠Live unit |
| AC-L15-04 migrate amounts.amount | PASS | nested fixture plan · same test file |
| AC-L15-05 orphan gate lock | PASS | grep orphan text · lpost02 orphan fixture red |
| tip no flip | PASS | pipeline/backlog Meta · sibling LPOST statuses unchanged |

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npx mocha tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js --config tests/.mocharc.json
```