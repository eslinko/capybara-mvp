## Task workspace — `task-scr-capybara-t03-no-extra-journal-tty`

- Story: [`../STORY-SCR-CAPY-REC-03-action2-wire-warn.md`](../STORY-SCR-CAPY-REC-03-action2-wire-warn.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-03 · t03  
**Scaffolded:** 2026-10-20T11:52:10Z  
**Closed:** 2026-10-20T11:55:46Z  
---

## Task: No extra journal TTY

### Цель
Не добавлять journal-only confirm.

### Interview lock
Q4=A. The existing pay confirm stays the only TTY.

### Code Facts
- `confirmPayment` is called once, only after `owedTotal > 0`, with the existing pay question.
- `confirmPayment.js` has no journal branch. Do not edit it. Do not add a second `confirmPayment` call.

### AC/DoD
- [x] No journal-only TTY
- [x] Existing pay confirm still runs once when owed is above zero
- [x] `confirmPayment.js` is unchanged

### Где менять
- `capybara/packages/core/src/actions/DailyPaymentsAction.js` (do not add a call)

### Out of scope
- Docs polish (REC-04)
- Изменение daily rate / wallet selection

### Проверка
Unit in t04. `cd capybara && npm test` at P3.
