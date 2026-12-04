## Task workspace — `task-scr-capybara-t02-family-catalog-loader`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: t01 (`systems.json` on disk)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope loader/module; AC valid parse · backlog ACT-01  
---

## Task: implement — family-catalog loader in `packages/core`

### Цель
Модуль загрузки/валидации `systems.json` в `capybara/packages/core/src/family-catalog/` (или соседний path); парсер не падает на валидном seed; экспорт с поверхности пакета по необходимости.

### Почему это важно
CLI и будущие вызовы должны читать каталог по кодам, а не копировать шкалы.

### Факты из кода
1. `capybara/packages/core/src/config/index.js` — только dotenv/`buildConfigFromEnv`, не family-catalog.
2. `capybara/packages/core/src/index.js` — экспортирует Router/env; catalog loader отсутствует.
3. `packages/core/src/` существует (`WalletRegistry.js`, `actions/`, …).

### Gap / Проблема
Нет loader/API для чтения и валидации family catalog JSON.

### AC/DoD
- [x] (P0) Loader читает `capybara/config/family-catalog/systems.json` и не падает на валидном seed (Story AC #1).
- [x] (P0) Невалидный/битый JSON → fail-fast (явная ошибка).
- [x] (P1) Модуль доступен из `packages/core` (require/export).

### Где менять код
- `capybara/packages/core/src/family-catalog/` (**создать**; exact filenames in P3)
- `capybara/packages/core/src/index.js` (export, если нужно)

### Out of scope
- Cascade resolve (t03); `score_digit_scale` (t04); unit tests file (t05); CLI action 4

### Проверка
```bash
cd capybara && node -e "require('./packages/core/src/family-catalog')"
# or package export after wire
```
