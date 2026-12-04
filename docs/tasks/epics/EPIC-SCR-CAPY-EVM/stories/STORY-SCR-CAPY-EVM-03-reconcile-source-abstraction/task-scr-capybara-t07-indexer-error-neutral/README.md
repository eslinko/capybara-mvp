## Task workspace — `task-scr-capybara-t07-indexer-error-neutral`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Gap: `GAP-CAPYEVM03-L1`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-03-2026-10-14.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-03-2026-10-14.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyevm03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** GAP-CAPYEVM03-L1  
**Scaffolded:** 2026-10-14T13:36:00Z  
**Closed:** 2026-10-14T13:39:52Z  
---

## Task: fix — indexer error text without Polygonscan

### Цель
The operator WARN on indexer failure must not contain the word Polygonscan. The class and file stay `PolygonscanClient`.

### Code Facts
- `capybara/packages/core/src/indexer/PolygonscanClient.js` L72 throws `` `Polygonscan HTTP ${response.status}` ``.
- Same file L78 throws `` `Polygonscan API error: ${message || body.result}` ``.
- Same file L97 throws `'POLYGONSCAN_API_KEY is required for indexer queries'`.
- `capybara/packages/core/src/daily-payments/reconcileEngine.js` L97–99 appends `error.message` to `Индексатор не ответил — fallback на block-scan`.
- The no-key line at reconcileEngine L105 is already `Indexer API key не задан — сверка через полный скан RPC (медленно)`. Do not change it.
- `capybara/tests/unit/polygonscan-indexer.test.js` L305–331 stubs `Error('rate limit')` and does not read the client-thrown text.
- CommonJS (`require` / `module.exports`). Do not convert the module.

### AC/DoD
- [x] The three throw strings at L72, L78, and L97 do not contain `Polygonscan` or `POLYGONSCAN`
- [x] A unit reads a message the client throws and expects `not.match(/Polygonscan/i)`
- [x] Class name and file name stay `PolygonscanClient`
- [x] No `SCANNER_DRIVER` and no Blockscout adapter
- [x] `cd capybara && npm test` passes

### Где менять
- `capybara/packages/core/src/indexer/PolygonscanClient.js` (those three messages only)
- `capybara/tests/unit/polygonscan-indexer.test.js`

### Out of scope
- Renaming the class or the file
- The no-key WARN
- Backlog epic checkboxes (t08)
- USER-MANUAL (EVM-05)

### Проверка
`cd capybara && npm test`. The new assert must use the client-thrown message, not a stub string that never contained the brand.
