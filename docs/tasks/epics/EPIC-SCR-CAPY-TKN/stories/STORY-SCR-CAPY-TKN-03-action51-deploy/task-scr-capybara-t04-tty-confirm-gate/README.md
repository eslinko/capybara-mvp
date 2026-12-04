## Task workspace — `task-scr-capybara-t04-tty-confirm-gate`

- Story: [`../STORY-SCR-CAPY-TKN-03-action51-deploy.md`](../STORY-SCR-CAPY-TKN-03-action51-deploy.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-03 · t04  
**Scaffolded:** 2026-10-13T12:33:09Z  
**Closed:** 2026-10-13T12:41:41Z  
---

## Task: TTY confirm gate

### Цель
Confirm before deploy when mode is `gfl_reality`. Skip or auto-pass in non-TTY the same way the existing product pattern does. Call `_warnGflRealityBeforeWrite` on the manager path.

### Code Facts
- `_warnGflRealityBeforeWrite` is on `CapybaraActionsManager` and already runs before actions 1–4.
- `confirmGflReality` in `capybara/packages/core/src/contract-ops/index.js` calls `confirmPayment`.
- `confirmPayment` throws `TTY_REQUIRED` when `!isTty` (`capybara/packages/core/src/daily-payments/confirmPayment.js`).

### AC/DoD
- [x] confirm before deploy in gfl; skip/auto in non-TTY per existing product pattern

### Где менять
- `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js`
- `capybara/packages/core/src/actions/index.js` (warn banner before action 51)

### Out of scope
- Action 52 mint
- Auto-edit `.env`

### Проверка
`cd capybara && npm test` (full suite at t05).
