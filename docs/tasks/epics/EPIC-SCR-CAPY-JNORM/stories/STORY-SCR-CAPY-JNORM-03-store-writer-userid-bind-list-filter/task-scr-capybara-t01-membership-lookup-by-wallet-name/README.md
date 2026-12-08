## Task workspace — `task-scr-capybara-t01-membership-lookup-by-wallet-name` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🟢 Done Soft Soft≠Live Soft  
**Wave Soft:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` Soft  
**Skill declared:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-03 Soft · `task-scr-capybara-t01-membership-lookup-by-wallet-name` Soft  
**Scaffolded Soft:** `2026-12-05T09:24:14Z` Soft  
---

## Task Soft: membership-lookup-by-wallet-name Soft Soft≠Live Soft

### Purpose Soft
Helper Soft: Soft Soft name Soft Soft → Soft Soft address Soft Soft → Soft Soft membership Soft Soft → Soft Soft `user_id` Soft Soft + Soft Soft `family_id` Soft Soft Soft≠Live Soft Soft (arch Soft Q6 Soft · Soft Soft external Soft Soft name Soft Soft unchanged Soft Soft).

### Code Facts Soft
- Soft Soft MCP Soft Soft wallet Soft Soft → Soft Soft env Soft Soft Soft≠Live Soft Soft: Soft Soft `host/mcp/toolRegistry.js` Soft Soft `mapArgsToCapybaraEnv` Soft Soft / Soft Soft `CAPYBARA_WALLET` Soft Soft Soft≠Live Soft Soft
- Soft Soft Debt Soft Soft name-only Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/actions/DebtLedgerAction.js` Soft Soft L143–146 Soft Soft Soft≠Live Soft Soft
- Soft Soft Arch Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md` Soft Soft Q6 Soft Soft

### AC/DoD Soft
- [x] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft name Soft Soft → Soft Soft address Soft Soft → Soft Soft membership Soft Soft → Soft Soft `user_id` Soft Soft + Soft Soft `family_id` Soft Soft Soft≠Live Soft Soft
- [x] Soft≠Live Soft · ≠ invent Live MCP Pass / REQ-16 Done Soft Soft

### Where to change Soft
- Soft Soft membership Soft Soft lookup Soft Soft helper Soft Soft Soft≠Live Soft Soft (new Soft Soft / Soft Soft extend Soft Soft Present Soft Soft path Soft Soft)
- Soft Soft `host/mcp/toolRegistry.js` Soft Soft Soft≠Live Soft Soft · Soft Soft `packages/core/src/actions/DebtLedgerAction.js` Soft Soft Soft≠Live Soft Soft

### Verification Soft
Soft Soft unit Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Soft≠Live Soft Soft
