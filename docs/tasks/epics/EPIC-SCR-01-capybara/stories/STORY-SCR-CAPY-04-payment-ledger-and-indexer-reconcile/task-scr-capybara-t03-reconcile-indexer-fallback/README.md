## Task workspace — `task-scr-capybara-t03-reconcile-indexer-fallback`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t02 (PolygonscanClient), CAPY-02 reconcileEngine exists

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Wire в reconcile; Story AC #1, #2, #3, #7  
---

## Task: implement — reconcile primary indexer + block-scan fallback

### Цель
[`reconcileEngine.js`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js) читает `actual` через PolygonscanClient; при отсутствии ключа / ошибке API → fallback на `capyToken.queryTransfers` с явным warning в логе. Бизнес-правило `owed` без изменений.

### Почему это важно
Быстрый happy-path через indexer; устойчивость при недоступности Polygonscan; ручные переводы видны через on-chain actual (Story AC #3).

### Факты из кода
1. Reconcile сейчас только block-scan: [`reconcileEngine.js`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js).
2. Chunked fallback уже есть: [`logQueryChunks.js`](../../../../../../../lib/capybara/logQueryChunks.js).
3. `aggregateTransfersByDay` — общий агрегатор для обоих источников.

### Gap / Проблема
Нет ветки indexer-primary; нет source line для presentation (t06).

### AC/DoD
- [ ] (P0) С ключом и успешным API → `actual_by_day` из indexer (Story AC #1).
- [ ] (P0) Нет ключа / ошибка indexer → fallback `queryTransfers` + warning (Story AC #2).
- [ ] (P0) `actual` включает transfers мимо скрипта (fixture/manual tx test) (Story AC #3).
- [ ] (P0) `owed = Σ max(0, expected − actual)`, один transfer — без регрессии CAPY-02/03 (Story AC #7).
- [ ] (P1) **Открытый подвопрос:** лаг indexer на «сегодня» — optional tail note; block-scan tail в v1 только если решено в task.

### Где менять код
- `scripts/lib/capybara/daily-payments/reconcileEngine.js`

### Out of scope
- Presentation source line (t06)
- Offline test suite (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments.test.js
npm test -- scripts/tests/unit/capybara/polygonscan-indexer.test.js
```
