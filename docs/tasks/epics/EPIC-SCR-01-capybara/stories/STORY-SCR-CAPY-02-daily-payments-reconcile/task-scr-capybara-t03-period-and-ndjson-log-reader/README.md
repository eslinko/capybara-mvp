## Task workspace — `task-scr-capybara-t03-period-and-ndjson-log-reader`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t02 (dispatch wire)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Период; Story AC #2, #3; P1 decision empty log  
---

## Task: implement — period resolver + NDJSON log reader

### Цель
Period resolver: `to ?? today`; `from ?? day after last NDJSON date`. Пустой лог + нет `from` → **P1 decision:** `from = to` (одиночное окно в один день). NDJSON reader для `scripts/logs/capybara/<wallet>.ndjson`.

### Почему это важно
Период определяет границы reconcile; лог задаёт точку продолжения после прошлых выплат.

### Факты из кода
1. `scripts/logs/capybara/` не существует (new).
2. Нет модулей period/ndjson в `lib/capybara/`.

### Gap / Проблема
Нет детерминированного резолва периода и чтения истории выплат.

### AC/DoD
- [ ] (P0) `to` не задан → сегодня включительно (Story AC #2).
- [ ] (P0) Лог не пуст, `from` не задан → день после последней даты в NDJSON (Story AC #2).
- [ ] (P0) Лог пуст, `from` не задан → `from = to` (single-day window); задокументировано + unit test (Story AC #3).
- [ ] (P1) **Dedup policy (P1 decision):** повторный прогон — append новых строк; строки по дням keyed by date, без overwrite существующих дней.

### Где менять код
- `scripts/lib/capybara/daily-payments/periodResolver.js` (new)
- `scripts/lib/capybara/daily-payments/ndjsonLogReader.js` (new)

### Out of scope
- NDJSON write (t07)
- Reconcile aggregation (t04)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments-period.test.js
```
