## Task workspace — `task-scr-capybara-t01-action52-class-map`

- Story: [`../STORY-SCR-CAPY-TKN-04-action52-mint.md`](../STORY-SCR-CAPY-TKN-04-action52-mint.md)
- Prerequisite: TKN-02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000021-20261013-capy-tkn-04-action52-mint`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-04 · t01  
**Scaffolded:** 2026-10-13T12:54:47Z  
**Closed:** 2026-10-13T13:02:53Z  
---

## Task: Action scaffold + map 52

### Цель
`MintCapybaraTokenAction` is wired at `actionMap[52]` and `execute()` is callable from the manager. `CAPY_TOKEN_ADDRESS` comes from config and stays required.

### Code Facts
- No `capybara/packages/core/src/actions/MintCapybaraTokenAction.js`.
- `actionMap` 52 is `action52MintStub` in `capybara/packages/core/src/actions/index.js` and returns `{ ok: true, action: 52, stub: true }`.
- `keysRequiredForEnv` already requires `CAPY_TOKEN_ADDRESS` for action 52 (`capybara/packages/core/src/config/build.js` L100–L106).
- Do not change action 51.

### AC/DoD
- [x] wired in manager
- [x] Uses `CAPY_TOKEN_ADDRESS` from config (required)

### Где менять
- `capybara/packages/core/src/actions/MintCapybaraTokenAction.js` (new, CommonJS)
- `capybara/packages/core/src/actions/index.js` action 52 only

### Out of scope
- Browser mint UI
- Deploy (51)
- Changing Solidity

### Проверка
`cd capybara && npm test` (full suite at t05).
