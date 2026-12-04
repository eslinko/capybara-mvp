## Task workspace — `task-scr-capybara-t02-ledger-action-env`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t02  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: AdvanceLedgerAction + env sub-op

### Цель
`AdvanceLedgerAction` принимает env-подоперации `issue`, `forgive`, `summary`, `show`. Пустая или неизвестная подоперация — понятная ошибка. `settle` нет.

### Code Facts
- Долговой образец подоперации: `CAPYBARA_DEBT_OP` (`DebtLedgerAction.js` L350–353). Имена env аванса в архитектуре не зафиксированы и не становятся AC.
- CommonJS.

### AC/DoD
- [x] Action 7 routes; invalid sub-op → clear error

### Где менять
- `capybara/packages/core/src/actions/`, `capybara/cli/capybara.js`

### Out of scope
- `settle`. Заморозка имён env как критерия приёмки.

### Проверка
Неизвестная подоперация завершается ясной ошибкой и не пишет журнал.
