## Task workspace — `task-scr-capybara-t06-insufficient-balance`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t06  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: Insufficient balance

### Цель
required/available/shortfall; no tx; no remainder change.

### Code Facts
- Amount, percent, and `all` already go through `resolveDebtPortion`. Reuse it.
- The balance check is before intent and before transfer.
- Stay CommonJS.

### AC/DoD
- [x] AC-03

### Где менять
- Debt action repay path

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
Remainder 60, balance 20, request 30: error names required, available, and shortfall. The journal and the balance stay unchanged.
