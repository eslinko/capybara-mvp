## Task workspace — `task-scr-capybara-t02-mode-router-wire`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t01 (`config.mode` exists)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Scope §Проброс режима  
---

## Task: implement — wire config.mode through CapybaraRouter to CapyToken

### Цель
`config.mode` прокинут из `CapybaraRouter.initialize` в конструктор `CapyToken` (как `rpcManager`/`chainId`).

### Почему это важно
`CapyToken.transfer` должен знать режим для гейта записи; actions читают mode через router.config.

### Факты из кода
1. Router passes only `{ rpcManager, chainId }`: [`scripts/lib/capybara/CapybaraRouter.js:37-43`](../../../../../../../lib/capybara/CapybaraRouter.js).
2. `CapyToken` constructor accepts options object (rpcManager, chainId) — no `mode` yet: [`scripts/lib/capybara/CapyToken.js`](../../../../../../../lib/capybara/CapyToken.js).

### Gap / Проблема
Mode не доходит до `CapyToken`; transfer gate невозможен без wire.

### AC/DoD
- [ ] (P0) `CapybaraRouter` передаёт `mode: this.config.mode` в `CapyToken`.
- [ ] (P0) `CapyToken` хранит `this.mode` (default `'mock'` если options omit).
- [ ] (P1) `this.router.config.mode` доступен в `CapybaraActionsManager` для t05.

### Где менять код
- `scripts/lib/capybara/CapybaraRouter.js`
- `scripts/lib/capybara/CapyToken.js` (constructor only — transfer logic in t03)

### Out of scope
- `transfer` mock branch (t03)
- Health check output (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n "mode" scripts/lib/capybara/CapybaraRouter.js scripts/lib/capybara/CapyToken.js
```
