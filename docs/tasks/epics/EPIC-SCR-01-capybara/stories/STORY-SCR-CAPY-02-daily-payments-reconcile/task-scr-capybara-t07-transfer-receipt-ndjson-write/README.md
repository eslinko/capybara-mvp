## Task workspace — `task-scr-capybara-t07-transfer-receipt-ndjson-write`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t01 (parent key), t06 (confirm «да»), STORY-SCR-CAPY-03 (`CAPY_MODE` gate)

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Перевод, §Лог; Story AC #8, #11, #12  
---

## Task: implement — transfer, receipt retry, NDJSON append

### Цель
On «да» + `owed_total>0`: `capyToken.transfer('parent', child, owedRaw)`; receipt retry; mock path respects `CAPY_MODE`. NDJSON append daily rows + payment record; mkdir `scripts/logs/capybara/`.

### Почему это важно
Исполнение долга одним переводом; аудит в per-wallet логе; mock не шлёт реальные tx.

### Факты из кода
1. Receipt retry: [`SweepToParentAction.js:156-168`](../../../../../../../lib/capybara/actions/SweepToParentAction.js).
2. `CapyToken.transfer` mock gate: real only `gfl_reality` (CAPY-03 audit).

### Gap / Проблема
Нет write-path для action2 и NDJSON persistence.

### AC/DoD
- [ ] (P0) «да» + `owed_total>0` → один `transfer('parent', childAddress, owedRaw)`, parent signs; txHash в логе; receipt с retry (Story AC #8).
- [ ] (P0) `CAPY_MODE=mock` → перевод не уходит, лог `[MOCK]` (Story AC #11).
- [ ] (P0) NDJSON append: day rows + payment record; mkdir при отсутствии; без overwrite (Story AC #12).
- [ ] (P1) Dedup: append per run, day lines keyed by date.

### Где менять код
- `scripts/lib/capybara/actions/DailyPaymentsAction.js`
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js` (new)

### Out of scope
- Offline test suite (t08)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments-transfer.test.js
```
