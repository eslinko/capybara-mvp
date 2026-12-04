## Task workspace — `task-scr-capybara-t04-ndjson-rich-payment-schema`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: CAPY-02 NDJSON writer exists

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Богатый журнал; Story AC #4  
---

## Task: implement — rich payment NDJSON schema

### Цель
Расширить строку `payment` в [`ndjsonLogWriter.js:44-52`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L44) полями: `period{from,to}`, `days[]`, `from`, `to`, `block`, `timestamp`, `launched_by`, `mode`. Строки `day` без изменений.

### Почему это важно
Локальный журнал становится полноценной книгой выплат для отчётности оператору.

### Факты из кода
1. Текущая payment schema: `paid_total, txHash, confirmed, mock` only.
2. Writer: [`ndjsonLogWriter.js`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js).

### Gap / Проблема
Payment record слишком бедный для audit trail.

### AC/DoD
- [ ] (P0) Боевой `payment` содержит: `paid_total, date, txHash, period{from,to}, days[], from, to, block, timestamp, launched_by, mode` (Story AC #4).
- [ ] (P0) Backward-compatible read: старые строки без новых полей не ломают reader.
- [ ] (P1) Unit test asserts schema keys on append.

### Где менять код
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js`

### Out of scope
- Mock/prod path separation (t05)
- DailyPaymentsAction metadata pass-through (t06)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments.test.js
```
