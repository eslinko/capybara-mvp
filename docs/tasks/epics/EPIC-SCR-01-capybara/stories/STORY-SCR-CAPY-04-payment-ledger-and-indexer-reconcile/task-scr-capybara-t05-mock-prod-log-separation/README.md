## Task workspace — `task-scr-capybara-t05-mock-prod-log-separation`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t04 (rich schema), CAPY-03 CAPY_MODE

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Разделение mock/бой; Story AC #5  
---

## Task: implement — mock vs prod NDJSON log separation

### Цель
Боевой журнал — `logs/capybara/<wallet>.ndjson`; mock — отдельный путь (напр. `logs/capybara/mock/<wallet>.ndjson`) или no-op prod write. [`readLastLogDate`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L23) читает **только** боевой файл.

### Почему это важно
Тестовые прогоны не должны сдвигать период reconcile и не должны загрязнять боевую книгу выплат.

### Факты из кода
1. Сейчас mock и prod в одном файле: `appendDailyPaymentsLog`.
2. `readLastLogDate`: [`ndjsonLogReader.js:23`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L23).

### Gap / Проблема
Mock entries влияют на prod period resolution.

### AC/DoD
- [ ] (P0) Mock-прогон не пишет в `logs/capybara/<wallet>.ndjson` (Story AC #5).
- [ ] (P0) `readLastLogDate` игнорирует mock-only файлы/записи (Story AC #5).
- [ ] (P1) Prod write path unchanged for `CAPY_MODE=gfl_reality`.

### Где менять код
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js`
- `scripts/lib/capybara/daily-payments/ndjsonLogReader.js`

### Out of scope
- Indexer reconcile (t03)
- Action presentation (t06)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments.test.js
```
