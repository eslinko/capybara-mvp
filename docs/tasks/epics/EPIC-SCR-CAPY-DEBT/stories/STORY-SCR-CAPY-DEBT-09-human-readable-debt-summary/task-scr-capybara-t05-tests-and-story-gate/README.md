## Task workspace — `task-scr-capybara-t05-tests-and-story-gate`

- Story: [`../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`](../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- Prerequisite: DEBT-01…08 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-09 · t05  
**Scaffolded:** 2026-11-09T13:22:39Z  
---

## Task: Tests and story gate

### Цель
Покрыть human-поля и пару stdout/stderr. Gate истории лежит в папке истории, не внутри этой задачи.

### Code Facts
- Сьют: `cd capybara && npm test` (mocha CommonJS). Не Jest.
- Цифры как в analysis §0: outstanding `1183889000000` → `11 838.89 CAPY`; долги `943889000000` и `240000000000`.
- Живой `logs/capybara/debt/` не открывать. CLI-тест: временный журнал или stub `route`.
- Файл gate: `story-acceptance-gate-STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md` в папке истории. Второй gate внутри задачи не создавать.
- Date gate — только из `--print-utc-now` после работы, и `--verify --check-dates` до story Done.

### AC/DoD
- [x] Unit format + CLI stdout/stderr asserts green; story gate PASS

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Новые AC. Живой журнал Tristan/Bastian. Проверка целей эпика.

### Проверка
`cd capybara && npm test` завершается с кодом 0. Stdout остаётся валидным JSON. Stderr содержит итог и `debtId`.
