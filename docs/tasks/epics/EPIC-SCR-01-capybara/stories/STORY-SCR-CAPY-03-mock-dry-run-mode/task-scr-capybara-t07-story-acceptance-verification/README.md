## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t01–t06 (all implementation + unit tests)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) — all Acceptance Criteria  
**Template:** [`story-acceptance-gate-template.md`](../../../../templates/story-acceptance-gate-template.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-03

### Цель
Live verification всех 8 AC story; заполнить story acceptance gate artifact; подтвердить offline test suite green.

### Почему это важно
Story gate — обязательный финальный task в pkg; закрывает волну CAPY-03 перед CAPY-02 backlog intake.

### Факты из кода
- Gate scaffold: [`../story-acceptance-gate-STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../story-acceptance-gate-STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Verify CLI: `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify`
- Tests: `npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json`

### Gap / Проблема
Gate file exists as scaffold (P1); AC rows empty until P6 live verify.

### AC/DoD
- [ ] (P0) Live run: capybara unit tests PASS (includes CAPY_MODE tests).
- [ ] (P0) Live run: `builder_resolve_queue.py --project scripts --verify` — ok 7 paths.
- [ ] (P0) Gate file AC checklist **verbatim** from pipeline story (8 items).
- [ ] (P0) Gate `Date:` from `--print-utc-now` **after** live verify (not at scaffold).
- [ ] (P0) Each AC row: PASS + evidence (file path or test name).
- [ ] (P1) `--verify --check-dates` before marking story Done.

### Где менять код
- Output: [`../story-acceptance-gate-STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../story-acceptance-gate-STORY-SCR-CAPY-03-mock-dry-run-mode.md) (fill at P6)

### Out of scope
- New feature code (only verification artifacts)
- CAPY-02 scope

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --print-utc-now
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
test -f capybara/docs/tasks/epics/EPIC-SCR-01-capybara/stories/STORY-SCR-CAPY-03-mock-dry-run-mode/story-acceptance-gate-STORY-SCR-CAPY-03-mock-dry-run-mode.md
```

### Story AC checklist (verbatim — fill at gate)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPY_MODE` не задан → режим `mock` (config возвращает `mode: 'mock'`) | | |
| `CAPY_MODE=mock` → `CapyToken.transfer` **не** вызывает `contractWithSigner.transfer`/`signer` для отправки; пишет `[MOCK] would transfer …` (сумма в $CAPY и raw); возвращает синтетический результат | | |
| `CAPY_MODE=mock` + action 1 (sweep) → проходит весь путь (decimals/symbol/баланс до, расчёт суммы, лог, баланс после) **без** реальной транзакции; не зависает на ожидании чека | | |
| `CAPY_MODE=gfl_reality` → `transfer` выполняется реально (текущее поведение), в логах — warning-баннер «boевой режим» | | |
| `CAPY_MODE` с недопустимым значением (напр. `realty`) → ошибка валидации + ненулевой exit (не slать деньги, не молча мокать) | | |
| Чтения (`balanceOf`/`decimals`/`symbol`/`queryTransfers`) одинаковы в обоих режимах (реальные) — mode их не подменяет | | |
| action 0 (health check) показывает текущий `mode` | | |
| Offline-тесты (mock provider/token, sinon): (a) default→mock; (b) mock не шлёт transfer; (c) gfl_reality шлёт; (d) невалидный mode → ошибка; (e) action 1 в mock не виснет на receipt. Без реальной сети и без `capybara.env` | | |
