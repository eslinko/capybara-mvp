## Task workspace — `task-scr-capybara-t05-charge-to-pool-action-single`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t02 (journal writer), t04 (dispatch wire)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Одиночное списание; Story AC #1, #6, #7, #8  
---

## Task: implement — `ChargeToPoolAction` single-child path

### Цель
Новый `ChargeToPoolAction.js`: один ребёнок (`tristan`|`bastian`); partial charge при `balance < amount` + `shortfall` в журнале; TTY confirm; `transfer(child→parent)`; `type:'charge'` log.

### Почему это важно
Базовый сценарий action 3 — списание с одного ребёнка в пул с частичным списанием при нехватке.

### Факты из кода
1. Sweep child→parent pattern: [`SweepToParentAction.js:156`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L156).
2. TTY confirm: [`confirmPayment.js`](../../../../../../../lib/capybara/daily-payments/confirmPayment.js).
3. Receipt retry: [`RateLimitHelpers.waitForTransactionReceipt`](../../../../../../../lib/utils/RateLimitHelpers.js#L470).
4. Mock gate: `CapyToken.transfer` + `CAPY_MODE` (CAPY-03).

### Gap / Проблема
`ChargeToPoolAction.js` не существует; нет single-child charge flow.

### AC/DoD
- [ ] (P0) `CAPYBARA_WALLET=tristan|bastian` + amount → child→parent transfer (Story AC #1).
- [ ] (P0) `balance < amount` → charge available balance + `shortfall` in journal (Story AC #1).
- [ ] (P0) TTY confirm with amount; «нет» → no tx (Story AC #6).
- [ ] (P0) No TTY in `gfl_reality` → error (Story AC #6).
- [ ] (P0) `CAPY_MODE=mock` → no real tx, mock journal channel (Story AC #7).
- [ ] (P0) Journal `type:'charge'` with rich fields (Story AC #8).

### Где менять код
- `scripts/lib/capybara/actions/ChargeToPoolAction.js` (new)
- `scripts/tests/unit/capybara/charge-to-pool.test.js` (single scenarios)

### Out of scope
- `all` batch mode (t06)
- Split engine (t03)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'single'
```
