## Task workspace — `task-scr-capybara-t08-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t01–t07

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t08  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: Story acceptance verification

### Цель
Story gate. AC verbatim. No new product behavior.

### Code Facts
- Gate file is the story-root `story-acceptance-gate-STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`. Do not add another gate inside a task folder.
- Epic goals stay `[ ]`.

### AC/DoD
- [x] Action **6** routes to Debt handler; unknown/invalid sub-op → clear error
- [x] AC-01, AC-05–07, AC-09, AC-19, AC-25, AC-26 (offline/mock where possible)
- [x] Exit codes: validation vs cancel vs success (prep REQ §10.11)

### Где менять
- Story gate and this story's status only

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05); product code

### Проверка
`--verify --check-dates` before the story is marked Done.
