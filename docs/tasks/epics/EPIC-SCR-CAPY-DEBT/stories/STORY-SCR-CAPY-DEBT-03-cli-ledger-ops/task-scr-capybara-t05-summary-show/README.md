## Task workspace — `task-scr-capybara-t05-summary-show`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t05  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: summary/show

### Цель
Чтение без confirm; карточка/сводка из проекции.

### Code Facts
- Read `projectDebtRemainder` and `projectDue`. Do not call confirm.
- Card fields are the ones the journal already stores (AC-09 due history). Do not add a sanctions store.
- Stay CommonJS.

### AC/DoD
- [x] summary and show do not confirm
- [x] AC-09

### Где менять
- Debt action read path

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
summary and show print the projection and return without a TTY prompt.
