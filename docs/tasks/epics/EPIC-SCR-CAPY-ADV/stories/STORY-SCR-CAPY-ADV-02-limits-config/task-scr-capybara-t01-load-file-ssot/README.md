## Task workspace — `task-scr-capybara-t01-load-file-ssot`

- Story: [`../STORY-SCR-CAPY-ADV-02-limits-config.md`](../STORY-SCR-CAPY-ADV-02-limits-config.md)
- Prerequisite: ADV-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000045-20261110-capy-adv-02-limits-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-02 · t01  
**Scaffolded:** 2026-11-10T13:14:22Z  
---

## Task: Load file SSOT

### Цель
Читать рабочий файл лимитов аванса и накладывать необязательный env overlay.

### Code Facts
- Эталон загрузки: `packages/core/src/debt/debtLimits.js`. Файл `config/debt-limits.json` не расширять.
- Имя файла выбирается при исполнении. CommonJS.

### AC/DoD
- [x] Invalid/missing required semantics → clear error

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- CLI issue. Overdue/Tallinn. Секция advance внутри `debt-limits.json`.

### Проверка
Отсутствующий обязательный смысл и битый файл дают понятную ошибку, не «без лимита».
