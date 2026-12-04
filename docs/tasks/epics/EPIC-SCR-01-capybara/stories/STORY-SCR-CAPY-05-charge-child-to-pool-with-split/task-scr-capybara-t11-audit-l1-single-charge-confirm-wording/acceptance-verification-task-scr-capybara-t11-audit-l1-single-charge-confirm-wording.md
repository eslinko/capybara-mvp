# Acceptance verification — task-scr-capybara-t11-audit-l1-single-charge-confirm-wording

- **Task:** t11 audit-l1-single-charge-confirm-wording
- **Result:** PASS
- **Date:** 2026-07-02T10:28:03Z (`--print-utc-now`)

## Evidence

- [`ChargeToPoolAction.js:147-150`](../../../../../../../lib/capybara/actions/ChargeToPoolAction.js#L147) — полный одиночный charge: кастомный `question` «списание … в пул»
- [`charge-to-pool.test.js`](../../../../../../../tests/unit/capybara/charge-to-pool.test.js) — «charges full amount…» проверяет `confirmFn` question matches `/списание.*в пул/i`, not `/на Tristan/i`
- **113** capybara unit tests PASS

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'charges full'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
