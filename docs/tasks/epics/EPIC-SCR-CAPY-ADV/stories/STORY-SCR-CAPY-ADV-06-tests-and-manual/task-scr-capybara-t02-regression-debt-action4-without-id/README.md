## Task workspace — `task-scr-capybara-t02-regression-debt-action4-without-id`

- Story: [`../STORY-SCR-CAPY-ADV-06-tests-and-manual.md`](../STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog ADV-06 · t02  
**Scaffolded:** 2026-11-10T17:47:58Z  
---

## Task: tests — action 4 without an id, and Debt journals unchanged

### Цель
Зафиксировать регрессию: action 4 без id не трогает аванс (AC-03 внутри матрицы). Операции аванса не меняют журналы Debt action 6 (AC-11 внутри той же матричной строки). Отдельный чекбокс истории не добавлять.

### Code Facts
- `ActivityPayoutAction.js` L304: `hookAdvance` истинен только когда id непустой и есть payout. Без id preflight не вызывается (L306).
- Action 6 — `DebtLedgerAction` (`actions/index.js` L37, L129–L131).
- Операции аванса: `issue`, `forgive`, `settle`, `summary`, `show` (`AdvanceLedgerAction.js` L13). Debt в этот список не входит.
- REQ AC-03 L153 и AC-11 L161.

### AC/DoD
- [x] AC matrix documented + tested where possible; `npm test` green

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Activating pkg yaml; NEW STORY beyond package.
- Боевой перевод. Правка формулы preflight. Новый чекбокс AC-03 или AC-11 в истории.

### Проверка
```bash
cd capybara && npm test
```
