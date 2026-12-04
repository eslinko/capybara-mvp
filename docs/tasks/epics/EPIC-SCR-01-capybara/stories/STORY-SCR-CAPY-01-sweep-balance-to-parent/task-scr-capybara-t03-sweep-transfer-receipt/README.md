## Task workspace — `task-scr-capybara-t03-sweep-transfer-receipt`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t02 (resolved amount)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) Scope §transfer+receipt; Story AC #1, #2, #4  
---

## Task: implement — child-signed transfer and receipt wait with retry

### Цель
Execute `transfer(PARENT_ADDRESS, amount)` signed by child wallet; wait for receipt using `waitForTransactionReceipt` with rate-limit retry.

### Почему это важно
Story requires on-chain sweep with confirmed receipt; raw `tx.wait()` alone lacks RPC fallback resilience on Polygon.

### Факты из кода
1. CapyToken.transfer (child signer): [`scripts/lib/capybara/CapyToken.js:104-106`](../../../../../../../lib/capybara/CapyToken.js) — `Wallet` + `contractWithSigner.transfer`.
2. Write pattern: [`scripts/lib/core/CoreLogic.js:26-35`](../../../../../../../lib/core/CoreLogic.js) — connect signer → tx → wait.
3. Receipt retry: [`scripts/lib/utils/RateLimitHelpers.js:470`](../../../../../../../lib/utils/RateLimitHelpers.js) — `waitForTransactionReceipt`.
4. Parent address from config: [`scripts/lib/capybara/config/build.js`](../../../../../../../lib/capybara/config/build.js) — `PARENT_ADDRESS`.

### Gap / Проблема
`CapyToken.transfer` returns tx response but action1 does not wait for receipt; no sweep orchestration module.

### AC/DoD
- [ ] (P0) Transfer recipient = `config.parent.address` (Story AC #4).
- [ ] (P0) Transfer signed by child private key from WalletRegistry (Story AC #4).
- [ ] (P0) After receipt, txHash available for logging (Story AC #1, #2).
- [ ] (P1) Uses `waitForTransactionReceipt` (or `executeWithRateLimitRetry` wrapper) per story Scope.

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js`
- `scripts/lib/capybara/actions/index.js` — action1 calls sweep execute

### Out of scope
- Amount parsing (t02)
- Log formatting (t04)
- Unit tests (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n waitForTransactionReceipt scripts/lib/capybara/actions/SweepToParentAction.js || echo "wire in P3"
npm run test:unit -- --grep 'sweep.*transfer'  # after t05
```
