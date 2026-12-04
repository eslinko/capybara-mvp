## Task workspace — `task-scr-capybara-t02-sweep-amount-resolution`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t01 (CLI wallet arg + action1 registration)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) Scope §balance/amount; Story AC #1, #2, #5, #7  
---

## Task: implement — sweep amount resolution before transfer

### Цель
Read `balanceOf(child)` via CapyToken; resolve transfer amount as specified human units (parse via `decimals()`) or full balance; validate `amount <= balance`.

### Почему это важно
Sending tx without pre-validation causes chain reverts and wastes gas; zero-balance must not send empty transfer.

### Факты из кода
1. Balance read: [`scripts/lib/capybara/CapyToken.js:71-73`](../../../../../../../lib/capybara/CapyToken.js) — `getBalance(address)`.
2. Transfer entry: [`CapyToken.js:92-107`](../../../../../../../lib/capybara/CapyToken.js) — expects raw amount bigint.
3. Decimals: [`CapyToken.js:76-78`](../../../../../../../lib/capybara/CapyToken.js) — `getDecimals()`.
4. Child wallet keys: [`WalletRegistry.js:33-36`](../../../../../../../lib/capybara/WalletRegistry.js) — tristan/bastian have privateKey.

### Gap / Проблема
No `SweepToParentAction` module; no parseUnits/formatUnits path for optional `CAPYBARA_AMOUNT`.

### AC/DoD
- [ ] (P0) Specified amount parsed with `ethers.parseUnits(amount, decimals)` (Story AC #1).
- [ ] (P0) No amount → use full `balanceOf(child)` (Story AC #2).
- [ ] (P0) Balance = 0 → log «нечего переводить», return without tx (Story AC #5).
- [ ] (P0) Amount > balance → error before send (Story AC #7).
- [ ] (P1) Module export callable from action1 handler (t03 wires execution).

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js` (new)
- Wire from `scripts/lib/capybara/actions/index.js` action1 handler

### Out of scope
- Receipt wait (t03)
- Structured logging fields (t04)
- Offline tests (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/lib/capybara/actions/SweepToParentAction.js || echo "create in P3"
npm run test:unit -- --grep 'sweep.*amount'  # after t05
```
