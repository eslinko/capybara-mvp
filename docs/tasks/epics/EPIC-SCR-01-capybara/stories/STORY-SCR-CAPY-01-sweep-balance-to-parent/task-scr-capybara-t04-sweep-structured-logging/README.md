## Task workspace — `task-scr-capybara-t04-sweep-structured-logging`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t03 (transfer + receipt)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) Scope §logging; Story AC #3  
---

## Task: implement — structured sweep logging

### Цель
Log wallet name, child address, parent address, transfer amount in $CAPY (human) and raw, txHash, balance before/after.

### Почему это важно
Interview decision: parent must see **how much** was swept in operator logs for fiat reconciliation.

### Факты из кода
1. Logger singleton: [`scripts/lib/utils/Logger.js`](../../../../../../../lib/utils/Logger.js) — reused across capybara.
2. Decimals for human format: [`scripts/lib/capybara/CapyToken.js:76-78`](../../../../../../../lib/capybara/CapyToken.js).
3. Story Scope verbatim: wallet name, child addr, parent addr, amount ($CAPY + raw), txHash, balance before/after.

### Gap / Проблема
No structured log output for action1 sweep path.

### AC/DoD
- [ ] (P0) Log includes human $CAPY amount via `ethers.formatUnits(raw, decimals)` (Story AC #3).
- [ ] (P0) Log includes raw amount (bigint/string) (Story AC #3).
- [ ] (P0) Log includes balance before and after sweep (Story AC #3).
- [ ] (P0) Log includes wallet name, child address, parent address, txHash (Story Scope).

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js`

### Out of scope
- CLI args (t01)
- Amount validation (t02)
- Unit test assertions (t05 implements verify)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep 'sweep.*log'  # after t05
```
