# Acceptance verification — task-scr-capybara-t03-split-allocation-engine

- **Task:** t03 split-allocation-engine
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## Evidence

- `scripts/lib/capybara/charge-pool/splitAllocation.js` — `parseSplitSpec`, `allocateShares`, `parseAmountHuman`; remainder → first child
- `scripts/tests/unit/capybara/charge-to-pool.test.js` — `splitAllocation` describe (equal, percent, invalid spec)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'splitAllocation'
```
