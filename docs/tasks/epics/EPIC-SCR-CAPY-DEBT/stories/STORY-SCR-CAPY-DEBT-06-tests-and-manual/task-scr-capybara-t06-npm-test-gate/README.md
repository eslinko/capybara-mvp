## Task workspace — `task-scr-capybara-t06-npm-test-gate`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: t01 and t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog DEBT-06 · t06  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: npm test gate

### Цель
`cd capybara && npm test` завершается с кодом 0. Живого transfer нет.

### Code Facts
- DEBT-05 P3 reported 255 passing. This task does not freeze that count.
- The command is the story validation gate.

### AC/DoD
- [ ] `npm test` green
- [ ] No live transfer in CI

### Где менять
- Test command only, plus any fixture fix required for a green run

### Out of scope
- New product behavior

### Проверка
`cd capybara && npm test` exits 0.
