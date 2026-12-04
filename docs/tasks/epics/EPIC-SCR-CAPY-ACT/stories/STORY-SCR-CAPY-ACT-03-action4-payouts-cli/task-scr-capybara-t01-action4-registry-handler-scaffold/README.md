## Task workspace — `task-scr-capybara-t01-action4-registry-handler-scaffold`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: ACT-01 + ACT-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope register + handler · backlog ACT-03  
---

## Task: implement — action 4 registry + ActivityPayoutAction scaffold

### Цель
Зарегистрировать `CAPYBARA_ACTION=4` в `CapybaraActionsManager`; scaffold `ActivityPayoutAction.js` (per-child only: `tristan`|`bastian`). Не через CAPY-10.

### Факты из кода
1. Action map 0–3 only: [`actions/index.js`](../../../../../../../packages/core/src/actions/index.js).
2. Pattern: `ChargeToPoolAction` / `SweepToParentAction` + manager wrappers.
3. Router exposes `route(action)`.

### AC/DoD
- [x] (P0) Map entry `[4, () => this.action4ActivityPayout()]` (or equivalent name).
- [x] (P0) `ActivityPayoutAction` class file exists; rejects non-child wallets.
- [x] (P0) No CAPY-10 ProductAction wiring.

### Где менять код
- `capybara/packages/core/src/actions/index.js`
- `capybara/packages/core/src/actions/ActivityPayoutAction.js` (new)

### Out of scope
- Full env/amount/journal (t02–t03); CLI precheck (t05); docs

### Проверка
```bash
cd capybara && node -e "require('./packages/core/src/actions/ActivityPayoutAction')"
```
