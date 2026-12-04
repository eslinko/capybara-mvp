## Task workspace — `task-scr-capybara-t05-daily-payments-presentation`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t02 (dispatch), t04 (reconcile result)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story «Коммуникация и логи»; Story AC #6, #9  
---

## Task: implement — DailyPaymentsAction presentation layer

### Цель
`DailyPaymentsAction` scaffold: заголовок секции, строка периода, построчная разбивка RU+emoji, итог `owed_total`. `owed_total === 0` → «всё выплачено», без prompt (AC #9).

### Почему это важно
Оператор видит прозрачную разбивку перед подтверждением; zero-owed — быстрый happy path без TTY.

### Факты из кода
1. `logger.section` pattern в существующих actions.
2. Story ориентиры строк в «Коммуникация и логи».

### Gap / Проблема
Нет action handler и user-facing вывода для action2.

### AC/DoD
- [ ] (P0) Период + per-day breakdown + итоговая сумма в логах, русский + emoji (Story AC #6).
- [ ] (P0) `owed_total === 0` → сообщение «всё выплачено», early return без confirm/transfer (Story AC #9).
- [ ] (P1) Wire в `actions/index.js` как action 2 handler.

### Где менять код
- `scripts/lib/capybara/actions/DailyPaymentsAction.js` (new, partial)
- `scripts/lib/capybara/actions/index.js`

### Out of scope
- TTY confirm (t06)
- Transfer + NDJSON write (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments-presentation.test.js
```
