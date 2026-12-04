## Task workspace — `task-scr-capybara-t11-audit-l1-l2-reconcile-bounds-null-guard`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t10 (recommended order); CAPY-02 P3 baseline
- Gap: **GAP-CAPY02-L1**, **GAP-CAPY02-L2** (audit L1, L2)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-07-01T07:45:38Z)  
**Wave:** `run_mode=capy02_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-02-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-02-2026-07-01.md) L1, L2  
---

## Task: fix — reconcile block bounds + getBlock null guard

### Цель
**L1:** Ограничить `fromBlock` началом периода (v1: приближение по avg block time / helper; без full binary search — как story P1 decision). **L2:** Guard `provider.getBlock` returning `null` → понятная ошибка reconcile вместо `TypeError`.

### Почему это важно
Сейчас каждый run сканирует всю историю Transfer parent→child (`fromBlock=0`) и вызывает `getBlock` без null-check — perf/scale и хрупкость на pruned/reorg RPC.

### Факты из кода
1. Full-history scan: [`reconcileEngine.js:67-75`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L67) `fromBlock = 0`, `toBlock = 'latest'`.
2. Null-deref risk: [`reconcileEngine.js:27-28`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L27) `block.timestamp` без guard.
3. Story deferred subquestion: date→block range (backlog «дата → диапазон блоков»).
4. Owed math unchanged — только bounds и error handling.

### Gap / Проблема
O(full token history) per run + uncaught null block.

### AC/DoD
- [x] (P1) `reconcileDailyPayments` принимает/вычисляет `fromBlock` bounded by period start (not 0 by default).
- [x] (P1) `getBlock` returns `null` → thrown Error с понятным сообщением (не TypeError).
- [x] (P1) Unit tests: mocked provider with null block; bounded fromBlock passed to `queryTransfers`.
- [x] (P2) 63+ capybara tests PASS без регрессии owed math.

### Где менять код
- `scripts/lib/capybara/daily-payments/reconcileEngine.js`
- опц. `scripts/lib/capybara/daily-payments/dateUtils.js` (block estimate helper)
- `scripts/tests/unit/capybara/daily-payments.test.js`

### Out of scope
- Full binary search by timestamp (defer v2)
- NDJSON / period UX (t12)
- Story gate reopen

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
