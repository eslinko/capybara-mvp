# Acceptance verification — task-scr-capybara-t04-score-digit-scale

- **Task:** t04 score-digit-scale
- **Result:** PASS
- **Date:** 2026-09-28T13:44:06Z

## Evidence

- `capybara/packages/core/src/family-catalog/scoreDigitScale.js` — `scoreDigitScale`, `computeAutoPayoutAmount`, `requireAutoPayoutAmount`
- Unit: `10`→1000, `7.22`→722, `7.2226`→72226, `0`→null; `ru` custom_only null + throw

## Commands

```bash
cd capybara && npx mocha 'tests/unit/family-catalog.test.js' --config tests/.mocharc.json --grep 'score_digit_scale|custom_only'
```
