## Task workspace — `task-scr-capybara-t03-user-manual`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: ADV-01…05

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog ADV-06 · t03  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: docs — USER-MANUAL action 7 and the ADVANCE_ID formula

### Цель
В USER-MANUAL описать операции action 7 и формулу preflight action 4 при `ADVANCE_ID`.

### Code Facts
- `docs/manuals/USER-MANUAL.md` L592–L598 перечисляет журналы действий 1, 2, 3, 4, 6, 51 и 52. Строк action 7 и `ADVANCE_ID` в файле нет.
- Формула в архитектуре: `баланс_сейчас + сумма_payout ≥ остаток_аванса` (`docs/architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md` L42). Без id action 4 не меняется (L37).
- Операции action 7 в коде: `issue`, `forgive`, `settle`, `summary`, `show` (`AdvanceLedgerAction.js` L13).

### AC/DoD
- [x] Manual documents action 7 ops + action 4 ADVANCE_ID preflight formula

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Переписывать уже лежащий в рабочем дереве чужой diff мануала. Добавлять только раздел аванса.
- Боевой перевод. Строка env-ключа на чекбокс AC.

### Проверка
Прочитать USER-MANUAL: операции action 7 и формула `баланс_сейчас + сумма_payout ≥ остаток_аванса` присутствуют.
