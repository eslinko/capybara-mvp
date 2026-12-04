## Task workspace — `task-scr-capybara-t02-fail-closed-paths`

- Story: [`../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`](../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000080-20261124-capy-sbport-02-host-live-port-wiring`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-02 · `task-scr-capybara-t02-fail-closed-paths`  
**Scaffolded:** 2026-11-24T14:29:45Z  
---

## Task: implement — Fail-closed paths

### Цель
Missing/invalid env → fail-closed via `requireRuntimeConfig` / identity routes; no silent memory fallback (AC-S03). Do not invent AC.

### Code Facts
- Host already loads auth env with fail-closed patterns; silent memory when config Present is the gap.

### AC/DoD
- [x] Missing/invalid env fail-closed; no silent memory fallback (AC-S03)

### Где менять
- `capybara/host/authHttp.js`

### Out of scope
- Swap to memory on live Admin failure · invent env names.

### Проверка
Missing config → identity fail-closed; config Present never defaults memory without inject.
