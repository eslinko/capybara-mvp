# Acceptance verification — task-scr-capybara-t13-audit-n1-conservative-block-estimate

- **Task:** t13 audit-n1-conservative-block-estimate
- **Gap:** GAP-CAPY02-N1
- **Result:** PASS
- **Date:** 2026-07-01T08:26:28Z

## Evidence

- `scripts/lib/capybara/daily-payments/dateUtils.js` — `CONSERVATIVE_SEC_PER_BLOCK = 1`, `BLOCK_ESTIMATE_CUSHION = 12`; `blocksBack = floor(secDiff / 1) + cushion`
- `scripts/tests/unit/capybara/daily-payments.test.js` — `estimates fromBlock conservatively on fast-block chain (N1)` asserts `fromBlock <= trueStartBlock` for `realSecPerBlock = 1.5`
- 70 capybara unit tests PASS (live)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json --grep 'N1'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
```
