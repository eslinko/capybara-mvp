## Task workspace — `task-scr-capybara-t05-unit-matrix`

- Story: [`../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`](../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-01 · t05  
**Scaffolded:** 2026-10-20T11:36:35Z  
**Closed:** 2026-10-20T11:39:35Z  
---

## Task: Unit matrix

### Цель
Ключ/без ключа × режимы.

### Interview lock
Q1–Q3=A. CommonJS `require`. Do not rename the test file.

### Code Facts
- Tests live in `capybara/tests/unit/env-config.test.js`.
- Matrix: key absent and key present, crossed with absent/`auto`, `journal`, `indexer`, and `blockscan`.
- Expected `actualSource`: no key → `journal`, except `blockscan` stays `blockscan`. With key → `indexer`, except `blockscan` stays `blockscan`.
- One invalid value expects a validation error that names `CAPY_RECONCILE`.
- `POLYGONSCAN_API_KEY` alone still counts as a key.

### AC/DoD
- [x] Invalid value → clear validation error; unit tests green
- [x] `cd capybara && npm test`

### Где менять
- `capybara/tests/unit/env-config.test.js`

### Out of scope
- Логика чтения NDJSON (REC-02)
- Текст WARN (REC-03)

### Проверка
`cd capybara && npm test`
