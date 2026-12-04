## Task workspace — `task-scr-capybara-t01-cli-emit-json`

- Story: [`../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md`](../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- Prerequisite: DEBT-01…07 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-08 · t01  
**Scaffolded:** 2026-11-09T12:08:24Z
**Closed:** 2026-11-09T12:14:37Z  
---

## Task: CLI emit JSON

### Цель
После успешного `summary` или `show` записать в stdout один JSON-объект. `route` по-прежнему возвращает result. Мутации action 6 остаются без этого вывода.

### Code Facts
- `cli/capybara.js` `main` вызывает `router.route` и не использует возврат.
- `CapybaraRouter.route` уже возвращает result после строки `completed successfully`.
- Logger info пишет в stdout через `console.log`. Не перенаправлять logger. Строка успеха не заменяет JSON.
- Новый `CAPYBARA_DEBT_OP` не добавлять.

### AC/DoD
- [x] `CAPYBARA_DEBT_OP=summary` через CLI печатает JSON со `op: "summary"`, `outstanding` (raw), `outstanding_human`, `debts[]`, `journalPath`, `amount_unit`
- [x] `CAPYBARA_DEBT_OP=show` через CLI печатает JSON со `op: "show"`, `card.remainder` / `remainder_human`, `comment` с create, `journalPath`
- [x] Мутации action 6 не обязаны менять формат вывода в этой стори (достаточно read ops)

### Где менять
- `capybara/cli/capybara.js`
- `capybara/packages/core/src/CapybaraRouter.js`

### Out of scope
- Mute всех logger-строк. Новый HTTP/сервис. Actions 2/3/4.

### Проверка
Успешный read даёт один парсируемый JSON в stdout. Мутация его не обязана печатать.
