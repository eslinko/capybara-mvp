## Task workspace — `task-scr-capybara-t05-account-switch-abort`

- Story: [`../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md)
- Prerequisite: t02–t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-01 · `task-scr-capybara-t05-account-switch-abort`  
**Scaffolded:** 2026-11-24T08:07:50Z  
**P3 Done:** 2026-11-24T08:13:13Z  
---

## Task: implement — Account-switch abort

### Цель
Abort/ignore in-flight sign on account-switch; no late verify from previous account. Do not invent AC.

### Code Facts
- Account-switch handling Absent as-of scaffold.
- Fail paths must not grant capabilities (AC-W04).

### AC/DoD
- [x] Account-switch aborts/ignores in-flight sign; no late verify from previous account
- [x] Do not claim Phase 2 Done from this story alone

### Где менять
- host sign page JS · unit/harness coverage

### Out of scope
- WPROOF-02..06 · invent live PASS · invent AC.

### Проверка
`cd capybara && npm test`
