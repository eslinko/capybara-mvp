## Task workspace — `task-scr-capybara-t05-soft-units-phase-ab-readonly`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:24:33Z
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t05-soft-units-phase-ab-readonly`
**Scaffolded:** 2026-11-28T10:19:33Z
---

## Task: implement — Soft units: Phase A/B + read-only Soft≠Live (AC-H01…H03)

### Цель
Soft units: Phase A/B + read-only Soft≠Live (AC-H01…H03)

### Code Facts
- harness MHARD-01 Absent until P3
- MCP-05 confirmTokenStore Present Soft≠Live (unchanged)

### AC/DoD
- [x] Soft unit green Soft≠Live (AC-H01…H03)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `capybara/tests/unit/`

### Out of scope
- invent REQ-15 Done alone · Live → MHARD-04

### Проверка
`cd capybara && npm test` green Soft≠Live
