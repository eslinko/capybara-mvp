## Task workspace — `task-scr-capybara-t05-packaging-image-deps`

- Story: [`../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](../STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:45:34Z  
**Wave:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-01 · `task-scr-capybara-t05-packaging-image-deps`  
**Scaffolded:** 2026-11-27T21:42:05Z  
---

## Task: implement — Packaging image deps

### Цель
Ensure Dockerfile / `npm install --omit=dev` pulls MCP SDK into the **same** Railway host image. CMD stays `npm start` (HOST-02 class). Git ownership ≠ image packaging honesty.

### Code Facts
- Dockerfile Present · COPY host + core · no MCP SDK today
- Arch: `03-skill-bearer-packaging-verify-residual.md`

### AC/DoD
- [ ] Soft packaging: MCP runtime deps included for production `npm start` image path
- [ ] Soft≠Live · ≠ invent Live Deploy Done (MCP-07)

### Где менять
- `capybara/Dockerfile` · workspace package.json Soft

### Out of scope
- Invent Live Deploy Done · pin alone as Done without image path

### Проверка
Soft packaging Present · Soft≠Live · Git≠image honesty
