# Acceptance verification — task-scr-capybara-t03-cascade-resolve

- **Task:** t03 cascade-resolve
- **Result:** PASS
- **Date:** 2026-09-28T13:44:06Z

## Evidence

- `capybara/packages/core/src/family-catalog/resolve.js` — template → subtype → activityType → system
- Unit: subtype `ru`/`control`/`dictant` → `error_count` overrides system `percent`

## Commands

```bash
cd capybara && npx mocha 'tests/unit/family-catalog.test.js' --config tests/.mocharc.json --grep 'cascade'
```
