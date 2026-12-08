## Task workspace — `task-scr-capybara-t02-narrow-is-advance-unmapped`

- Story: [`../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`](../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:35:38Z
**Wave:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-02 · `task-scr-capybara-t02-narrow-is-advance-unmapped`
**Scaffolded:** 2026-11-28T10:30:48Z
---

## Task: implement — Narrow `isAdvanceUnmapped` Soft≠Live (Q4 · AC-H04)

### Цель
Narrow `isAdvanceUnmapped` — mapped ids not solely `unmapped_capability` Soft≠Live (Q4 · AC-H04)

### Code Facts
- `isAdvanceUnmapped` excludes seeded ids Soft≠Live
- `resolveCatalogAlias` checks seed before advance unmapped Soft≠Live
- leftovers (`advance` / `advance.issue`) still unmapped Soft≠Live

### AC/DoD
- [x] mapped advance not solely `unmapped_capability` (AC-H04)
- [x] Soft≠Live · ≠ invent Live Pass

### Где менять
- `packages/core/src/roleGate/catalogAlias.js` · `catalogAliasSeed.js`

### Out of scope
- invent Live Pass · invent `CAPABILITIES.ADVANCE` · stub retire (t03)

### Проверка
mapped not unmapped Soft≠Live · npm 678
