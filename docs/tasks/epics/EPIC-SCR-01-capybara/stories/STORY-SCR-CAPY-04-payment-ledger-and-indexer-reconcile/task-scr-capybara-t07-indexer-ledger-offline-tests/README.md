## Task workspace — `task-scr-capybara-t07-indexer-ledger-offline-tests`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t01–t06 implementation

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story AC #8, #7  
---

## Task: implement — offline tests (indexer, ledger, mock/prod, regression)

### Цель
Offline-тесты: mock PolygonscanClient (success + error→fallback); rich payment schema; mock/prod log separation; CAPY-02/03 regression suite green. Без реальной сети и без `capybara.env`.

### Почему это важно
Story AC #8 требует полное offline покрытие новых путей без live Polygonscan/RPC.

### Факты из кода
1. Existing suite: `scripts/tests/unit/capybara/*.test.js` (70+ tests post CAPY-02).
2. `daily-payments.test.js` — extend for indexer/fallback/ledger.

### Gap / Проблема
Нет тестов PolygonscanClient; нет fixture parity indexer vs block-scan.

### AC/DoD
- [ ] (P0) Mock indexer success → reconcile uses indexer path (Story AC #8).
- [ ] (P0) Mock indexer error → fallback + warning (Story AC #8).
- [ ] (P0) Rich payment schema + mock/prod separation tests (Story AC #8).
- [ ] (P0) CAPY-02/03 owed/mock/TTY tests remain green (Story AC #7, #8).
- [ ] (P1) Fixture: indexer result matches block-scan aggregate on same synthetic transfers.

### Где менять код
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` (new)
- `scripts/tests/unit/capybara/daily-payments.test.js` (extend)

### Out of scope
- Live Polygonscan integration test
- Story gate artifact (t08)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
