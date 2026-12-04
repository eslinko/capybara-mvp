# Acceptance verification — task-scr-capybara-t01-amount-codec

- **Result:** PASS
- **Date:** 2026-10-28T11:19:34Z

parseHumanToRaw in debtAmount.js. 5.555 round-trips through formatAmountHuman. Nine fractional digits at decimals 8 throw before a write.
