## Task workspace — `task-scr-capybara-t02-preview-token-execute-wire`

- Story: [`../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`](../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Wave:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MCP-05 · `task-scr-capybara-t02-preview-token-execute-wire`
**Scaffolded:** 2026-11-27T22:12:40Z
---

## Task: implement — Preview→token→execute wire

### Цель
Wire into MCP-03 `actionInvoker` `confirmFn`: Phase A preview mint token → Phase B validate + affirmative confirm · no bare single-shot `confirm: true` as sole policy.

### Code Facts
- `actionInvoker` Present · injectable `confirmFn`/`isTty` Present · two-phase wire **Absent**

### AC/DoD
- [x] phase A/B contract Present
- [x] Soft≠Live · ≠ invent Phase 4 Done

### Где менять
- `capybara/host/mcp/actionInvoker.js` (+ mcpHttp as needed) · name≠create until P3

### Out of scope
- Single-shot confirm sole policy · invent durable store

### Проверка
preview + execute · Soft≠Live
