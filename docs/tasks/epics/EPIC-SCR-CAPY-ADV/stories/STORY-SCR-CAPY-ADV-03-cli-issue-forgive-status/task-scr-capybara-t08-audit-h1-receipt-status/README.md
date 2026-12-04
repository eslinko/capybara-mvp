## Task workspace — `task-scr-capybara-t08-audit-h1-receipt-status`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-03 P3 Done · gap GAP-CAPYADV03-H1 still OPEN

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capyadv03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** audit ADV-03 · GAP-CAPYADV03-H1  
**Scaffolded:** 2026-11-10T16:33:00Z  
---

## Task: Failed receipt must not open an advance

### Цель
Не дописывать событие `issue`, если receipt не успешен. Успешный mock-путь `mock:` не менять.

### Code Facts
- `transferPoolToChild` возвращает `tx.hash` и не читает `receipt.status` (`packages/core/src/actions/AdvanceLedgerAction.js`).
- `pollForReceipt` отдаёт первый receipt. Его не менять для Debt и action 4.
- Аудит: `scripts/docs/analysis/audit-STORY-SCR-CAPY-ADV-03-2026-11-10.md` §GAP-CAPYADV03-H1.

### AC/DoD
- [x] Неуспешный receipt не создаёт файл журнала аванса

### Где менять
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- `capybara/tests/unit/advance-cli.test.js`

### Out of scope
- `settle`. Хук action 4. Глобальная правка `pollForReceipt`. Mock-хеш `mock:`.

### Проверка
Unit: receipt со статусом неуспеха не создаёт файл журнала. Существующий mock issue 400 остаётся зелёным. `cd capybara && npm test`.
