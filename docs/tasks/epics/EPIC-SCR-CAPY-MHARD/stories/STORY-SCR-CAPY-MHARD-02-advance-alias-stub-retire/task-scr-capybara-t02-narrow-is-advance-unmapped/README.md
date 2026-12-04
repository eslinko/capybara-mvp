## Task workspace — `task-scr-capybara-t02-narrow-is-advance-unmapped`

- Story: [`../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`](../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:35:38Z  
**Wave:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MHARD-02 · `task-scr-capybara-t02-narrow-is-advance-unmapped`  
**Scaffolded:** 2026-11-28T10:30:48Z  
---

## Task: implement — Narrow Soft `isAdvanceUnmapped` Soft Soft≠Live Soft (Q4 · AC-H04)

### Цель
Narrow Soft `isAdvanceUnmapped` Soft — mapped ids not solely `unmapped_capability` Soft Soft≠Live Soft (Q4 · AC-H04)

### Code Facts
- Soft `isAdvanceUnmapped` Soft excludes Soft seeded Soft ids Soft Soft≠Live
- Soft `resolveCatalogAlias` Soft checks Soft seed Soft before Soft advance Soft unmapped Soft Soft≠Live
- Soft leftovers Soft (`advance` Soft / Soft `advance.issue`) Soft still Soft unmapped Soft Soft≠Live

### AC/DoD
- [x] Soft mapped Soft advance Soft not Soft solely Soft `unmapped_capability` Soft (AC-H04 Soft)
- [x] Soft≠Live · ≠ invent Live Pass Soft

### Где менять
- `packages/core/src/roleGate/catalogAlias.js` Soft · Soft `catalogAliasSeed.js` Soft

### Out of scope
- invent Live Pass Soft · invent `CAPABILITIES.ADVANCE` Soft · stub retire Soft (t03) Soft

### Проверка
Soft mapped Soft not Soft unmapped Soft Soft≠Live Soft · npm Soft 678 Soft
