## Task workspace — `task-scr-capybara-t03-resolve-closure`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t03  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: resolve-closure

### Цель
`resolve-closure` записывает leave или cancel по каждой связанной действующей санкции. Отмена требует причину. Чужой долг не меняется. Обе записи остаются в журнале.

### Code Facts
- `closure-resolve` is already a zero-delta type in `debtProjection.js`.
- A fixed fine stays a money row and is not offered for removal.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] AC-15: одну санкцию оставить, вторую отменить; обе записи сохраняются
- [x] AC-17: санкции чужого долга не отменяются

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- Device automation; notifications; UI

### Проверка
Leave one sanction and cancel the other. Both rows remain. A sanction on another debt is unchanged.
