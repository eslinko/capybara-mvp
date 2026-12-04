## Task workspace — `task-scr-capybara-t03-cli-stderr-emit`

- Story: [`../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`](../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- Prerequisite: DEBT-01…08 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-09 · t03  
**Scaffolded:** 2026-11-09T13:22:39Z  
---

## Task: CLI stderr emit

### Цель
После успешного JSON `summary` или `show` записать human-блок в stderr. Строку JSON на stdout не менять. Мутации этот блок не печатают.

### Code Facts
- `cli/capybara.js` уже пишет один `JSON.stringify(result)` в stdout для `summary` и `show`.
- Logger info/warn остаётся на `console.log`. Его не перенаправлять и не глушить. WARN «БОЕВОЙ РЕЖИМ» не снимать.
- Human-блок — отдельный `process.stderr.write`.

### AC/DoD
- [x] `summary` CLI: stdout — один JSON `op=summary`; stderr — human с `outstanding_human` и строками по каждому `debtId`
- [x] `show` CLI: stdout — один JSON `op=show`; stderr — human по одной карточке

### Где менять
- `capybara/cli/capybara.js`

### Out of scope
- Новый `CAPYBARA_DEBT_OP`. Mute всего Logger. Actions 2/3/4.

### Проверка
Stdout по-прежнему одна JSON-строка. Human-блок не попадает в эту строку.
