## Task workspace — `task-scr-capybara-t04-debt-writer-column-bind`

- Story: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-03 · `task-scr-capybara-t04-debt-writer-column-bind`
**Scaffolded:** `2026-12-05T09:24:14Z`
---

## Task: debt-writer-column-bind Soft≠Live

### Purpose
`debtWriter` / DebtLedgerAction bind on append Soft≠Live · arch 01.

### Code Facts
- Debt Soft≠Live: `packages/core/src/debt/debtWriter.js` Soft≠Live
- Debt name-only Soft≠Live: `packages/core/src/actions/DebtLedgerAction.js` (`childName` L143–146) Soft≠Live
- MCP Soft≠Live: `host/mcp/actionInvoker.js` Soft≠Live

### AC/DoD
- [x] DoD Soft≠Live · debt writer passes bind into store Soft≠Live
- [x] Soft≠Live · ≠ invent Live MCP Pass / REQ-16 Done

### Where to change
- `packages/core/src/debt/debtWriter.js` Soft≠Live
- `packages/core/src/actions/DebtLedgerAction.js` Soft≠Live

### Verification
debt Soft≠Live · bind Soft≠Live · ≠ invent Live MCP Pass Soft≠Live
