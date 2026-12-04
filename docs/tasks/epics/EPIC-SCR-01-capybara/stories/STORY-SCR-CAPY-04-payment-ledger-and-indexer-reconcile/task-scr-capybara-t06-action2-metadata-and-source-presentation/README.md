## Task workspace — `task-scr-capybara-t06-action2-metadata-and-source-presentation`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t03 (reconcile source), t04/t05 (log paths + schema)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Презентация + Change propagation DailyPaymentsAction; Story AC #4  
---

## Task: implement — DailyPaymentsAction metadata + reconcile source line

### Цель
Прокинуть в log/payment: `launched_by`, `timestamp`, `period`, `days`, `from`, `to`, `block`, `mode`. Печатать источник свerки: `🔎 Источник сверки: Polygonscan` / `⚠️ Индексатор недоступен — сверка через полный скан сети (медленно)`.

### Почему это важно
Оператор видит откуда взяты actual-данные; журнал содержит полный audit context.

### Факты из кода
1. Action 2: [`DailyPaymentsAction.js`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js).
2. Presentation уже RU+emoji из CAPY-02.

### Gap / Проблема
Нет source line; metadata не передаётся в NDJSON writer.

### AC/DoD
- [ ] (P0) Reconcile log включает source line (Polygonscan vs fallback) (Story Scope §Презентация).
- [ ] (P0) Payment metadata: `launched_by`, period, days, from/to, block, timestamp, mode (Story AC #4).
- [ ] (P1) **`launched_by` (P1 note):** `process.env.USER` или `os.userInfo().username` — зафиксировать выбор в README/code comment.

### Где менять код
- `scripts/lib/capybara/actions/DailyPaymentsAction.js`

### Out of scope
- PolygonscanClient (t02)
- Full offline suite (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments.test.js
```
