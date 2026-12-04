## Task workspace — `task-scr-capybara-t05-soft-units-0-4-exclude-51-52`

- Story: [`../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T22:00:13Z  
**Wave:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-03 · `task-scr-capybara-t05-soft-units-0-4-exclude-51-52`  
**Scaffolded:** 2026-11-27T21:56:23Z  
---

## Task: implement — Soft units 0–4 + exclude 51/52

### Цель
Soft unit per tool_id 0–4 class + assert 51/52 absent from registry; parallel Soft harness: two calls distinct env without cross-talk.

### Code Facts
- Soft harness Absent for invoker · MCP-02 Soft auth Present

### AC/DoD
- [x] Soft PASS per 0–4 · 51/52 absent · parallel env Soft
- [x] Soft≠Live · ≠ invent Phase 4 Done / Live Pass

### Где менять
- `capybara/tests/unit/` Soft≠Live

### Out of scope
- invent Phase 4 Done · invent Live Pass

### Проверка
Soft PASS · Soft≠Live · `npm test` green Soft
