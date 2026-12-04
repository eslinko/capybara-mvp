# Acceptance verification — task-scr-capybara-t05-health-check-mode-banner

- **Task:** t05 health-check-mode-banner
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## Evidence

- `scripts/lib/capybara/actions/index.js` — `action0HealthCheck` returns `mode`; `GFL_REALITY_BANNER` + `_warnGflRealityBeforeWrite` before action 1
- `scripts/tests/unit/capybara/capy-mode.test.js` — health check mode, gfl_reality banner

## Commands

```bash
grep -n 'mode\|GFL_REALITY_BANNER' scripts/lib/capybara/actions/index.js
```
