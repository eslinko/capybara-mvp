# Acceptance verification — task-scr-capybara-t03-remove-inline-bind-form

- **Result:** PASS
- **Date:** 2026-10-12T10:28:20Z

HTML has no `CONTRACT_ADDRESS`, `JsonRpcProvider`, or `contract.mint`. `#mintForm` submit is bound in `capybara-mint.js` via `runCapyMint`. PK stays a textarea. Button disable uses `onBusy`; status uses `.status` and `.loader`.
