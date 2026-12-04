## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t01, t02, t03, t04, t05, t06

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t07  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Story acceptance verification

### Цель
Close the story gate only after the four AC are true. No new product behavior.

### Code Facts
- Gate file: `story-acceptance-gate-STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`.
- Epic goals stay unchecked in this story.

### AC/DoD
- [x] Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation
- [x] Mock vs prod paths isolated (prep AC-18)
- [x] Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23)
- [x] Payment journal files unchanged by Debt writer
- [x] `cd capybara && npm test` (новые unit для projection)

### Где менять
- This story's acceptance gate only

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
`cd capybara && npm test`
