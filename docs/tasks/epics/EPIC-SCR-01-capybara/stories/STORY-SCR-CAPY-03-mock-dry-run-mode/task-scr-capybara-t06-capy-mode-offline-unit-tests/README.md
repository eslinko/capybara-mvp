## Task workspace — `task-scr-capybara-t06-capy-mode-offline-unit-tests`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t01–t05 (all implementation)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Story AC #8  
---

## Task: tests — offline unit tests for CAPY_MODE

### Цель
Offline-тесты в `scripts/tests/unit/capybara/` покрывают все ветки режима без реальной сети и без `capybara.env`.

### Почему это важно
Story AC #8 требует воспроизводимую проверку mock/gfl_reality/invalid без риска реальных переводов.

### Факты из кода
1. Existing capybara tests: `scripts/tests/unit/capybara/` — 37 tests baseline (CAPY-00/01 + audit).
2. Pattern: sinon stubs, mock provider/token — см. `sweep-to-parent.test.js`, `capy-token.test.js`.
3. Mocha config: `scripts/tests/.mocharc.json`.

### Gap / Проблема
Нет тестов для `CAPY_MODE` / mock transfer gate / invalid mode.

### AC/DoD
- [ ] (P0) (a) default env → `config.mode === 'mock'` (Story AC #8a).
- [ ] (P0) (b) mock mode → `transfer` не вызывает real contract send (Story AC #8b).
- [ ] (P0) (c) `gfl_reality` → transfer send path invoked (Story AC #8c).
- [ ] (P0) (d) invalid `CAPY_MODE` → validation error (Story AC #8d).
- [ ] (P0) (e) action 1 mock sweep — no hang on receipt (Story AC #8e).
- [ ] (P1) Optional: caplog test for gfl_reality banner (t05) — not gate blocker.

### Где менять код
- `scripts/tests/unit/capybara/` — new file(s), e.g. `capy-mode.test.js`, extend `sweep-to-parent.test.js` if needed

### Out of scope
- Live network / real `capybara.env`
- Story gate artifact (t07)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
