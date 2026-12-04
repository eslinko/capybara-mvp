## Task workspace — `task-scr-capybara-t06-env-example-blockscan-comment`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Gap: `GAP-CAPYREC04-L1`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-REC-04-2026-10-20.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-REC-04-2026-10-20.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyrec04_audit_followup`  
**Skill declared:** code-documenter  
**Decision Ref:** GAP-CAPYREC04-L1  
**Scaffolded:** 2026-10-20T12:09:53Z  
**Closed:** 2026-10-20T12:12:43Z  
---

## Task: Align blockscan comment with the live path

### Цель
The `.env.example` comment for `blockscan` must say the same thing as the manual: without a key the mode scans RPC; with a key the non-journal path asks the indexer first.

### Code Facts
- `capybara/.env.example` L50: `blockscan forces a full RPC scan even when a key is set.`
- `capybara/docs/manuals/USER-MANUAL.md` L68 and L269: a key still asks the indexer first.
- `capybara/docs/ARCHITECTURE.md` L170: same.
- `reconcileEngine.js` returns before the scan only when `actualSource === 'journal'`. A key still selects the indexer.
- `DailyPaymentsAction.js` passes the API key when the source is not `journal`.

### AC/DoD
- [x] L50 no longer says a key forces a full RPC scan
- [x] L50 says: no key → RPC scan; key → indexer first
- [x] Engine, manual, architecture, and epic checkboxes stay unchanged

### Где менять
- `capybara/.env.example` (the blockscan comment line only)

### Out of scope
- `reconcileEngine.js` and `DailyPaymentsAction.js`
- USER-MANUAL and ARCHITECTURE
- Epic goal `Blockscan доступен если Q2 это требует` (stays open)
- A new package or pointer move
- Secrets and invented RPC hosts

### Проверка
Read L50 against USER-MANUAL L68. Comment-only: do not run `npm test`. Story Done stays yes.
