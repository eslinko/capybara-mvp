## Task workspace — `task-scr-capybara-t04-mcp-sdk-streamable-adapter`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t04-mcp-sdk-streamable-adapter`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — MCP SDK + Streamable adapter

### Цель
MCP Streamable HTTP/SSE via `@modelcontextprotocol/sdk` + thin Node `IncomingMessage`/`ServerResponse` adapter Soft; **no Express**. Pin semver at implement (must land in image).

### Code Facts
- SDK **Absent** in tree · raw `http` host (no Express)

### AC/DoD
- [ ] With enable, host serves MCP at `/mcp` (HTTP/SSE class) in-process
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/mcp/` · package.json / workspace deps Soft

### Out of scope
- Express · money CRUD API · Exact pin as Done-only contract without image

### Проверка
Soft serve `/mcp` when enabled · Soft≠Live
