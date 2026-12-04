## Task workspace — `task-scr-capybara-t08-daily-payments-offline-unit-tests`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t01–t07 implemented

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story AC #13  
---

## Task: tests — daily payments offline unit tests

### Цель
Offline tests: mock `queryTransfers`/`transfer`, period defaults, empty log, owed calc, TTY yes/no (injected `confirmFn`), mock mode, NDJSON append — без реальной сети и без `capybara.env`.

### Почему это важно
Story AC #13 требует полное offline покрытие критичных путей перед gate.

### Факты из кода
1. Pattern: `scripts/tests/unit/capybara/capy-mode.test.js`, sweep tests.
2. Injectable confirmFn (t06).

### Gap / Проблема
Нет test suite для daily-payments pipeline.

### AC/DoD
- [ ] (P0) Period: `to` default today; log continuation; empty log → `from=to` (Story AC #2, #3).
- [ ] (P0) Owed formula + zero owed early exit (Story AC #5, #9).
- [ ] (P0) TTY yes/no via injected confirm; non-TTY error (Story AC #7).
- [ ] (P0) Mock mode transfer skipped, `[MOCK]` in log (Story AC #11).
- [ ] (P0) NDJSON append verified (Story AC #12).
- [ ] (P1) Все тесты green без network.

### Где менять код
- `scripts/tests/unit/capybara/daily-payments*.test.js` (new)

### Out of scope
- E2E on-chain tests
- Gate checklist (t09)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments
```
