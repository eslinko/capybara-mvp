## Task workspace — `task-scr-capybara-t02-example-gitignore`

- Story: [`../STORY-SCR-CAPY-ADV-02-limits-config.md`](../STORY-SCR-CAPY-ADV-02-limits-config.md)
- Prerequisite: ADV-01 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000045-20261110-capy-adv-02-limits-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-02 · t02  
**Scaffolded:** 2026-11-10T13:14:22Z  
---

## Task: Example and gitignore

### Цель
Положить в Git пример без семейных секретов. Рабочий файл оставить локальным и в `.gitignore`.

### Code Facts
- `config/debt-limits.json` уже в `.gitignore`. Пример долга — `config/debt-limits.example.json`.
- Пример аванса — отдельный файл. Его не вливать в `debt-limits.json`.

### AC/DoD
- [x] Example in Git; no family secrets; not merged into `debt-limits.json`

### Где менять
- `capybara/config/`
- `capybara/.gitignore`

### Out of scope
- Числа семьи в исходнике. Секреты в примере.

### Проверка
Пример коммитится. Рабочий файл игнорируется и не является `debt-limits.json`.
