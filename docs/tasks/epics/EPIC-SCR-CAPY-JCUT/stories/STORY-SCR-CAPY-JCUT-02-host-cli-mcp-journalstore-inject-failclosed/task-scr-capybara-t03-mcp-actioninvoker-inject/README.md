## Task workspace — `task-scr-capybara-t03-mcp-actioninvoker-inject`

- Story: [`../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`](../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:52:46Z  
**Wave:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-02 · `task-scr-capybara-t03-mcp-actioninvoker-inject`  
**Scaffolded:** 2026-11-28T09:46:38Z  
---

## Task: implement — MCP actionInvoker journalStore inject Soft

### Цель
`actionInvoker` Debt/Daily/Advance Action ctors pass store when Present Soft (Q4).

### Code Facts
- `host/mcp/actionInvoker.js` constructs Daily/Debt/Advance **without** `journalStore` Soft (~187–250)
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] AC-J02 MCP inject Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `host/mcp/actionInvoker.js`

### Out of scope
- invent Bearer durable
- REQ-15 confirm

### Проверка
Soft MCP inject Soft≠Live
