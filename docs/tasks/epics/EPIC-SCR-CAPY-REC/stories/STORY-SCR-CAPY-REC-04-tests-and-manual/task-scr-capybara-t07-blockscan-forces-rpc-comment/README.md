## Task workspace — `task-scr-capybara-t07-blockscan-forces-rpc-comment`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Gap: `GAP-CAPYREC04-L1`
- Audit: [`scripts/docs/analysis/reaudit-STORY-SCR-CAPY-REC-04-2026-10-20.md`](../../../../../../../../scripts/docs/analysis/reaudit-STORY-SCR-CAPY-REC-04-2026-10-20.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyrec04_p7_followup`  
**Skill declared:** code-documenter  
**Decision Ref:** GAP-CAPYREC04-L1  
**Scaffolded:** 2026-10-20T12:16:36Z  
**Closed:** 2026-10-20T12:17:02Z  
---

## Task: Restore the blockscan-forces-RPC comment

### Цель
`CAPY_RECONCILE=blockscan` is `actualSource=blockscan` with or without a key (Q2=A). The example comment and the matching manual phrases must say that this mode forces an RPC scan even when a key is set.

### Code Facts
- `build.js` `resolveActualSource` returns `'blockscan'` before it reads the scanner key.
- Interview Q2=A: `CAPY_RECONCILE=blockscan` is available.
- `.env.example` L50 currently says a key sends the non-journal path to the indexer.
- USER-MANUAL L68 and L269, and ARCHITECTURE L170, repeat that clause.

### AC/DoD
- [x] L50 says blockscan forces a full RPC scan even when a key is set
- [x] USER-MANUAL L68 and L269 no longer say a key on blockscan asks the indexer first
- [x] ARCHITECTURE L170 drops only that same clause
- [x] Engine files and the open epic goal stay unchanged

### Где менять
- `capybara/.env.example` L50
- `capybara/docs/manuals/USER-MANUAL.md` L68 and L269
- `capybara/docs/ARCHITECTURE.md` L170 (the blockscan clause only)

### Out of scope
- `build.js`, `reconcileEngine.js`, `DailyPaymentsAction.js`
- t06 README
- Epic goal `Blockscan доступен если Q2 это требует`
- A new package or pointer move

### Проверка
Read L50. Docs-only: do not run `npm test`. Story Done stays yes.
