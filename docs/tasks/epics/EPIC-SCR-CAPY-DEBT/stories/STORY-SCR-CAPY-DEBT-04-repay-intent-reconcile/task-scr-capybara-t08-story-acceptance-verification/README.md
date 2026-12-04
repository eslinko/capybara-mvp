## Task workspace — `task-scr-capybara-t08-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t01–t07

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t08  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: Story acceptance verification

### Цель
Story gate. AC verbatim. No new product behavior.

### Code Facts
- Gate file is the story-root `story-acceptance-gate-STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`. Do not add another gate inside a task folder.
- Epic goals stay `[ ]`.

### AC/DoD
- [x] AC-02, AC-03, AC-04, AC-20, AC-21, AC-22 (lock/unit где feasible)
- [x] AC-24: action 3 unchanged; charge alone does not settle debt

### Где менять
- Story gate and this story's status only

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3; product code

### Проверка
`--verify --check-dates` before the story is marked Done.
