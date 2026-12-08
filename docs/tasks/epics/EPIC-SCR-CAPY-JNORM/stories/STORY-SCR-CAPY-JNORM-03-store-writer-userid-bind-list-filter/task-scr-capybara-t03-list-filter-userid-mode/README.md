## Task workspace — `task-scr-capybara-t03-list-filter-userid-mode` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🟢 Done Soft Soft≠Live Soft  
**Wave Soft:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` Soft  
**Skill declared:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-03 Soft · `task-scr-capybara-t03-list-filter-userid-mode` Soft  
**Scaffolded Soft:** `2026-12-05T09:24:14Z` Soft  
---

## Task Soft: list-filter-userid-mode Soft Soft≠Live Soft

### Purpose Soft
List Soft Soft / Soft Soft filter Soft Soft by Soft Soft `user_id` Soft Soft + Soft Soft `mode` Soft Soft Soft≠Live Soft Soft (not Soft Soft solely Soft Soft payload Soft Soft child Soft Soft) Soft Soft Soft≠Live Soft Soft · Soft Soft arch Soft Soft 01 Soft Soft read Soft Soft path Soft Soft · Soft Soft AC-N07 Soft Soft.

### Code Facts Soft
- Soft Soft Filter Soft Soft JS Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/journalListFilter.js` Soft Soft L19–28 Soft Soft (`payload.child` Soft Soft ?? Soft Soft `payload.wallet` Soft Soft) Soft Soft Soft≠Live Soft Soft
- Soft Soft Store Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft Arch Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md` Soft Soft Soft≠Live Soft Soft

### AC/DoD Soft
- [x] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft list Soft Soft / Soft Soft filter Soft Soft by Soft Soft `user_id` Soft Soft + Soft Soft `mode` Soft Soft Soft≠Live Soft Soft
- [x] Soft≠Live Soft · ≠ invent Live MCP Pass / REQ-16 Done Soft Soft

### Where to change Soft
- Soft Soft `packages/core/src/journals/journalListFilter.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft

### Verification Soft
Soft Soft Soft Soft Soft Soft list Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft Soft filter Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Soft≠Live Soft Soft
