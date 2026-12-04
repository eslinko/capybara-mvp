## Task workspace — `task-scr-capybara-t04-ledger-mutations`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t04  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: Ledger mutations → journal

### Цель
create/forgive/set-due/fine/cancel-fine + preview/TTY confirm.

### Code Facts
- Reuse `confirmPayment.js` for mutations. Reads do not confirm.
- Journal writes go through `debtWriter.js` / `appendDueChange`. Create limits and override go through `checkNewDebt`.
- Create does not change an on-chain balance (AC-01).
- cancel-fine only before a later repay or forgive (AC-26).
- Do not edit `ndjsonLogWriter.js` or `dateUtils.js`. Stay CommonJS.

### AC/DoD
- [x] Preview + TTY confirm на мутации
- [x] AC-01
- [x] AC-26

### Где менять
- Debt action plus existing `packages/core/src/debt/**`

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
A declined confirm writes nothing. Create of 80 leaves the on-chain balance unchanged.
