## Task workspace — `task-scr-capybara-t04-interrupt-noninteractive`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t04  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: Interrupt and non-interactive close

### Цель
Прерванный диалог оставляет закрытый долг закрытым, а сводка показывает нерешённое решение. Без TTY нужны явные решения, иначе отказ до изменения или перевода.

### Code Facts
- Summary `closureHandoff` is true when the remainder is 0. It is not this dialog.
- Non-TTY mutations already refuse without a confirm. This task adds the sanction-decision rule before mutate or transfer.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] AC-16: прерывание не отменяет успешную оплату; сводка предлагает продолжить
- [x] Summary shows unresolved closure decisions (FR-09)
- [x] Non-interactive: explicit decisions or refuse before mutate/transfer (FR-08)

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- Device automation; notifications; UI

### Проверка
Cancel after a successful repay leaves remainder 0 and a pending resolve on summary. A non-TTY call without decisions writes nothing.
