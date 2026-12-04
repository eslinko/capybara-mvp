## Task workspace — `task-scr-capybara-t01-tool-registry-0-4`

- Story: [`../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T22:00:13Z  
**Wave:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-03 · `task-scr-capybara-t01-tool-registry-0-4`  
**Scaffolded:** 2026-11-27T21:56:23Z  
---

## Task: implement — toolRegistry 0–4

### Цель
`host/mcp/toolRegistry.js` — register only REQ tool_ids (`family.check`…`activity.validate_payout`); **exclude** 51/52 / browser mint (AC-M04).

### Code Facts
- `toolRegistry.js` **Absent** · MCP-02 `mcpToolRegistry.js` Soft gate stubs Present (distinct)
- Arch: `02-tools-router-wrap-and-confirm.md`

### AC/DoD
- [x] Soft registry 0–4 Present · 51/52 absent
- [x] Soft≠Live · ≠ invent Phase 4 Done

### Где менять
- `capybara/host/mcp/toolRegistry.js` (name≠create until P3)

### Out of scope
- Debt/advance MCP-04 · child tools · invent Live Pass

### Проверка
Soft registry · AC-M04 · Soft≠Live
