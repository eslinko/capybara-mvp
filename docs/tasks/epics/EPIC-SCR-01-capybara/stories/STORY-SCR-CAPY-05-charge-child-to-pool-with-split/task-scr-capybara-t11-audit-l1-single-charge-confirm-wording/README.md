## Task workspace — `task-scr-capybara-t11-audit-l1-single-charge-confirm-wording`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t10 (offline suite green) recommended; CAPY-05 P3 functional baseline
- Gap: **GAP-CAPY05-L1** (LOW)

---
**Приоритет:** P2  
**Сложность:** S  
**Статус:** done (P6 2026-07-02T10:28:03Z)  
**Wave:** `run_mode=capy05_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-05-2026-07-02.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-05-2026-07-02.md) L1  
---

## Task: fix — single full charge TTY confirm wording (child→pool direction)

### Цель
Для **полного** одиночного charge (`balance >= amount`) передавать кастомный `question` в `confirmPayment` с формулировкой «списание … **в пул**», а не дефолт «перевод … **на** {ребёнок}».

### Почему это важно
Частичный путь уже задаёт корректный вопрос ([`ChargeToPoolAction.js:147-150`](../../../../../../../lib/capybara/actions/ChargeToPoolAction.js#L147)); полный путь оставляет `confirmQuestion=null` → дефолт [`confirmPayment.js:56-58`](../../../../../../../lib/capybara/daily-payments/confirmPayment.js#L56) вводит в заблуждение (направление child→pool vs «на ребёнка»).

### Факты из кода
1. Partial charge custom question: [`ChargeToPoolAction.js:147-150`](../../../../../../../lib/capybara/actions/ChargeToPoolAction.js#L147).
2. Full charge passes `question: null` → default «на {walletName}».
3. `confirmPayment` поддерживает `question` override обратносовместимо ([`confirmPayment.js:45,56-58`](../../../../../../../lib/capybara/daily-payments/confirmPayment.js#L45)).
4. `DailyPaymentsAction` вызывает без `question` — дефолт для parent→child выплат остаётся корректным.

### Gap / Проблема
UX подтверждения одиночного полного charge семантически неверен для action 3 (charge в пул).

### AC/DoD
- [x] (P0) Полный одиночный charge передаёт кастомный `question` («списание … в пул») в `confirmPayment`.
- [x] (P1) Unit-тест: stub `confirmFn` получает вопрос с «в пул» / без «на {ребёнок}» как получатель.
- [x] (P1) `DailyPaymentsAction` confirm без регрессии (дефолт `question` не сломан).
- [x] (P2) 113+ capybara unit tests PASS.

### Где менять код
- `scripts/lib/capybara/actions/ChargeToPoolAction.js` — `_executeSingle` confirm question
- `scripts/tests/unit/capybara/charge-to-pool.test.js` — wording assertion

### Out of scope
- Изменение дефолта `confirmPayment` (ломает action 2)
- H1 test hygiene (t10)
- `all` mode confirm (уже per-child custom question)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'single'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
