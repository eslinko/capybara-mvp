## Task workspace — `task-scr-capybara-t06-unit-enable-on-off-health`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t06-unit-enable-on-off-health`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — Unit enable on/off + health

### Цель
Soft harness: enable on → MCP surface; enable off/absent → fail-closed; `GET /health` still 200 open without DualAuth. No parallel money HTTP CRUD invent.

### Code Facts
- Soft harness Absent for MCP · health Present open

### AC/DoD
- [ ] Soft unit enable on/off + health coexistence
- [ ] Soft≠Live · ≠ invent Live Pass / Live Deploy Done

### Где менять
- `capybara/tests/unit/` Soft≠Live

### Out of scope
- Invent Live Pass · MCP-07 Live Deploy Done

### Проверка
Soft PASS · Soft≠Live · `npm test` green Soft
