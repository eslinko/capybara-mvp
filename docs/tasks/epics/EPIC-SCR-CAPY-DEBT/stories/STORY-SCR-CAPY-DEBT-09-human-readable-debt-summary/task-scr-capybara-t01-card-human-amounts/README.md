## Task workspace — `task-scr-capybara-t01-card-human-amounts`

- Story: [`../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`](../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- Prerequisite: DEBT-01…08 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-09 · t01  
**Scaffolded:** 2026-11-09T13:22:39Z  
---

## Task: Card human amounts

### Цель
Добавить на карточку человеческие суммы original, settled, fines и forgiven через `formatRawAmount`. Существующий `remainder_human` оставить.

### Code Facts
- `cardFor` уже отдаёт raw-строки и `remainder_human`.
- `formatRawAmount` добавляет ` CAPY` и пробел тысяч. `formatAmountHuman` не менять.
- `projectDebtRemainder` не менять.

### AC/DoD
- [x] `cardFor` отдаёт `original_human`, `settled_human`, `fines_human`, `forgiven_human` (+ существующий `remainder_human`)

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/packages/core/src/debt/debtAmount.js`

### Out of scope
- Смена формулы проекции. Новый форматтер.

### Проверка
JSON карточки содержит четыре новых human-поля рядом с raw-строками.
