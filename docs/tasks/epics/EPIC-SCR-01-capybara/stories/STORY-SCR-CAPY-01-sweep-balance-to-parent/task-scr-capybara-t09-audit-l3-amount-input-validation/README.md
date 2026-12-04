## Task workspace — `task-scr-capybara-t09-audit-l3-amount-input-validation`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t08 recommended (zero-amount distinction first)
- Gap: **GAP-CAPY01-L3** (audit L3)

---
**Приоритет:** P2  
**Сложность:** S  
**Статус:** done (P6 2026-07-01T06:18:25Z)  
**Wave:** `run_mode=capy01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-01-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-01-2026-07-01.md) L3  
---

## Task: fix — validate amount input before parseUnits

### Цель
Validate positive numeric amount string before `ethers.parseUnits`; friendly pre-send error for invalid input.

### Почему это важно
`-5` or `abc` currently reach `parseUnits` or ABI encoding with low-level ethers errors instead of operator-friendly «ошибка до отправки».

### Факты из кода
1. Direct parseUnits: [`SweepToParentAction.js:150-155`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L150).
2. Audit scenarios: `CAPYBARA_AMOUNT=-5` → negative bigint reaches transfer; `CAPYBARA_AMOUNT=abc` → raw parseUnits throw.

### Gap / Проблема
No sign/format guard before `_resolveAmountRaw` calls `parseUnits`.

### AC/DoD
- [x] (P0) Negative amount string → clear error before transfer (no ABI encoding failure).
- [x] (P0) Non-numeric amount (`abc`) → clear error before transfer.
- [x] (P1) Unit tests for `-5` and `abc` inputs.
- [x] (P1) Positive decimals still work (regression with existing partial-amount test).

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js` — `_resolveAmountRaw` or dedicated validator
- `scripts/tests/unit/capybara/sweep-to-parent.test.js`

### Out of scope
- Zero amount vs zero balance (t08)
- Emoji comms polish (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep 'invalid amount|negative amount'
```
