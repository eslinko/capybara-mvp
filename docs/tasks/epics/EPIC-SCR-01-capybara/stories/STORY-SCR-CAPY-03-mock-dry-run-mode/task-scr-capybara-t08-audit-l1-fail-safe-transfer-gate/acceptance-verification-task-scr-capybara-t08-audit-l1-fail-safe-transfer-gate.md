# Acceptance verification — task-scr-capybara-t08-audit-l1-fail-safe-transfer-gate

- **Task:** t08 audit-l1-fail-safe-transfer-gate
- **Result:** PASS
- **Date:** 2026-07-01T07:07:39Z

## Evidence

- `scripts/lib/capybara/CapyToken.js:115` — `mode !== 'gfl_reality'` → mock path; only `gfl_reality` reaches signer/contract transfer
- `scripts/lib/capybara/actions/SweepToParentAction.js:159` — `isMockMode = config.mode !== 'gfl_reality'`
- `scripts/tests/unit/capybara/capy-mode.test.js` — `typo mode does not call contract transfer (fail-safe L1)`
- 49 capybara unit tests PASS (live)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/capy-mode.test.js' --config scripts/tests/.mocharc.json --grep 'fail-safe L1'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
```
