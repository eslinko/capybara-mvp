## Task workspace — `task-scr-capybara-t03-issue-transfer`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t03  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: Issue transfer pool→child

### Цель
Лимиты через `checkNewAdvance`, затем preview/TTY, перевод pool→child, событие `issue` только после receipt. Неуспешный перевод журнал не открывает.

### Code Facts
- `checkNewAdvance` (`advanceAvailability.js`) событие issue не дописывает. Повторно `advanceLimits.js` не писать.
- Перевод: `ActivityPayoutAction._transferParentToChild` (L370). Confirm: `confirmPayment`.

### AC/DoD
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)

### Где менять
- `capybara/packages/core/src/advance/`, action 7 issue path

### Out of scope
- `settle`. Запись Debt. Повторная реализация лимитов.

### Проверка
Issue 400: перевод pool→child, аванс открыт на 400, hash в журнале авансов.
