## Task workspace — `task-scr-capybara-t07-soft-unit-missing-bind-failclosed` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🟢 Done Soft Soft≠Live Soft  
**Wave Soft:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` Soft  
**Skill declared:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-03 Soft · `task-scr-capybara-t07-soft-unit-missing-bind-failclosed` Soft  
**Scaffolded Soft:** `2026-12-05T09:24:14Z` Soft  
---

## Task Soft: soft-unit-missing-bind-failclosed Soft Soft≠Live Soft

### Purpose Soft
Soft Soft unit Soft Soft missing Soft Soft bind Soft Soft FailClosed Soft Soft Soft≠Live Soft Soft (AC-N07 Soft Soft · Soft Soft Soft≠Live Soft Soft Soft Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Soft≠Live Soft Soft).

### Code Facts Soft
- Soft Soft Append Soft Soft blob Soft Soft only Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft L150–154 Soft Soft (`id` Soft Soft / Soft Soft `mode` Soft Soft / Soft Soft `payload` Soft Soft) Soft Soft Soft≠Live Soft Soft
- Soft Soft Bind Soft Soft helper Soft Soft Soft≠Live Soft Soft: Soft Soft membership Soft Soft lookup Soft Soft Soft Soft Soft≠Live Soft Soft (t01 Soft Soft Soft≠Live Soft Soft) Soft Soft Soft≠Live Soft Soft
- Soft Soft Compose Soft Soft FailClosed Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/composeJournalStore.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft Arch Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md` Soft Soft Soft≠Live Soft Soft · Soft Soft AC-N07 Soft Soft Soft≠Live Soft Soft

### AC/DoD Soft
- [x] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft unit Soft Soft FailClosed Soft Soft without Soft Soft bind Soft Soft Soft≠Live Soft Soft
- [x] Soft≠Live Soft · ≠ invent Live MCP Pass / REQ-16 Done Soft Soft

### Where to change Soft
- Soft Soft Soft Soft unit Soft Soft Soft Soft Soft≠Live Soft Soft (`capybara/tests/unit/` Soft Soft Soft≠Live Soft Soft)
- Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft · Soft Soft bind Soft Soft helper Soft Soft Soft≠Live Soft Soft

### Verification Soft
Soft Soft Soft Soft Soft Soft Soft Soft unit Soft Soft FailClosed Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Soft≠Live Soft Soft
