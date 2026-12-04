# Acceptance verification — task-scr-capybara-t02-mode-router-wire

- **Task:** t02 mode-router-wire
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## Evidence

- `scripts/lib/capybara/CapybaraRouter.js:42` — passes `mode: this.config.mode` to `CapyToken`
- `scripts/lib/capybara/CapyToken.js:24` — `this.mode = options.mode ?? 'mock'`

## Commands

```bash
grep -n "mode" scripts/lib/capybara/CapybaraRouter.js scripts/lib/capybara/CapyToken.js
```
