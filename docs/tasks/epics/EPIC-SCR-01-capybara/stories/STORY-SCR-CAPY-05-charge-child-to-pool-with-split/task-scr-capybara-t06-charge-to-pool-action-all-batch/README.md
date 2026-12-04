## Task workspace — `task-scr-capybara-t06-charge-to-pool-action-all-batch`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t03 (split engine), t05 (ChargeToPoolAction base)

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §`all` предпроверка; Story AC #2, #4, #5, #6, #8  
---

## Task: implement — `ChargeToPoolAction` `all` batch mode

### Цель
`CAPYBARA_WALLET=all`: split total amount; preflight all child balances; N transfers; continue on single tx failure; per-child report; split metadata + optional `batch_id` in journal.

### Почему это важно
Общие расходы делятся между детьми; политика preflight-блок vs partial single-child — осознанная асимметрия (PA Q4/Q5).

### Факты из кода
1. `all` = N txs (interview Q1): разные подписанты.
2. Split engine: t03 `splitAllocation.js`.
3. `listChildren()`: t01.

### Gap / Проблема
Нет `all` preflight, batch transfer loop, partial-failure continue.

### AC/DoD
- [ ] (P0) Equal + `CAPYBARA_SPLIT` percent paths (Story AC #2).
- [ ] (P0) Preflight: any share > balance → abort, report short child, zero txs (Story AC #4).
- [ ] (P0) One tx fails mid-batch → continue others, final pass/fail report (Story AC #5).
- [ ] (P0) TTY shows per-child amounts (Story AC #6).
- [ ] (P0) Successful charges logged with split metadata (Story AC #8).
- [ ] (P2) Optional `batch_id` linking N records (open question; non-blocker).

### Где менять код
- `scripts/lib/capybara/actions/ChargeToPoolAction.js`
- `scripts/tests/unit/capybara/charge-to-pool.test.js` (`all` scenarios)

### Out of scope
- Single-child path (t05)
- Sweep retrofit (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'all'
```
