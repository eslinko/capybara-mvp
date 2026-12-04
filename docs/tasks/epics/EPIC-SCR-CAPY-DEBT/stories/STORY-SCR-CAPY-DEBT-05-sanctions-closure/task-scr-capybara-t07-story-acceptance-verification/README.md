## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t06

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t07  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: Story acceptance gate

### Цель
Закрыть story gate дословными AC. Нового поведения продукта нет.

### Code Facts
- The story gate file is `story-acceptance-gate-STORY-SCR-CAPY-DEBT-05-sanctions-closure.md` in the story folder.
- Do not put a second gate file inside this task folder.
- Epic goals stay `[ ]`.

### AC/DoD
- [x] AC-15, AC-16, AC-17
- [x] Summary shows unresolved closure decisions (FR-09)
- [x] Gate Date is printed with `--print-utc-now` after the work

### Где менять
- Story gate only

### Out of scope
- Device automation; notifications; UI; product code

### Проверка
`--verify --check-dates` passes before the story is marked Done.
