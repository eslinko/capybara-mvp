## Task workspace — `task-scr-capybara-t06-env-example-debt-op`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t06  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: `.env.example` debt comments

### Цель
Документировать `CAPYBARA_DEBT_OP` и параметры (numeric strings).

### Code Facts
- `CAPYBARA_DEBT_OP` is the sub-op name. Other parameter env names are chosen at P3 and commented here.
- Comments only. No secrets and no family amounts.
- Leave the existing blockscan comment unchanged.

### AC/DoD
- [x] `.env.example` documents `CAPYBARA_DEBT_OP` and numeric-string parameters

### Где менять
- `capybara/.env.example` only

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05); USER-MANUAL

### Проверка
The example file names the op and says amounts are numeric strings. It does not contain a secret.
