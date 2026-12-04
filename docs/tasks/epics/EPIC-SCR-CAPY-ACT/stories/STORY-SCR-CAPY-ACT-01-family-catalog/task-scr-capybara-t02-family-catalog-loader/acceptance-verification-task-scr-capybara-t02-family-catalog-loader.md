# Acceptance verification — task-scr-capybara-t02-family-catalog-loader

- **Task:** t02 family-catalog-loader
- **Result:** PASS
- **Date:** 2026-09-28T13:44:06Z

## Evidence

- `capybara/packages/core/src/family-catalog/load.js` — `loadFamilyCatalog` + `assertCatalogShape`
- `capybara/packages/core/src/family-catalog/index.js` + export via `packages/core/src/index.js` (`familyCatalog`)
- Unit: `family-catalog.test.js` — loads default systems.json; invalid JSON fail-fast

## Commands

```bash
cd capybara && npx mocha 'tests/unit/family-catalog.test.js' --config tests/.mocharc.json --grep 'loadFamilyCatalog'
```
