## Task workspace — `task-scr-capybara-t01-choose-canonical-doc-path`

- Story: [`../STORY-SCR-CAPY-MINT-04-operator-docs.md`](../STORY-SCR-CAPY-MINT-04-operator-docs.md)
- Prerequisite: MINT-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000015-20261012-capy-mint-04-docs`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-04 · t01  
**Scaffolded:** 2026-10-12T10:31:58Z  
**Closed:** 2026-10-12T10:34:28Z  
---

## Task: choose one canonical mint-doc path

### Цель
Один SSOT без дубля длинных инструкций.

### Code Facts
- `capybara/docs/manuals/USER-MANUAL.md` exists. Headings are CLI (действия 0–4); mint UI section is absent.
- `capybara/scripts/README-mint.md` does not exist.

### AC/DoD
- [x] (P0) Решение записано: «USER-MANUAL §X» **или** «README-mint.md + link from USER-MANUAL»
- [x] (P0) Не два полных копипаста

### Где менять
- выбранный doc (P3)

### Out of scope
- Два полных текста

### Проверка
Один primary file.
