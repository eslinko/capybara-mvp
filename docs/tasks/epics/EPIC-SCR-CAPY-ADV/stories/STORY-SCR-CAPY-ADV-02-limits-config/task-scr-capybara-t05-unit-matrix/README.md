## Task workspace — `task-scr-capybara-t05-unit-matrix`

- Story: [`../STORY-SCR-CAPY-ADV-02-limits-config.md`](../STORY-SCR-CAPY-ADV-02-limits-config.md)
- Prerequisite: ADV-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000045-20261110-capy-adv-02-limits-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-02 · t05  
**Scaffolded:** 2026-11-10T13:14:22Z  
---

## Task: Unit matrix

### Цель
Покрыть AC-02 и битый конфиг. Gate лежит в папке истории, не внутри этой задачи.

### Code Facts
- Сьют: `cd capybara && npm test` (mocha CommonJS). Не Jest.
- Живые журналы и рабочий `debt-limits.json` не открывать. Фикстуры — временные файлы.
- Файл gate: `story-acceptance-gate-STORY-SCR-CAPY-ADV-02-limits-config.md` в папке истории.
- Date gate — только из `--print-utc-now` после работы, и `--verify --check-dates` до story Done.

### AC/DoD
- [x] AC-02 unit: max_open violation → deny; override+reason → allow + violation recorded (при вызове из issue)
- [x] Invalid/missing required semantics → clear error
- [x] Example in Git; no family secrets; not merged into `debt-limits.json`

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Новые AC. CLI. Цели эпика.

### Проверка
`cd capybara && npm test` завершается с кодом 0.
