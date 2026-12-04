## Task workspace — `task-scr-capybara-t04-reconcile-engine`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t01 (daily rates), t03 (period)

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Сверка; Story AC #1, #5; P1 decision block→day  
---

## Task: implement — reconcile engine (parent→child transfers)

### Цель
`queryTransfers(parent→child)` за период; агрегировать по календарному дню (block timestamp); `expected_day = daily rate`; `owed_day = max(0, expected−actual)`; `owed_total = Σ owed_day`.

### Почему это важно
Ядро story — reconcile-aware сумма к доплате без двойной оплаты уже покрытых дней.

### Факты из кода
1. `queryTransfers` в CapyToken: [`scripts/lib/capybara/CapyToken.js`](../../../../../../../lib/capybara/CapyToken.js).
2. Daily rate из config (t01).

### Gap / Проблема
Нет модуля сверки on-chain факта с ожиданием по дням.

### AC/DoD
- [ ] (P0) `owed_total = Σ max(0, expected_day − actual_day)`; переплата не уменьшает другие дни (Story AC #5).
- [ ] (P0) Transfer events parent→child агрегированы по UTC-календарному дню.
- [ ] (P1) **Block→day (P1 decision):** `blockNumber` + `provider.getBlock(timestamp)`; в v1 без full binary search — тесты с фиксированными timestamps.
- [ ] (P1) Возвращает per-day breakdown + `owed_total` для presentation layer.

### Где менять код
- `scripts/lib/capybara/daily-payments/reconcileEngine.js` (new)

### Out of scope
- CLI presentation (t05)
- Transfer execution (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments-reconcile.test.js
```
