## Task workspace — `task-scr-capybara-t05-action1-offline-unit-tests`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t01–t04 (implementation complete)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) Story AC #8; edge AC #5–#7  
---

## Task: tests — action1 offline unit tests with mock token

### Цель
Offline tests mock `balanceOf`/`transfer`; verify transfer args, logged amounts, and edge cases without live RPC.

### Почему это важно
Story AC #8 requires mock token coverage; prevents regressions on amount parsing and zero-balance paths.

### Факты из кода
1. Mock token pattern: [`scripts/tests/unit/capybara/capy-token.test.js:29-69`](../../../../../../../tests/unit/capybara/capy-token.test.js).
2. Router dispatch test: [`scripts/tests/unit/capybara/router.test.js`](../../../../../../../tests/unit/capybara/router.test.js).
3. WalletRegistry errors: [`scripts/tests/unit/capybara/wallet-registry.test.js`](../../../../../../../tests/unit/capybara/wallet-registry.test.js).

### Gap / Проблема
No `sweep-to-parent.test.js`; action 1 not covered in router tests.

### AC/DoD
- [ ] (P0) Mock token: assert `transfer(parentAddress, expectedRawAmount)` args (Story AC #8).
- [ ] (P0) Assert logged human + raw amounts (Story AC #3, #8).
- [ ] (P0) Full sweep: no amount → entire balance transferred (Story AC #2).
- [ ] (P0) Partial amount: exact specified transfer (Story AC #1).
- [ ] (P0) Zero balance: no transfer call (Story AC #5).
- [ ] (P0) Unknown wallet / missing key: error (Story AC #6).
- [ ] (P0) Amount > balance: error before transfer (Story AC #7).
- [ ] (P1) `router.test.js` includes action 1 in available actions.

### Где менять код
- `scripts/tests/unit/capybara/sweep-to-parent.test.js` (new)
- `scripts/tests/unit/capybara/router.test.js` (extend)

### Out of scope
- Live mainnet/polygon RPC tests
- CAPY-02 action tests

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep 'capybara.*sweep|action1'
```
