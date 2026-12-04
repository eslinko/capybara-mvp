## Task workspace — `task-scr-capybara-t06-npm-test-gate`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog ADV-06 · t06  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: tests — npm test gate

### Цель
Прогнать `cd capybara && npm test` после suite и доков. Файл story gate лежит в папке story, не в этой папке.

### Code Facts
- `capybara/package.json` L10 запускает mocha `tests/unit/**/*.test.js`.
- Validation Gate истории: `cd capybara && npm test` green after ADV suite.
- Gate-файл: `story-acceptance-gate-STORY-SCR-CAPY-ADV-06-tests-and-manual.md` рядом со story. Result PASS, Date `2026-11-10T17:58:00Z`.

### AC/DoD
- [x] AC matrix documented + tested where possible; `npm test` green
- [x] `cd capybara && npm test` green after ADV suite

### Где менять
- `capybara/tests/unit/` только если gate-прогон показывает дыру, которую закрывают t01–t02.
- Story gate в папке story, когда P3 закрывает историю.

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Второй `story-acceptance-gate*` внутри этой папки. Боевой перевод. Закрывать цели эпика в этом APPLY.

### Проверка
```bash
cd capybara && npm test
```
