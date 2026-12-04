## Task workspace — `task-scr-capybara-t04-no-charge-no-debt`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t04  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: No charge and no Debt row

### Цель
Проверить, что байты payment NDJSON и журнала Debt после settle не меняются.

### Code Facts
- Payment `charge` пишет `ChargeToPoolAction` через `appendTypedLedgerEntry`. Settle этот путь не вызывает.
- Debt writer и `debtLimits.js` эта история не редактирует.

### AC/DoD
- [x] AC-08, AC-09, AC-11

### Где менять
- Тест рядом с settle. Продуктовый Debt-код не менять.

### Out of scope
- Новая AC-строка про байты. Запись в Debt или payment journal.

### Проверка
Снимок payment NDJSON и Debt journal до и после settle совпадает.
