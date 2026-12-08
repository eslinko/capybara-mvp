## Task workspace — `task-scr-capybara-t01-seed-advance-family-journal`

- Story: [`../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`](../STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:35:38Z
**Wave:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-02 · `task-scr-capybara-t01-seed-advance-family-journal`
**Scaffolded:** 2026-11-28T10:30:48Z
---

## Task: implement — Seed advance → `FAMILY_JOURNAL` Soft≠Live (Q4 · AC-H04)

### Цель
Seed in-scope `advance.*` capability ids → coarse `CAPABILITIES.FAMILY_JOURNAL` Soft≠Live (Q4 · AC-H04)

### Code Facts
- seed Present (`catalogAliasSeed.js`) — `advance.view|create|forgive|settle_ops` → `family.journal` Soft≠Live
- `CAPABILITIES.ADVANCE` **Absent ** Soft≠Live

### AC/DoD
- [x] seed advance → `family.journal` (AC-H04)
- [x] Soft≠Live · ≠ invent `CAPABILITIES.ADVANCE` · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `packages/core/src/roleGate/catalogAliasSeed.js`

### Out of scope
- invent `CAPABILITIES.ADVANCE` · money EMCP (MHARD-03) · invent Live Pass

### Проверка
seed Soft≠Live · npm 678
