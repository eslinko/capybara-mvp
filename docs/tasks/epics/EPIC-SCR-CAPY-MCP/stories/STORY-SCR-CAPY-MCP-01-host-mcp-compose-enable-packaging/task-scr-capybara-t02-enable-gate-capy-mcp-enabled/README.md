## Task workspace — `task-scr-capybara-t02-enable-gate-capy-mcp-enabled`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t02-enable-gate-capy-mcp-enabled`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — Enable gate CAPY_MCP_ENABLED

### Цель
Mount MCP only when `CAPY_MCP_ENABLED=1` inside `createHostServer`; otherwise fail-closed (not mounted).

### Code Facts
- env gate **Absent** · compose no MCP step

### AC/DoD
- [ ] Without enable (absent/false): MCP surface fail-closed (not mounted)
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/server.js` (+ opts/env)

### Out of scope
- Invent Live Pass · second microservice

### Проверка
Enable absent → not mounted · Soft≠Live
