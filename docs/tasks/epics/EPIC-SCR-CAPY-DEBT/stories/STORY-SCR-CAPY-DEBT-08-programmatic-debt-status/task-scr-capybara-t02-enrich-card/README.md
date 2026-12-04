## Task workspace — `task-scr-capybara-t02-enrich-card`

- Story: [`../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md`](../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- Prerequisite: DEBT-01…07 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-08 · t02  
**Scaffolded:** 2026-11-09T12:08:24Z
**Closed:** 2026-11-09T12:14:37Z  
---

## Task: Enrich card

### Цель
Добавить на карточку `amount_unit`, `remainder_human` и `comment` с первого события `create`. Формулу остатка не дублировать.

### Code Facts
- `cardFor` уже зовёт `projectDebtRemainder` и отдаёт raw-строки `original` / `fines` / `settled` / `forgiven` / `remainder`.
- `comment` на строке `create` уже пишет `debtWriter`.
- `formatRawAmount` возвращает `formatAmountHuman` с символом `CAPY` и пробелом тысяч. Для `943889000000` при 8 decimals это `9 438.89 CAPY`. Analysis пишет `9438.89`. Поле human берётся из `formatRawAmount`. Числовой пример AC — та же величина без символа и пробела тысяч.
- `formatAmountHuman` не менять. `projectDebtRemainder` не менять.

### AC/DoD
- [x] `CAPYBARA_DEBT_OP=show` через CLI печатает JSON со `op: "show"`, `card.remainder` / `remainder_human`, `comment` с create, `journalPath`
- [x] Human = format raw при текущих decimals (CAPY 8 → как analysis: `943889000000` → `9438.89`)

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/packages/core/src/debt/debtAmount.js`

### Out of scope
- Смена формулы проекции. On-chain как остаток долга.

### Проверка
Карточка сохраняет raw-строки и добавляет human через `formatRawAmount`.
