## Task workspace — `task-scr-capybara-t02-assert-no-dual-write-forever` Soft

- Story Soft: [`../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](../STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) Soft

---
**Приоритет Soft:** P0 Soft  
**Сложность Soft:** M Soft  
**Статус Soft:** 🔵 Todo Soft Soft≠Live Soft  
**Wave Soft:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` Soft  
**Skill declared:** javascript-pro Soft  
**Decision Ref Soft:** backlog Soft JNORM-04 Soft · `task-scr-capybara-t02-assert-no-dual-write-forever` Soft  
**Scaffolded Soft:** `2026-12-05T09:39:06Z` Soft  
---

## Task Soft: assert-no-dual-write-forever Soft Soft≠Live Soft

### Purpose Soft
Writers Soft: Soft Soft no Soft Soft forever Soft Soft blob+columns Soft Soft dual-write Soft Soft Soft≠Live Soft Soft. Soft Soft **Arch Soft Soft:** Soft Soft 02 Soft Soft · Soft Soft FR-N06 Soft Soft · Soft Soft AC-N08 Soft Soft

### Code Facts Soft
- Soft Soft Store Soft Soft append Soft Soft Soft≠Live Soft Soft: Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft Forbid Soft Soft dual-write Soft Soft blob+columns Soft Soft forever Soft Soft Soft≠Live Soft Soft (AC-N08 Soft Soft · Soft Soft overview Soft Soft lock Soft Soft)
- Soft Soft Arch Soft Soft Soft≠Live Soft Soft: Soft Soft `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md` Soft Soft

### AC/DoD Soft
- [ ] Soft Soft DoD Soft Soft Soft≠Live Soft Soft · Soft Soft Writers Soft Soft must Soft Soft not Soft Soft forever Soft Soft write Soft Soft blob+columns Soft Soft in Soft Soft parallel Soft Soft Soft≠Live Soft Soft
- [ ] Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft Soft

### Where to change Soft
- Soft Soft `packages/core/src/journals/PostgresJournalStore.js` Soft Soft Soft≠Live Soft Soft
- Soft Soft write Soft Soft path Soft Soft design Soft Soft Soft≠Live Soft Soft (dual-write Soft Soft forever Soft Soft Absent Soft Soft)

### Verification Soft
Soft Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft Pass Soft Soft Soft≠Live Soft Soft
