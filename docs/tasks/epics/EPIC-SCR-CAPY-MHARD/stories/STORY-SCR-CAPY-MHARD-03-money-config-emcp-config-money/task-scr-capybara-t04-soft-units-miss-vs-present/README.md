## Task workspace — `task-scr-capybara-t04-soft-units-miss-vs-present`

- Story: [`../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`](../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-29T10:22:38Z
**Wave:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-03 · `task-scr-capybara-t04-soft-units-miss-vs-present`
**Scaffolded:** 2026-11-28T10:40:29Z
---

## Task: implement — Soft units miss vs Present Soft≠Live (AC-H06)

### Цель
miss → `EMCP_CONFIG_MONEY` · keys Present → check Pass Soft≠Live (AC-H06)

### Code Facts
- harness Present: `tests/unit/mhard03-money-config-emcp-config-money.test.js` Soft≠Live
- npm **683** Soft≠Live

### AC/DoD
- [x] Soft unit money miss → `EMCP_CONFIG_MONEY` (AC-H06)
- [x] keys Present → check Pass
- [x] Soft≠Live · ≠ invent REQ-15 Done

### Где менять
- `capybara/tests/unit/` Soft≠Live

### Out of scope
- invent REQ-15 Done · invent Live Pass

### Проверка
`cd capybara && npm test` **683** Soft≠Live
