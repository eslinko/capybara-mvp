# Acceptance verification — task-scr-capybara-t09-audit-l3-amount-input-validation

- **Task:** t09 audit-l3-amount-input-validation
- **Result:** PASS
- **Date:** 2026-07-01T06:18:25Z

## Evidence

- `_resolveAmountRaw` validates sign/format before `parseUnits`
- Negative `-5` and non-numeric `abc` → friendly errors before transfer
- Partial amount regression test still passes

## Commands

```bash
npx mocha scripts/tests/unit/capybara/sweep-to-parent.test.js --config scripts/tests/.mocharc.json --grep 'negative amount|non-numeric'
```
