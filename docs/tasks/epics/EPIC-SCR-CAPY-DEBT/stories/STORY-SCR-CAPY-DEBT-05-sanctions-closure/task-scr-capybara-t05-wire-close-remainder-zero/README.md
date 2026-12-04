## Task workspace — `task-scr-capybara-t05-wire-close-remainder-zero`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t05  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: Handoff when the remainder hits zero

### Цель
repay или forgive, которые доводят остаток до 0, передают управление в resolve-closure. Фиксированный штраф остаётся только в истории.

### Code Facts
- repay and forgive already settle the remainder. `closureHandoff` is only a summary flag.
- Do not construct `ChargeToPoolAction`. Do not change the transfer path except this handoff.
- Stay CommonJS.

### AC/DoD
- [x] На закрытии (repay/forgive → 0): leave/cancel per linked active sanction
- [x] Fixed fine is not offered as «remove on close»

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- Device automation; notifications; UI; изменение поведения action 3

### Проверка
A repay that leaves remainder 0 asks leave or cancel for each linked active sanction and does not offer to remove a fine.
