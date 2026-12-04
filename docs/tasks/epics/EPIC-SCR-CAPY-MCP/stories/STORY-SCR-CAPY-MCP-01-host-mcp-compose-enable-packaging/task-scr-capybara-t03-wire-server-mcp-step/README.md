## Task workspace — `task-scr-capybara-t03-wire-server-mcp-step`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t03-wire-server-mcp-step`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — Wire server.js MCP step

### Цель
Insert MCP step in `server.js` Promise chain **before** `handleHostRequest` (~L98–102), only when enable gate Present.

### Code Facts
- Chain: auth → invite → connector → optional sign → capability → health · **no MCP**

### AC/DoD
- [ ] With enable, MCP served in-process on same host
- [ ] Soft≠Live · ≠ invent Live Pass · no Express money CRUD

### Где менять
- `capybara/host/server.js`

### Out of scope
- Express invent · tool catalog (MCP-02+)

### Проверка
MCP in-process when enabled · Soft≠Live
