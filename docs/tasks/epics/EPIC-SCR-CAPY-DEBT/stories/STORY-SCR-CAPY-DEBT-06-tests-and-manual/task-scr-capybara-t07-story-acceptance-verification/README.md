## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: t03, t04, t05, and t06

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog DEBT-06 · t07  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: Story acceptance gate

### Цель
Закрыть story gate дословными AC. Нового поведения продукта нет.

### Code Facts
- The story gate file is `story-acceptance-gate-STORY-SCR-CAPY-DEBT-06-tests-and-manual.md` in the story folder.
- Do not put a second gate file inside this task folder.
- Epic goals stay `[ ]` until a later close that the story itself allows.

### AC/DoD
- [ ] AC-18, AC-23, AC-24 documented + tested where possible
- [ ] Manual examples: partial repay/forgive, sanctions, reconcile, action 6
- [ ] `npm test` green
- [ ] Gate Date is printed with `--print-utc-now` after the work

### Где менять
- Story gate only

### Out of scope
- Product code

### Проверка
`--verify --check-dates` passes before the story is marked Done.
