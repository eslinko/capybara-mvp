## Task workspace — `task-scr-capybara-t02-logger-api`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: t01 DOM id

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t02 · TECH §4  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: Logger API `appendMintDebug` / `clearMintDebug`

### Цель
Append-only лог + mask PK/RPC key.

### Code Facts
- `capybara/scripts/capybara-mint.js` exports `globalThis.runCapyMint` / `bindCapyMintPage` (L174–177). No `appendMintDebug`.
- TECH §4 default placement: same file, not a new module. Skill ESM preference does not apply: page loads classic scripts.
- Success path calls `form.reset()` (L169). HTML clear control is `type="reset"` (HTML L393).

### AC/DoD
- [x] API как TECH §4; export на `globalThis`
- [x] Timestamp + level; auto-scroll
- [x] `clearMintDebug` на form `reset`

### Где менять
- `capybara/scripts/capybara-mint.js`

### Out of scope
- Instrument всех шагов (t03)

### Проверка
В консоли `appendMintDebug('info','ping')` → строка в `#mintDebugTerminal`.
