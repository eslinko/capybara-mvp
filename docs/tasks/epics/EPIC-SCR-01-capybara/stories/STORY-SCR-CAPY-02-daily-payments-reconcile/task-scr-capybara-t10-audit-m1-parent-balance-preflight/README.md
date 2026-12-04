## Task workspace — `task-scr-capybara-t10-audit-m1-parent-balance-preflight`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: CAPY-02 P3 functional baseline (t01–t09 done, gate PASS)
- Gap: **GAP-CAPY02-M1** (audit M1)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P6 2026-07-01T07:45:38Z)  
**Wave:** `run_mode=capy02_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-02-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-02-2026-07-01.md) M1  
---

## Task: fix — parent balance pre-flight before daily payment transfer

### Цель
Перед TTY confirm (после расчёта `owedTotal`): проверить баланс parent через `capyToken.getBalance(parentAddress)`. Если `balance < owedTotal` → понятная RU ошибка (как sweep «сумма > баланс»), без confirm и без transfer.

### Почему это важно
В `gfl_reality` при недостаточном балансе parent transfer ревертится on-chain (потеря gas + сырой ethers error) вместо дружелюбного pre-flight. Amount math корректен — риск revert, не wrong-amount.

### Факты из кода
1. `DailyPaymentsAction` не вызывает `getBalance` для parent: [`DailyPaymentsAction.js:179-182`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L179) сразу confirm → transfer.
2. Sweep pre-check pattern: [`SweepToParentAction.js:116-119`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L116) `amountRaw > balanceBefore` → friendly error.
3. Parent address: `config.parent.address` [`DailyPaymentsAction.js:93`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L93).
4. Audit failure scenario: owed 15 CAPY, parent balance 10 → confirm «да» → tx revert.

### Gap / Проблема
Отсутствует parent balance pre-flight перед confirm/transfer в action 2.

### AC/DoD
- [x] (P0) После `owedTotal > 0` и до `confirmPayment`: `getBalance(parentAddress)`; `balance < owedTotal` → throw/exit с RU сообщением (зеркало sweep).
- [x] (P0) При достаточном балансе — текущий flow без регрессии (63 tests baseline).
- [x] (P1) Unit test: stub parent balance < owed → no `transfer`, no confirm path; friendly error.

### Где менять код
- `scripts/lib/capybara/actions/DailyPaymentsAction.js`
- `scripts/tests/unit/capybara/daily-payments.test.js`

### Out of scope
- Child balance check (не нужен для parent→child pay)
- Story gate reopen (functional AC met; M1 — robustness)
- L1–L4 (t11, t12)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
