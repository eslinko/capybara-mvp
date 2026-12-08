## Task workspace — `task-scr-capybara-t02-mcphttp-phase-a-toplevel-fields`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:24:33Z
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t02-mcphttp-phase-a-toplevel-fields`
**Scaffolded:** 2026-11-28T10:19:33Z
---

## Task: implement — mcpHttp Phase A top-level: expose `needs_confirm` / `confirm_token` / `preview` (fix drop) (Q2 · AC-H01)

### Цель
mcpHttp Phase A top-level: expose `needs_confirm` / `confirm_token` / `preview` (fix drop) (Q2 · AC-H01)

### Code Facts
- Phase A return has fields (`actionInvoker.js`)
- mcpHttp drops (`mcpHttp.js` serialize invoke.result only) Soft≠Live

### AC/DoD
- [x] Phase A JSON exposes fields (AC-H01)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `host/mcp/mcpHttp.js`

### Out of scope
- invent Live Pass · durable store invent

### Проверка
Phase A JSON Soft≠Live
