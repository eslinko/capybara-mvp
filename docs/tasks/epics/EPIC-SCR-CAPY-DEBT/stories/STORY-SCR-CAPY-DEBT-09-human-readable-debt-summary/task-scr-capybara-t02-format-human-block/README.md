## Task workspace — `task-scr-capybara-t02-format-human-block`

- Story: [`../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`](../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- Prerequisite: DEBT-01…08 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-09 · t02  
**Scaffolded:** 2026-11-09T13:22:39Z  
---

## Task: Format human block

### Цель
Собрать текст сводки и одной карточки: заголовок, таблица колонок debt_id / comment / original / settled / remainder и явная строка read-only / `confirmed: false`.

### Code Facts
- Эталон колонок — analysis summary-cli §0. Суммы в колонках берутся из `formatRawAmount`.
- В §0 нулевой settled записан как `0`. Не вводить второй форматтер.
- Флаги overdue / pending / sanctions / unresolvedClosures печатать только когда они непустые.
- `show` — та же идея для одной карточки.

### AC/DoD
- [x] Human-таблица колонок соответствует analysis summary-cli §0 (debt_id, comment, original, settled, remainder в CAPY)
- [x] Human-блок содержит read-only / confirmed false (не подразумевает transfer)

### Где менять
- `capybara/packages/core/src/debt/debtStatusHuman.js` или рядом с action

### Out of scope
- HTML, TUI, цвет. `CAPYBARA_DEBT_FORMAT`.

### Проверка
Текст summary содержит `outstanding_human` и каждый `debtId`. Текст show описывает одну карточку.
