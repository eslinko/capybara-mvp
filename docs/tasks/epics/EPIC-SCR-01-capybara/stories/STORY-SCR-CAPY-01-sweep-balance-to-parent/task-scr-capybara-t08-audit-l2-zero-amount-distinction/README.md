## Task workspace — `task-scr-capybara-t08-audit-l2-zero-amount-distinction`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: CAPY-01 P3 functional baseline (t01–t06 done)
- Gap: **GAP-CAPY01-L2** (audit L2)

---
**Приоритет:** P2  
**Сложность:** S  
**Статус:** done (P6 2026-07-01T06:18:25Z)  
**Wave:** `run_mode=capy01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-01-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-01-2026-07-01.md) L2  
---

## Task: fix — distinguish requested zero amount from zero balance

### Цель
When `CAPYBARA_AMOUNT=0` with positive balance, return distinct reason/message — not «баланс ребёнка равен 0».

### Почему это важно
Mislabeled skip confuses operator: balance is 100 CAPY but message says child wallet is empty.

### Факты из кода
1. Zero branch conflates cases: [`SweepToParentAction.js:66-84`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L66).
2. Shared message: [`ZERO_BALANCE_MESSAGE:6`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L6).
3. Audit failure: balance 100 + `CAPYBARA_AMOUNT=0` → `reason: zero_balance` with wrong text.

### Gap / Проблема
`amountRaw === 0n` after parse treated same as `balanceBefore === 0n`.

### AC/DoD
- [x] (P0) `CAPYBARA_AMOUNT=0` with positive balance → distinct `reason` (e.g. `requested_zero_amount`) and accurate message.
- [x] (P0) True zero balance path unchanged (`skipped`, no tx).
- [x] (P1) Unit test for explicit amount=0 vs zero balance.

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js` — `_resolveAmountRaw` + zero/skip branches
- `scripts/tests/unit/capybara/sweep-to-parent.test.js` (new case)

### Out of scope
- Friendly emoji styling (t07)
- parseUnits validation for negative/abc (t09)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep 'zero amount|zero balance'
```
