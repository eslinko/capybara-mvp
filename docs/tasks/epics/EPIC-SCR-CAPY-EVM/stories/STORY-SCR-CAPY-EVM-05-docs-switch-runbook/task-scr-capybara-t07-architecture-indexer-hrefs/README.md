## Task workspace — `task-scr-capybara-t07-architecture-indexer-hrefs`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Gap: `GAP-CAPYEVM05-L1`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-05-2026-10-14.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-05-2026-10-14.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyevm05_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** GAP-CAPYEVM05-L1  
**Scaffolded:** 2026-10-14T14:27:30Z  
**Closed:** 2026-10-14T14:28:42Z  
---

## Task: Fix indexer row hrefs

### Цель
The two code links on the ARCHITECTURE indexer row open the files that exist under `capybara/packages`. The sentence and the other table rows stay.

### Code Facts
- `capybara/docs/ARCHITECTURE.md` L170 links `../../packages/core/src/indexer/PolygonscanClient.js` and `../../packages/core/src/daily-payments/reconcileEngine.js`.
- From `capybara/docs/` those paths land at the workspace root. `packages/core/src/indexer/PolygonscanClient.js` is not there.
- Both files exist at `capybara/packages/core/src/indexer/PolygonscanClient.js` and `capybara/packages/core/src/daily-payments/reconcileEngine.js`.
- From `capybara/docs/ARCHITECTURE.md` the matching relative links are `../packages/core/src/indexer/PolygonscanClient.js` and `../packages/core/src/daily-payments/reconcileEngine.js`.

### AC/DoD
- [x] L170 href for PolygonscanClient.js resolves to `capybara/packages/core/src/indexer/PolygonscanClient.js`
- [x] L170 href for reconcileEngine.js resolves to `capybara/packages/core/src/daily-payments/reconcileEngine.js`
- [x] Indexer sentence stays: optional indexer, `CAPY_CHAIN_ID`, block-scan WARN
- [x] Other decision-table rows, including the retry-on-137 row, stay unchanged

### Где менять
- `capybara/docs/ARCHITECTURE.md` (the two hrefs on L170 only)

### Out of scope
- USER-MANUAL
- Product source
- A new package or pointer move
- Neighboring `../../packages` links

### Проверка
Resolve both relative links from `capybara/docs/ARCHITECTURE.md`. Docs-only: do not run `npm test`.
