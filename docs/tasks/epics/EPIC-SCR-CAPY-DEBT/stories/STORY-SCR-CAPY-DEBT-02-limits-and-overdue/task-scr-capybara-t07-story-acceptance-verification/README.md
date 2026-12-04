## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: t01, t02, t03, t04, t05, t06

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t07  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Story acceptance verification

### Цель
Close the story gate only after the three AC are true. No new product behavior.

### Code Facts
- Gate file: `story-acceptance-gate-STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`.
- Epic goals stay unchecked in this story.

### AC/DoD
- [x] AC-08, AC-09 (пересчёт due API), AC-10…14 (unit + fixture journal)
- [x] AC-19: invalid limit config → clear error
- [x] Example template committed; no family secrets
- [x] Unit tests for limits + overdue matrix

### Где менять
- This story's acceptance gate only

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
`cd capybara && npm test`
