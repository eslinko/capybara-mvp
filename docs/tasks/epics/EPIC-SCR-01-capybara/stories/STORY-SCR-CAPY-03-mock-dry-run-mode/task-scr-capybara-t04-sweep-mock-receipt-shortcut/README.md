## Task workspace — `task-scr-capybara-t04-sweep-mock-receipt-shortcut`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t03 (synthetic mock tx from `CapyToken.transfer`)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Scope §Получатель чека; Story AC #3  
---

## Task: implement — SweepToParentAction mock receipt shortcut

### Цель
В mock: не вызывать `waitForTransactionReceipt` на fake hash; лог `[MOCK]`; баланс «после» = «до» (перевод не произошёл).

### Почему это важно
`getTransactionReceipt(fakeHash)` на реальном RPC зависает/таймаутит — sweep в mock не должен висеть.

### Факты из кода
1. Sweep always waits receipt: [`scripts/lib/capybara/actions/SweepToParentAction.js:156-168`](../../../../../../../lib/capybara/actions/SweepToParentAction.js).
2. Balance after read: [`scripts/lib/capybara/actions/SweepToParentAction.js:174-176`](../../../../../../../lib/capybara/actions/SweepToParentAction.js).
3. `router.config.mode` available after t02.

### Gap / Проблема
Mock sweep path блокируется на receipt wait; balance-after implies real transfer.

### Решение (P1 decomposition)
- Если `config.mode === 'mock'`: skip `RateLimitHelpers.waitForTransactionReceipt` OR rely on synthetic `tx.wait()` from t03; log `[MOCK]` at receipt step.
- `balanceAfter` = `balanceBefore` in mock (document in log).

### AC/DoD
- [ ] (P0) Mock sweep completes full path without hang (Story AC #3).
- [ ] (P0) Decimals/symbol/balance before, amount resolution, transfer log — all run.
- [ ] (P0) No real tx on chain in mock.
- [ ] (P1) `[MOCK]` markers in sweep logs for mock path.

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js`

### Out of scope
- CapyToken transfer gate (t03)
- Health banner (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n 'MOCK\|mode' scripts/lib/capybara/actions/SweepToParentAction.js
npx mocha 'scripts/tests/unit/capybara/*sweep*mock*.test.js' --config scripts/tests/.mocharc.json 2>/dev/null || true
```
