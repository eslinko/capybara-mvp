## Task workspace — `task-scr-capybara-t02-action2-cli-dispatch`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t01 (config); STORY-SCR-CAPY-03 done (`CAPY_MODE`, `_warnGflRealityBeforeWrite`)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §action2; Story AC #1  
---

## Task: implement — CAPYBARA_ACTION=2 CLI dispatch

### Цель
`CAPYBARA_ACTION=2`; env `CAPYBARA_WALLET`, опц. `CAPYBARA_FROM`/`CAPYBARA_TO`; зарегистрировать action2 в `actions/index.js`; вызвать `_warnGflRealityBeforeWrite` перед action2 (как action1).

### Почему это важно
Без entry point оператор не может запустить дневные выплаты; fail-safe banner обязателен перед write-action.

### Факты из кода
1. `actions/index.js` — только action 0/1: [`scripts/lib/capybara/actions/index.js:18-21`](../../../../../../../lib/capybara/actions/index.js).
2. `capybara.js` валидирует wallet только для action 1: [`scripts/capybara.js:30-38`](../../../../../../../scripts/capybara.js).
3. `_warnGflRealityBeforeWrite` уже в router (CAPY-03).

### Gap / Проблема
Нет action2 в registry и CLI validation.

### AC/DoD
- [ ] (P0) `CAPYBARA_ACTION=2` + `CAPYBARA_WALLET` → dispatch DailyPaymentsAction (Story AC #1 prerequisite).
- [ ] (P0) `CAPYBARA_FROM` / `CAPYBARA_TO` пробрасываются в action.
- [ ] (P0) Неизвестный action / отсутствующий wallet → понятная ошибка.
- [ ] (P1) `_warnGflRealityBeforeWrite` перед action2 при `gfl_reality`.

### Где менять код
- `scripts/capybara.js`
- `scripts/lib/capybara/actions/index.js`

### Out of scope
- Reconcile logic (t03–t07)
- Full DailyPaymentsAction body (t05+)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
CAPYBARA_ACTION=2 CAPYBARA_WALLET=tristan node scripts/capybara.js 2>&1 | head -5
grep -n "action.*2\|DailyPayments" scripts/lib/capybara/actions/index.js
```
