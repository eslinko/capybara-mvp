## Task workspace — `task-scr-capybara-t10-audit-m1-indexer-live-indicator`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t09 recommended (V2 client); CAPY-04 P3 baseline
- Gap: **GAP-CAPY04-M1** (MEDIUM)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** scaffold (P5 2026-07-01T20:40:48Z)  
**Wave:** `run_mode=capy04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-04-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-04-2026-07-01.md) M1  
---

## Task: fix — distinguish indexer success from silent block-scan fallback

### Цель
Оператор и gate должны отличать «индексатор реально ответил» от «тихий fallback на block-scan при наличии ключа». Усилить `reconcileSource` / logging; опц. env-guarded live smoke (skip без `POLYGONSCAN_API_KEY`).

### Почему это важно
Все indexer-тесты мокают `fetch`; offline gate PASS не ловит H1-style депрекацию. При ключе в env оператор может думать, что сверка быстрая, хотя идёт block-scan.

### Факты из кода
1. `reconcileSource` уже возвращается: [`reconcileEngine.js:166-175`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L166), [`DailyPaymentsAction.js:175-188`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L175).
2. Presentation line: [`formatReconcileSourceLine`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js) — но при fallback после failed indexer warning похож на «нет ключа».
3. Все indexer tests mock fetch: [`polygonscan-indexer.test.js:39`](../../../../../../../tests/unit/capybara/polygonscan-indexer.test.js#L39).
4. Fallback catch swallows error detail for operator: [`reconcileEngine.js:88-93`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L88).

### Gap / Проблема
Нет live-preflight; нет явной индикации «ключ был, но indexer failed → fallback» vs «ключа не было».

### AC/DoD
- [ ] (P0) При `POLYGONSCAN_API_KEY` задан и indexer fail → distinct log/warning (не путать с «ключ не задан»).
- [ ] (P0) `reconcileSource === 'polygonscan'` только при успешном indexer read; иначе `'blockscan'` с причиной в log.
- [ ] (P1) Unit test: mock indexer error + key present → fallback + distinct warning message.
- [ ] (P1) Опц.: integration test / npm script live smoke (`POLYGONSCAN_API_KEY` required, skip otherwise) — operator-only, не в CI без secret.
- [ ] (P2) 92+ capybara unit tests PASS.

### Где менять код
- `scripts/lib/capybara/daily-payments/reconcileEngine.js` (`fetchTransferEvents`)
- `scripts/lib/capybara/actions/DailyPaymentsAction.js` (presentation / result metadata)
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js`

### Out of scope
- V2 migration (t09)
- Story gate reopen
- L1/L3 (t11)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
```
