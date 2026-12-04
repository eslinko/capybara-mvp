## Task workspace — `task-scr-capybara-t01-mcp-http-surface`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t01-mcp-http-surface`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — host/mcp/mcpHttp.js surface

### Цель
`tryHandleMcpRequest`: path match `/mcp` (+ trailing slash); foreign paths return `false` without writing `res`.

### Code Facts
- `host/mcp/` **Absent** · etalon `capabilityProbe.js` `tryHandle*` boolean
- Arch: `01-components-mcp-transport-and-trust.md`

### AC/DoD
- [ ] Path `/mcp` surface contract Soft
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/mcp/mcpHttp.js` (name≠create until P3)

### Out of scope
- Tools DualAuth · Skill · Live Pass

### Проверка
Path match Soft · Soft≠Live
