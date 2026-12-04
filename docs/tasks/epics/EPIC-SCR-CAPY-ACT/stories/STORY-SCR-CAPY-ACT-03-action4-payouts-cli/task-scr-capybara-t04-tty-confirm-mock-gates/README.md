## Task workspace — `task-scr-capybara-t04-tty-confirm-mock-gates`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope TTY + mock gate + warn  
---

## Task: implement — TTY confirm + CAPY_MODE gates

### Цель
TTY confirm перед реальной выплатой (amount>0, `gfl_reality`), как action 2/3; уважать `CAPY_MODE` mock; вызывать `_warnGflRealityBeforeWrite` перед write path.

### Факты из кода
1. `_warnGflRealityBeforeWrite` in [`actions/index.js`](../../../../../../../packages/core/src/actions/index.js).
2. Charge/sweep TTY confirm patterns in action classes.
3. Mock mode uses mock journal dir via existing log helpers.

### AC/DoD
- [x] (P0) gfl_reality + amount>0 → TTY confirm required (cancellable).
- [x] (P0) mock mode does not require live-chain TTY for payout write path (or follows existing mock conventions).
- [x] (P0) Reality banner warn fires before write when mode=`gfl_reality`.

### Где менять код
- `ActivityPayoutAction.js` + manager wrapper

### Out of scope
- CLI argv parsing beyond existing env pattern

### Проверка
```bash
cd capybara && npm test -- --grep 'confirm|mock|ActivityPayout'
```
