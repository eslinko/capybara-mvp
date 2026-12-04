## Task workspace — `task-scr-capybara-t01-debt-path-scope`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t01  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Path resolver scope + child + mock/prod

### Цель
Корень `logs/capybara/debt/`; prod vs `mock/`; scope dir = стабильный ключ mode+chainId+token+pool; файл `<child>.ndjson`.

### Code Facts
- `packages/core/src/env-path.js` exports `CAPYBARA_ROOT`.
- `packages/core/src/daily-payments/ndjsonLogReader.js` puts payment logs in `logs/capybara` and mock under `mock/`.
- `packages/core/src/debt/**` is absent. Stay CommonJS.

### AC/DoD
- [x] Root is `logs/capybara/debt/` under `CAPYBARA_ROOT`
- [x] Mock vs prod paths isolated (prep AC-18)
- [x] Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23)
- [x] File name is `<child>.ndjson`

### Где менять
- `capybara/packages/core/src/debt/**` path helper only

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
Path unit later in t06. Do not write payment `logs/capybara/{wallet}.ndjson`.
