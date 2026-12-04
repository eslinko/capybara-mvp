## Task workspace — `task-scr-capybara-t02-unified-typed-ndjson-writer`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: CAPY-04 Done (`ndjsonLogWriter`, mock/prod split)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Единый журнал; Story AC #8, #9  
---

## Task: implement — unified typed NDJSON writer (`charge`/`sweep`/`daily_payment`)

### Цель
Обобщить [`ndjsonLogWriter.js`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js): typed append для `charge`, `sweep`, `daily_payment`; сохранить `day`/`payment` для CAPY-02.

### Почему это важно
Action 3 и ретрофит sweep пишут в тот же журнал; CAPY-02 `readLastLogDate` должен игнорировать новые типы.

### Факты из кода
1. Writer пишет только `day`/`payment`: [`ndjsonLogWriter.js:60-105`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L60).
2. `readLastLogDate` фильтрует `type === 'day'`: [`ndjsonLogReader.js:70`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L70).
3. Mock/prod split: [`resolveLogDirForMode`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L30).

### Gap / Проблема
Нет writer для `charge`/`sweep`; нет единого typed API для action 1/3.

### AC/DoD
- [ ] (P0) Append `type:'charge'` с полями amount, from, to, txHash, block, timestamp, launched_by, mode (Story AC #8).
- [ ] (P0) Append `type:'sweep'` с совместимой rich schema (Story AC #9 prep).
- [ ] (P0) `appendDailyPaymentsLog` (`day`/`payment`) без регрессии CAPY-02/04.
- [ ] (P0) `readLastLogDate` не ломается при `charge`/`sweep` в том же файле (Story AC #9).
- [ ] (P1) Mock/prod channel via `resolveLogDirForMode` (Story AC #7).

### Где менять код
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js`
- опц. `scripts/lib/capybara/ledger/` thin wrapper if writer grows
- `scripts/tests/unit/capybara/daily-payments.test.js` (journal compat)

### Out of scope
- ChargeToPoolAction writes (t05/t06)
- Sweep retrofit call site (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
```
