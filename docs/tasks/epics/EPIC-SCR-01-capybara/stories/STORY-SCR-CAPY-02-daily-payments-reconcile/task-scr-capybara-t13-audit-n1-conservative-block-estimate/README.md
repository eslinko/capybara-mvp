## Task workspace — `task-scr-capybara-t13-audit-n1-conservative-block-estimate`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t11 done (L1 ввёл `estimateFromBlockForUtcDate`); CAPY-02 P6 audit wave closed; reaudit P7
- Gap: **GAP-CAPY02-N1** (reaudit N1)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P6 2026-07-01T08:26:28Z)  
**Wave:** `run_mode=capy02_reaudit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`reaudit-STORY-SCR-CAPY-02-2026-07-01.md`](../../../../../../analysis/reaudit-STORY-SCR-CAPY-02-2026-07-01.md) N1  
---

## Task: fix — conservative block-range estimate (overpay prevention)

### Цель
Сделать оценку `fromBlock` для reconcile **консервативной**: `fromBlock` ≤ истинного блока начала периода, чтобы на fast-block chain (block time &lt; 2s) ранние in-period `Transfer(parent→child)` не пропускались и `owed` не завышался.

### Почему это важно
L1 fix заменил `fromBlock=0` на avg-block-time estimate без safety margin. При `realSecPerBlock < DEFAULT_SEC_PER_BLOCK (2)` estimate landing **after** true period start → missed transfers → `actual` undercount → `owed` **overstated** → parent может переплатить в `gfl_reality`.

### Факты из кода
1. Divisor без cushion: [`dateUtils.js:61-83`](../../../../../../../lib/capybara/daily-payments/dateUtils.js#L61) `DEFAULT_SEC_PER_BLOCK = 2`; `blocksBack = floor(secDiff / 2)`; `fromBlock = max(0, latest.number - blocksBack)`.
2. Engine uses estimate: [`reconcileEngine.js:74-86`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L74) `fromBlock = await estimateFromBlockForUtcDate(provider, periodDays[0])` → `queryTransfers(..., fromBlock, toBlock)`.
3. Reaudit math: estimate safe only when `realSecPerBlock ≥ 2`; sub-2s chains in scope (`CAPY_CHAIN_ID` configurable).
4. Test gap: L1 test only asserts `fromBlock > 0` ([`daily-payments.test.js:169-195`](../../../../../../../tests/unit/capybara/daily-payments.test.js#L169)) — no conservativeness assertion.
5. Failure scenario (reaudit): early-day payment below estimated `fromBlock` → reconcile misses it → inflated confirm sum.

### Gap / Проблема
Block-range estimate trades guaranteed correctness for perf without margin — MEDIUM overpay vector on ≤2s block chains.

### AC/DoD
- [x] (P0) `fromBlock` estimate **консервативен**: на mocked fast-block chain in-period transfer at period start still within `queryTransfers` range.
- [x] (P0) Реализация: divisor ниже реального block time и/или fixed block cushion (reaudit §N1 mitigations); без full binary search (v2).
- [x] (P1) Unit test: mocked provider with `realSecPerBlock < 2s` — transfer at true period-start block is included in query range.
- [x] (P2) 69 capybara unit tests PASS без регрессии owed math.

### Где менять код
- `scripts/lib/capybara/daily-payments/dateUtils.js`
- опц. `scripts/lib/capybara/daily-payments/reconcileEngine.js` (cushion at engine level)
- `scripts/tests/unit/capybara/daily-payments.test.js`

### Out of scope
- Full binary search by timestamp (defer v2)
- Story gate reopen
- CAPY-01 N1 (fractional&gt;decimals)
- e2e REG-1 (`node-reset-validation.e2e.test.js`)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
