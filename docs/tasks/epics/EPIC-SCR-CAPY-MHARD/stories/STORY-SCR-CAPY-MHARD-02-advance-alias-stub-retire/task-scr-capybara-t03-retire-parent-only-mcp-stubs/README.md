## Task workspace — `task-scr-capybara-t03-retire-parent-only-mcp-stubs`

- Story: [`../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`](../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:35:38Z
**Wave:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-02 · `task-scr-capybara-t03-retire-parent-only-mcp-stubs`
**Scaffolded:** 2026-11-28T10:30:48Z
---

## Task: implement — Retire `PARENT_ONLY_MCP_TOOLS` from callable Soft≠Live (Q5 · AC-H05)

### Цель
Retire `PARENT_ONLY_MCP_TOOLS` from callable MCP list Soft≠Live (Q5 · AC-H05)

### Code Facts
- `PARENT_ONLY_MCP_TOOLS` empty freeze Present (`mcpToolRegistry.js`) Soft≠Live
- `mcpHttp` stub loop no-op Soft≠Live · family tools SSOT

### AC/DoD
- [x] stubs Absent from callable (AC-H05)
- [x] Soft≠Live · ≠ invent child MCP

### Где менять
- `host/mcp/mcpHttp.js` · `host/mcp/mcpToolRegistry.js`

### Out of scope
- invent child MCP · money EMCP · invent Live Pass

### Проверка
stubs Absent Soft≠Live · npm 678
