# Acceptance verification — task-scr-capybara-t01-seed-templates-systems-json

- **Task:** t01 seed-templates-systems-json
- **Result:** PASS
- **Date:** 2026-09-28T14:27:21Z
- **Wave:** `pkg-000011-20260928-capy-act-04-template-seed`

## Evidence

- `systems.json` `templates[]`: `entrega-1.1`, `dictant-ru-1`, `sr-1` with inline metricRule/payoutRule + inventory metadata
- No edits under `packages/core/src/actions/`

## Commands

```bash
node -e "const {loadFamilyCatalog}=require('./packages/core/src/family-catalog'); console.log(loadFamilyCatalog().templates.map(t=>t.id))"
# → [ 'entrega-1.1', 'dictant-ru-1', 'sr-1' ]
```
