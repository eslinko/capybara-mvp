## Task workspace — `task-scr-capybara-t04-action3-dispatch-and-env`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t01 (registry); ChargeToPoolAction stub ok for wiring

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Диспетч action 3; Story AC #1, #10  
---

## Task: implement — action 3 dispatch + runtime env docs

### Цель
Добавить `[3, action3ChargeToPool()]` в [`actions/index.js`](../../../../../../../lib/capybara/actions/index.js); разбор `CAPYBARA_WALLET`, `CAPYBARA_AMOUNT`, `CAPYBARA_SPLIT`; `_warnGflRealityBeforeWrite()`; документировать env в `capybara.env.example`.

### Почему это важно
Без dispatch action 3 недоступен через `CAPYBARA_ACTION=3`; оператору нужна документация runtime-env.

### Факты из кода
1. Actions 0/1/2 only: [`actions/index.js:19-23`](../../../../../../../lib/capybara/actions/index.js#L19).
2. Action 1 env pattern: `CAPYBARA_WALLET`, `CAPYBARA_AMOUNT` ([`actions/index.js:51-52`](../../../../../../../lib/capybara/actions/index.js#L51)).
3. `capybara.env.example` documents action 1/2 CLI env; action 3 absent.

### Gap / Проблема
Action 3 не зарегистрирован; env action 3 не документирован.

### AC/DoD
- [ ] (P0) `getAvailableActions()` includes `3`.
- [ ] (P0) `action3ChargeToPool()` reads env and delegates to `ChargeToPoolAction` (Story AC #1 wiring).
- [ ] (P0) Unknown `CAPYBARA_WALLET` (not child, not `all`) → error before transfer (Story AC #10).
- [ ] (P1) `capybara.env.example` — `CAPYBARA_WALLET=…|all`, `CAPYBARA_AMOUNT`, `CAPYBARA_SPLIT`.

### Где менять код
- `scripts/lib/capybara/actions/index.js`
- `scripts/capybara.env.example`
- `scripts/lib/capybara/actions/ChargeToPoolAction.js` (import/wire)

### Out of scope
- Full charge logic (t05/t06)
- Split engine (t03)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n 'CAPYBARA_ACTION=3\|action3\|\[3,' scripts/lib/capybara/actions/index.js scripts/capybara.env.example
```
