## Task workspace — `task-scr-capybara-t01-import-script-scaffold`

- Story: [`../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:01:45Z
**Wave:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-03 · `task-scr-capybara-t01-import-script-scaffold`
**Scaffolded:** 2026-11-28T09:57:11Z
---

## Task: implement — Import script scaffold

### Цель
Create `scripts/import-journals.js` surface (U3). Name ≠ create until implement — APPLY scaffolds task only; P3 creates script.

### Code Facts
- `capybara/scripts/import-journals.js` = **Present ** (`--dry-run` / `--apply`) Soft≠Live
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] script surface Present
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `capybara/scripts/import-journals.js`

### Out of scope
- MCP bulk import
- volume
- invent Live Pass

### Проверка
script Present Soft≠Live · jcut03 t01 · npm 660
