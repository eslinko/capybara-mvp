# Run summary — MHARD-15 P3 local mock revalidate

- **Date:** 2026-12-21
- **Wave:** `pkg-000215` · STORY-SCR-CAPY-MHARD-15
- **Verified:** `2026-12-21T11:05:42Z`
- **Script:** `capybara/scripts/mhard15-execute-local-revalidate.js`

## Results

| Task | AC | Result |
|------|-----|--------|
| t01 backfill | AC-H15-01 | **PASS** no-op (0 NULL mock repay) |
| t02 summary | AC-H15-02 | **PASS** matrix E10/E11 debt.summary ok |
| t03 matrix | AC-H15-03 | **PASS** new evidence · 43/43 rows · no EDEBT_CORRUPT |
| t04 skip honesty | AC-H15-03 | **PASS** E32–E40 run/fail · E41/E71 skip ≠ Pass |
| t05 locks | AC-H15-04/05 | **PASS** MHARD-12/13 BLOCKED · prod untouched |
| t06 gate | all | **PASS** Soft≠Live execute |

## Evidence

- [`mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`](../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md)
- Dump `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` (not committed)

## Honesty

- Honest matrix fail: **E36** · **E39** (≠ EDEBT_CORRUPT repay seam)
- **≠** Live Pass · **≠** REQ-15 Accept · **≠** lifecycle DONE · MHARD-12 re-gate **not** flipped