## Task workspace — `task-scr-capybara-t01-pass-mode-into-reconcile`

- Story: [`../STORY-SCR-CAPY-REC-03-action2-wire-warn.md`](../STORY-SCR-CAPY-REC-03-action2-wire-warn.md)
- Prerequisite: REC-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-03 · t01  
**Scaffolded:** 2026-10-20T11:52:10Z  
**Closed:** 2026-10-20T11:55:46Z  
---

## Task: Pass mode into reconcile

### Цель
Из config в `reconcileDailyPayments`.

### Interview lock
Q4=A. CommonJS only. Do not add a second TTY.

### Code Facts
- `DailyPaymentsAction.execute` calls `reconcileDailyPayments` without `actualSource`, `wallet`, or `logDir`. It always passes `polygonscanApiKey`.
- `config.actualSource` exists and is not read. The engine journal branch needs `wallet` and `logDir` and returns before `fetchTransferEvents`.
- Pass `actualSource: config.actualSource`, `wallet: walletKey`, `logDir: this.logDir`. When the source is `journal`, do not pass `polygonscanApiKey`. Other sources keep the current key arguments.
- `_buildPaymentMetadata` does not write `reconcileSource`. The execute() return already includes it. Do not add a new NDJSON field.

### AC/DoD
- [x] Action 2 passes `config.actualSource` into `reconcileDailyPayments`
- [x] Journal path does not receive the scanner API key
- [x] No new payment-row field

### Где менять
- `capybara/packages/core/src/actions/DailyPaymentsAction.js`

### Out of scope
- Docs polish (REC-04)
- Изменение daily rate / wallet selection

### Проверка
Unit in t04. `cd capybara && npm test` at P3.
