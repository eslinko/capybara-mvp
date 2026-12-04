## Task workspace — `task-scr-capybara-t03-engine-branch-journal`

- Story: [`../STORY-SCR-CAPY-REC-02-journal-actual-engine.md`](../STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-02 · t03  
**Scaffolded:** 2026-10-20T11:45:31Z  
**Closed:** 2026-10-20T11:47:54Z  
---

## Task: Engine branch journal

### Цель
Skip fetchTransferEvents; source=`journal`.

### Interview lock
Q0 LOCKED: no `queryTransfers` and no chunked getLogs. Q5=A.

### Code Facts
- `reconcileDailyPayments` estimates `fromBlock`/`toBlock`, then always calls `fetchTransferEvents`. `fetchTransferEvents` calls `capyToken.queryTransfers`, and that calls `queryFilterInBlockChunks`.
- There is no `actualSource` argument. `DailyPaymentsAction` does not pass `config.actualSource`. Do not edit `DailyPaymentsAction.js`.
- When `actualSource === 'journal'`, return before block estimation and before `fetchTransferEvents`. `reconcileSource` is `'journal'`. `reconcileFallbackReason` is null. Owed stays the existing breakdown loop: missing actual is 0, so owed is the full daily rate.

### AC/DoD
- [x] Journal mode does not call `queryTransfers` or `queryFilterInBlockChunks`
- [x] Return `reconcileSource: 'journal'`
- [x] Gap days use full expected as owed

### Где менять
- `capybara/packages/core/src/daily-payments/reconcileEngine.js`

### Out of scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)
- Passing `actualSource` from Action 2 (REC-03)

### Проверка
Unit in t05. `cd capybara && npm test` at P3.
