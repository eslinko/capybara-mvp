## Task workspace — `task-scr-capybara-t01-selection-rule-create-auth-runtime`

- Story: [`../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`](../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md)
- Prerequisite: SBPORT-01 `createLiveSupabaseAuthPort` Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000080-20261124-capy-sbport-02-host-live-port-wiring`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-02 · `task-scr-capybara-t01-selection-rule-create-auth-runtime`  
**Scaffolded:** 2026-11-24T14:29:45Z  
---

## Task: implement — Selection rule in createAuthRuntime

### Цель
When auth env config Present → `createLiveSupabaseAuthPort`; `opts.authPort` inject overrides for tests. Forbid silent memory when config Present. Path: `host/authHttp.js` `createAuthRuntime`. Do not invent AC / invent env names.

### Code Facts
- `authPort: opts.authPort || createMemorySupabaseAuthDouble()` Present (silent default).
- `createLiveSupabaseAuthPort` Present (SBPORT-01).

### AC/DoD
- [x] Production path uses live port when config Present (AC-S01)

### Где менять
- `capybara/host/authHttp.js` (`createAuthRuntime` · keyMap helpers)

### Out of scope
- Port algorithm · packaging dep (SBPORT-03) · invent env names.

### Проверка
Config Present + no inject → live port; inject still wins for tests.
