## Task workspace — `task-scr-capybara-t06-tty-confirmation`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t05 (presentation, owed_total known)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Подтверждение; Story AC #7; P1 decision injectable confirmFn  
---

## Task: implement — TTY-only payment confirmation

### Цель
TTY-only confirm: `!process.stdin.isTTY` → error+exit. Injectable `confirmFn` для тестов. Prompt «да/нет» с exact `owed_total`; «нет» → cancel log, no transfer.

### Почему это важно
Никогда не платить без живого подтверждения; тесты без реального readline.

### Факты из кода
1. TTY pattern: [`scripts/deploy_full.js:51-62`](../../../../../../../deploy_full.js), [`scripts/deploy_full.js:366`](../../../../../../../deploy_full.js).

### Gap / Проблема
Нет изолированного confirm module с TTY guard.

### AC/DoD
- [ ] (P0) Без TTY (`!process.stdin.isTTY`) → ошибка + nonzero exit (Story AC #7).
- [ ] (P0) Вопрос с точной суммой `owed_total` и именем wallet.
- [ ] (P0) «нет» → лог отмены, transfer не вызывается (Story AC #7).
- [ ] (P1) **P1 decision:** `confirmFn` injectable (default readline) для unit tests.

### Где менять код
- `scripts/lib/capybara/daily-payments/confirmPayment.js` (new)
- integrate in `DailyPaymentsAction.js`

### Out of scope
- Transfer execution (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments-confirm.test.js
```
