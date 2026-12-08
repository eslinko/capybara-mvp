## Task workspace — `task-scr-capybara-t01-dual-read-prefer-columns` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🔵 Todo Soft Soft≠Live Soft  
**Wave Soft:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` Soft  
**Skill declared:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-04 Soft · `task-scr-capybara-t01-dual-read-prefer-columns` Soft  
**Scaffolded Soft:** `2026-12-05T09:39:06Z` Soft  
---

## Task Soft: dual-read-prefer-columns Soft Soft≠Live Soft

### Purpose Soft
Readers Soft prefer Soft columns Soft; Soft Soft payload Soft Soft fallback Soft Soft during Soft Soft transition Soft Soft Soft≠Live Soft Soft. Soft Soft **Arch Soft Soft:** Soft Soft [`02-schema-alter-and-column-contracts.md`](../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) Soft Soft · Soft Soft AC-N08 Soft Soft

### Code Facts Soft
- Soft Soft Store Soft Soft still Soft Soft payload-centric Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft `_append` Soft Soft L150–154 Soft Soft Soft≠Live Soft Soft
- Soft Soft List Soft Soft filter Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/journalListFilter.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft Arch Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md` Soft Soft · Soft Soft FR-N06 Soft Soft

### AC/DoD Soft
- [ ] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft Readers Soft Soft prefer Soft Soft normalized Soft Soft columns Soft Soft when Soft Soft Present Soft Soft; Soft Soft payload Soft Soft fallback Soft Soft during Soft Soft transition Soft Soft Soft≠Live Soft Soft
- [ ] Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft Soft

### Where to change Soft
- Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft `packages/core/src/journals/journalListFilter.js` Soft Soft Soft≠Live Soft Soft

### Verification Soft
Soft Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft Pass Soft Soft Soft≠Live Soft Soft
