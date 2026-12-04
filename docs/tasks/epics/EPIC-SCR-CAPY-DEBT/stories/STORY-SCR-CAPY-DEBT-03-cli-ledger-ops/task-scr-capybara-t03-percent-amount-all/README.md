## Task workspace — `task-scr-capybara-t03-percent-amount-all`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t03  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: Percent/amount/all + floor

### Цель
Взаимное исключение; `floor(остаток×p/100)`; AC-19.

### Code Facts
- AC-19 in this task is the REQ §11 amount/percent/rounding row. It is not the DEBT-02 limits-config bullet.
- The "погашение 50%" half of AC-07 is this floor helper. Do not send a repay transfer.
- Stay CommonJS. No on-chain call.

### AC/DoD
- [x] Percent / `all` / amount — взаимное исключение
- [x] AC-19

### Где менять
- Pure helper used by the Debt action

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
Conflicting parameters and a zero floor result are errors. 25% of 80 is 20.
