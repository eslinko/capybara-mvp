## Task workspace — `task-scr-capybara-t03-unit-harvest-payload-shape`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)
- Depends: t01 · t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live  
**Wave:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:16:28Z`  
---

## Task: tests — unit fine payload + harvest contract

### Purpose
Backlog T t03 · unit `harvestFineId` on payload with `fineRes.fineId` · не ломать harvest runner when payload contains `fineId` · no dummy UUID · SQL harvest forbidden.

### Code Facts
- **Reference:** [`../../../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) L221–233 · L204–217
- **Invariant:** do not change runner if host payload already exposes `fineId` (story technical solution step 3)

### AC/DoD
- [x] Unit asserts nonempty `fineId` on fine host JSON after t01
- [x] Unit asserts show card contains matching `fineId` after t02
- [x] No dummy UUID in tests · no SQL harvest

### Where to change
- New or extend `tests/unit/` (e.g. `debt10-fine-event-id-soft.test.js`) — **no** runner change unless OP orders

### Verification
```bash
cd capybara && npm test -- --grep "DEBT-10"
```