## Task workspace — `task-scr-capybara-t02-capytoken-transfer-path`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t02  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: CapyToken transfer path

### Цель
confirm/mock/receipt; **не** `ChargeToPoolAction`; pool = parent config.

### Code Facts
- `CapyToken.js` and `confirmPayment.js` exist.
- Pool is `config.parent.address`.
- Do not construct `ChargeToPoolAction`. Stay CommonJS.

### AC/DoD
- [x] Transfer reuses `CapyToken` + confirm/mock
- [x] Pool is the existing parent config

### Где менять
- Debt action calls `CapyToken`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
Mock repay does not broadcast. The recipient is the parent pool.
