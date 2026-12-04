## Task workspace — `task-scr-capybara-t03-journal-rollback-on-transfer-fail`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope 5 · AC rollback  
---

## Task: implement — rollback when transfer fails

### Цель
При ошибке transfer staging не попадает в боевой/mock journal: **0** новых committed lines.

### Факты из кода
1. Concept L13: fail transfer → rollback staging.
2. Story Вне scope: use existing/mock transfer helper — do not implement full on-chain transfer here.
3. Journal path SSOT: `capybara/logs/capybara/` (+ mock/).

### AC/DoD
- [x] (P0) Simulated transfer failure → 0 new committed journal lines.
- [x] (P0) Successful path still commits via t02 API.

### Где менять код
- staging/commit module from t02; tests may inject failing transfer stub

### Out of scope
- Real chain transfer; Action 4 wiring

### Проверка
```bash
cd capybara && npm test -- --grep 'rollback'
```
