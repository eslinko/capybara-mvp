## Task workspace — `task-scr-capybara-t02-env-pool-parent-defaults`

- Story: [`../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`](../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md)
- Prerequisite: t01 handler surface

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-02 · `task-scr-capybara-t02-env-pool-parent-defaults`  
**Scaffolded:** 2026-11-22T11:30:22Z  
---

## Task: implement — Env defaults CAPY_POOL_ADDRESS / PARENT_ADDRESS

### Цель
Defaults from `CAPY_POOL_ADDRESS` and `PARENT_ADDRESS` as **distinct** settings; equal hex allowed without merging fields.

### Code Facts
- `.env.example` documents `CAPY_POOL_ADDRESS` distinct from `PARENT_ADDRESS` (Present).
- Host must not merge into one settings field (arch + story).

### AC/DoD
- [ ] Pool address setting = `CAPY_POOL_ADDRESS` distinct from `PARENT_ADDRESS`
- [ ] Equal hex values allowed without merging fields

### Где менять
- `capybara/host/authHttp.js` (or bootstrap env helper)
- `.env.example` only if gap vs story (no invent secrets)

### Out of scope
- Merging pool/parent into one env field · REQ-10 POC.

### Проверка
`cd capybara && npm test`
