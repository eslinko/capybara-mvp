## Task workspace — `task-scr-capybara-t04-epic-goal-closeout`

- Story: [`../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`](../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md)
- Prerequisite: t01 green and t03 signed

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-06 · t04  
**Scaffolded:** 2026-10-14T14:38:12Z  
**Closed:** 2026-10-14T14:47:37Z  
---

## Task: Epic goal closeout

### Цель
Чекбоксы EPIC после tests+smoke.

### Interview lock
Check only the smoke goal. Do not reopen goals 1–5.

### Code Facts
- Pipeline `EPIC-SCR-CAPY-EVM.md` L47 is `[ ]` `Unit + DogeOS smoke action 2 (blockscan OK без API key)`.
- Backlog copy L45 is the same open line.
- Pipeline L42–L46 and backlog L40–L44 are already `[x]`.
- Check both L47 and L45 only after t01 is green and t03 is signed. This scaffold leaves them open.

### AC/DoD
- [x] Epic Goal checkboxes в EPIC можно закрыть
- [x] Goal 6 becomes `[x]` in the pipeline epic and the backlog epic
- [x] Goals 1–5 stay `[x]`

### Где менять
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-EVM/EPIC-SCR-CAPY-EVM.md` (goal 6 only)
- `capybara/docs/tasks/backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md` (the matching smoke line only)

### Out of scope
- Checking the box in P1
- Product source

### Проверка
Read both smoke lines after the checkbox edit.
