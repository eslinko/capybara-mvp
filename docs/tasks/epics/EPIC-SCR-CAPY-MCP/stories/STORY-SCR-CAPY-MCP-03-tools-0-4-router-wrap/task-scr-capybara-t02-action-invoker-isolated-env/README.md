## Task workspace — `task-scr-capybara-t02-action-invoker-isolated-env`

- Story: [`../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T22:00:13Z  
**Wave:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-03 · `task-scr-capybara-t02-action-invoker-isolated-env`  
**Scaffolded:** 2026-11-27T21:56:23Z  
---

## Task: implement — actionInvoker isolated env

### Цель
`host/mcp/actionInvoker.js`: Action ctor / `executeFamilyAction` with **isolated env**; **never** bare `router.route` on HTTP; **no** `process.env` mutate for args. Injectable `confirmFn`/`isTty` Soft for MCP-05.

### Code Facts
- Router `route(action)` number-only Present · Action ctors accept env/confirmFn/isTty Soft Present · host Router imports **Absent**

### AC/DoD
- [x] Soft isolated env invoker Present
- [x] Soft≠Live · ≠ invent Phase 4 Done · no Express money CRUD

### Где менять
- `capybara/host/mcp/actionInvoker.js` (name≠create until P3)

### Out of scope
- Confirm store MCP-05 · Express invent · invent Live Pass

### Проверка
Soft isolated env · Soft≠Live
