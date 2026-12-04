## Task workspace — `task-scr-capybara-t10-audit-h1-charge-continue-fail-test-hygiene`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: CAPY-05 P3 functional baseline (t01–t09 done, gate PASS on scaffold)
- Gap: **GAP-CAPY05-H1** (HIGH)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P6 2026-07-02T10:28:03Z)  
**Wave:** `run_mode=capy05_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-05-2026-07-02.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-05-2026-07-02.md) H1  
---

## Task: fix — charge `all` continue-on-fail test hygiene (offline suite green)

### Цель
Сделать offline-suite capybara **полностью зелёной**: тест AC «продолжение `all` при сбое одной tx» должен исполняться без `chai-as-promised` `.rejected` (или с рабочей совместимой парой chai/chai-as-promised).

### Почему это важно
Run-report и gate заявляют «113 PASS», но `npx mocha tests/unit/capybara/` → **112 pass, 1 fail, exit 1**. Падает тест ключевого AC continue-on-fail — интегритет приёмки нарушен, хотя код ветки [`_executeAll`](../../../../../../../lib/capybara/actions/ChargeToPoolAction.js#L282) по чтению корректен.

### Факты из кода
1. Failing assertion: [`charge-to-pool.test.js:331`](../../../../../../../tests/unit/capybara/charge-to-pool.test.js#L331) `await expect(fs.access(...)).to.be.rejected` → `Invalid Chai property: rejected`.
2. `chai-as-promised@^8` в [`package.json`](../../../../../../../package.json) не установлен; v8 ESM-only, несовместим с `chai@^4` (CommonJS).
3. [`tests/setup.js:9`](../../../../../../../tests/setup.js#L9) глотает `require('chai-as-promised')` в try/catch → плагин не регистрируется.
4. Continue-on-fail logic: [`ChargeToPoolAction._executeAll:282-342`](../../../../../../../lib/capybara/actions/ChargeToPoolAction.js#L282) — try/catch per child, итог `passed/failed`.

### Gap / Проблема
Offline-suite красная из-за инфраструктуры теста, не из-за продуктовой логики; AC continue-on-fail не верифицируется автоматически.

### AC/DoD
- [x] (P0) Тест «continues other children when one transfer fails» PASS без `.rejected` **или** с рабочим chai-as-promised.
- [x] (P0) `npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json` → **113 PASS**, exit 0.
- [x] (P1) Без регрессии остальных 112 тестов.
- [ ] (P2) Если меняется только ассерция — **не** трогать `ChargeToPoolAction._executeAll` без необходимости.

### Где менять код
- `scripts/tests/unit/capybara/charge-to-pool.test.js` (primary)
- опц. `scripts/tests/setup.js`, `package.json` — только если выбран путь chai-as-promised

### Out of scope
- Логика `_executeAll` (если тест зелёный после fix ассерции)
- Отдельный task на правку gate/run-report markdown (зелёный mocha снимает противоречие)
- L1 confirm wording (t11)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'continues other'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
