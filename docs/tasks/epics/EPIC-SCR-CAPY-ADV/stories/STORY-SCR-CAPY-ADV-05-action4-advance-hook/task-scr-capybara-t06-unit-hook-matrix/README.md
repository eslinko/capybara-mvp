## Task workspace — `task-scr-capybara-t06-unit-hook-matrix`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t06  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Unit hook matrix

### Цель
Mock-матрица: без id, отказ preflight, успешные payout и clawback. Журнал Debt не меняется. Это scope-строка AC-11, не новый чекбокс истории. Gate-файл лежит в папке story, не здесь.

### Code Facts
- Сьют: `cd capybara && npm test` (mocha `tests/unit/**/*.test.js`).
- Action 4 сейчас не знает аванс. Settle-helper ADV-04 уже закрывает остаток в своём журнале.

### AC/DoD
- [x] AC-03, AC-04, AC-05
- [x] Combined preview shows payout + clawback

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Боевой перевод. UI. USER-MANUAL. Второй `story-acceptance-gate*` внутри этой папки.

### Проверка
```bash
cd capybara && npm test
```
Кейсы: без `CAPYBARA_ADVANCE_ID`; preflight reject; payout затем clawback. Байты Debt journal не меняются.
