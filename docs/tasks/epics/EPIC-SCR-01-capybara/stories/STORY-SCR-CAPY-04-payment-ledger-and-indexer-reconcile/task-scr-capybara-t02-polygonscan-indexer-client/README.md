## Task workspace — `task-scr-capybara-t02-polygonscan-indexer-client`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t01 (config exposes API key)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Indexer-клиент; Story AC #1  
---

## Task: implement — PolygonscanClient token transfers

### Цель
Новый модуль `PolygonscanClient.js`: запрос token transfers `$CAPY` с `from=parent`, `to=child` за период; нормализация ответа в формат событий для [`aggregateTransfersByDay`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L16) (`blockNumber`, `value`, timestamp/день).

### Почему это важно
Заменяет ~25k RPC block-scan одним (или пагинированным) HTTP-запросом к индексатору — секунды вместо часов.

### Факты из кода
1. `aggregateTransfersByDay` ожидает массив transfer-like events: [`reconcileEngine.js:16`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js).
2. Текущий block-scan: [`CapyToken.queryTransfers`](../../../../../../../lib/capybara/CapyToken.js#L148).
3. Indexer-клиента нет (verified 2026-07-01).

### Gap / Проблема
Нет HTTP-клиента Polygonscan; reconcile напрямую вызывает `queryTransfers`.

### AC/DoD
- [ ] (P0) Метод возвращает transfers parent→child за `[fromDate, toDate]` в формате, совместимом с `aggregateTransfersByDay` (Story AC #1).
- [ ] (P0) Один логический «read» на пару (token, child address) за период — без block-scan loop.
- [ ] (P1) **Открытый подвопрос (P1 note, не AC):** пагинация Polygonscan — реализовать page loop или задокументировать лимит + test fixture с multi-page stub.
- [ ] (P1) Ошибки API (rate limit, invalid key) пробрасываются для fallback в t03.

### Где менять код
- `scripts/lib/capybara/indexer/PolygonscanClient.js` (new)

### Out of scope
- Reconcile fallback wiring (t03)
- Config validation (t01)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/polygonscan-indexer.test.js
```
