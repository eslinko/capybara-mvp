## Task workspace — `task-scr-capybara-t05-health-check-mode-banner`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t02 (`config.mode` on router)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Scope §Видимость режима; Story AC #4, #7  
---

## Task: implement — health check mode output and gfl_reality warning banner

### Цель
Action 0 возвращает/логирует текущий `mode`. Перед write-действиями (action 1+) при `gfl_reality` — заметный warning-баннер «боевой режим».

### Почему это важно
Родитель должен видеть, что предохранитель снят, до реального перевода.

### Факты из кода
1. Health check без mode: [`scripts/lib/capybara/actions/index.js:22-31`](../../../../../../../lib/capybara/actions/index.js).
2. Action 1 entry: [`scripts/lib/capybara/actions/index.js:34-39`](../../../../../../../lib/capybara/actions/index.js).

### Gap / Проблема
Нет visibility режима в action 0; нет баннера перед write.

### AC/DoD
- [ ] (P0) `action0HealthCheck` result includes `mode` from `config` (Story AC #7).
- [ ] (P0) `gfl_reality` + action 1 → warning banner in logs before sweep (Story AC #4).
- [ ] (P1) Banner helper reusable for future write actions (CAPY-02 send).
- [ ] (P2) Optional caplog test for banner — not gate blocker (deferred to t06 optional).

### Где менять код
- `scripts/lib/capybara/actions/index.js`

### Out of scope
- Transfer mock logic (t03)
- Offline tests (t06) except optional banner test

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n 'mode\|gfl_reality\|боев' scripts/lib/capybara/actions/index.js
```
