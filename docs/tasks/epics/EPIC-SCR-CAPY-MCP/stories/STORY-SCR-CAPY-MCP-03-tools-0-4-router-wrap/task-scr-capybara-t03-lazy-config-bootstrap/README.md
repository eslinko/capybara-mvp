## Task workspace — `task-scr-capybara-t03-lazy-config-bootstrap`

- Story: [`../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T22:00:13Z  
**Wave:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-03 · `task-scr-capybara-t03-lazy-config-bootstrap`  
**Scaffolded:** 2026-11-27T21:56:23Z  
---

## Task: implement — Lazy config bootstrap

### Цель
`CAPYBARA_LAZY_CONFIG=1` + `loadAndValidateConfig(env, { exitOnError: false })`; shared `CapybaraRouter` after `initialize()` for host MCP Soft.

### Code Facts
- CLI env-driven Present · host MCP Router bootstrap **Absent**

### AC/DoD
- [x] Soft lazy bootstrap Present
- [x] Soft≠Live · ≠ invent Live Pass

### Где менять
- `actionInvoker` / host MCP Soft (name≠create until P3)

### Out of scope
- invent Live Pass · invent Phase 4 Done

### Проверка
Soft bootstrap · Soft≠Live
