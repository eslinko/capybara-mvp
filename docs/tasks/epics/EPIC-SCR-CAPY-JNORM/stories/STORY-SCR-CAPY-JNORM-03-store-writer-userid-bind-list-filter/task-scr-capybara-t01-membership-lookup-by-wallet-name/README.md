## Task workspace — `task-scr-capybara-t01-membership-lookup-by-wallet-name`

- Story: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-03 · `task-scr-capybara-t01-membership-lookup-by-wallet-name`
**Scaffolded:** `2026-12-05T09:24:14Z`
---

## Task: membership-lookup-by-wallet-name Soft≠Live

### Purpose
Helper: name → address → membership → `user_id` + `family_id` Soft≠Live (arch Q6 · external name unchanged).

### Code Facts
- MCP wallet → env Soft≠Live: `host/mcp/toolRegistry.js` `mapArgsToCapybaraEnv` / `CAPYBARA_WALLET` Soft≠Live
- Debt name-only Soft≠Live: `packages/core/src/actions/DebtLedgerAction.js` L143–146 Soft≠Live
- Arch Soft≠Live: `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md` Q6

### AC/DoD
- [x] DoD Soft≠Live · name → address → membership → `user_id` + `family_id` Soft≠Live
- [x] Soft≠Live · ≠ invent Live MCP Pass / REQ-16 Done

### Where to change
- membership lookup helper Soft≠Live (new / extend Present path)
- `host/mcp/toolRegistry.js` Soft≠Live · `packages/core/src/actions/DebtLedgerAction.js` Soft≠Live

### Verification
Soft unit Soft≠Live · ≠ invent Live MCP Pass Soft≠Live
