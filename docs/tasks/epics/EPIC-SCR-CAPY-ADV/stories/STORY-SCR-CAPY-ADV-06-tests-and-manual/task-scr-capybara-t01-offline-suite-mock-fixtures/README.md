## Task workspace — `task-scr-capybara-t01-offline-suite-mock-fixtures`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: ADV-01…05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog ADV-06 · t01  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: tests — offline/mock suite for the automatable AC matrix

### Цель
Расширить offline/mock suite так, чтобы автоматизируемые строки AC-01…12 были покрыты на изолированных mock-данных аванса. Боевой перевод не запускать.

### Code Facts
- `capybara/package.json` L10: `"test": "mocha 'tests/unit/**/*.test.js' --config tests/.mocharc.json"`.
- Уже есть `tests/unit/advance-journal.test.js`, `advance-limits.test.js`, `advance-cli.test.js`, `advance-settle.test.js`, `advance-action4-hook.test.js`.
- REQ §8 задаёт AC-01…AC-12 (`docs/requirements/02-activity-payout-advance.md` L151–162). REQ §9 L169: тесты offline/mock, реальные transfer автоматически не гонять.
- Корень журнала — `logs/capybara/advance`; mock — подкаталог `mock/` (`packages/core/src/advance/advancePath.js` L6–L7, L32–L33).

### AC/DoD
- [x] AC matrix documented + tested where possible; `npm test` green

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Боевой перевод. Документы USER-MANUAL / LOGGING / ARCHITECTURE. Второй `story-acceptance-gate*` внутри этой папки.

### Проверка
```bash
cd capybara && npm test
```
