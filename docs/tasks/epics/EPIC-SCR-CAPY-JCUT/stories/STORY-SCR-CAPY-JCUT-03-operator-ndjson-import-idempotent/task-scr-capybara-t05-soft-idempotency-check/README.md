## Task workspace — `task-scr-capybara-t05-soft-idempotency-check`

- Story: [`../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:01:45Z
**Wave:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-03 · `task-scr-capybara-t05-soft-idempotency-check`
**Scaffolded:** 2026-11-28T09:57:11Z
---

## Task: implement — idempotency check Soft≠Live

### Цель
harness and/or documented dry-run Soft≠Live ≠ invent Live Pass alone.

### Code Facts
- Present `tests/unit/jcut03-operator-ndjson-import-idempotent.test.js` Soft≠Live
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] harness and/or documented dry-run
- [x] Soft≠Live ≠ invent Live Pass alone

### Где менять
- `capybara/tests/unit/jcut03-operator-ndjson-import-idempotent.test.js`

### Out of scope
- Live apply evidence → JCUT-05

### Проверка
re-apply check Soft≠Live · jcut03 t05 · npm 660
