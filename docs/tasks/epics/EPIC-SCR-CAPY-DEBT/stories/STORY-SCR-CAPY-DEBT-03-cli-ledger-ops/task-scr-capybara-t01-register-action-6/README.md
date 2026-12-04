## Task workspace — `task-scr-capybara-t01-register-action-6`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: DEBT-01 and DEBT-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t01  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: Register action 6

### Цель
`actions/index.js` map `[6, …]`; не трогать 5/51/52.

### Code Facts
- Map today is 0, 1, 2, 3, 4, 51, 52. Action 6 is absent.
- `cli/capybara.js` rejects action 5 with exit 1. Leave that branch and 51/52 as they are.
- Stay CommonJS.

### AC/DoD
- [x] Action **6** routes to Debt handler

### Где менять
- `capybara/packages/core/src/actions/index.js`
- `capybara/cli/capybara.js` only if action 6 needs `CAPYBARA_WALLET`

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
Dispatch action 6 reaches the Debt handler. Action 5 still exits with the existing message.
