## Task workspace — `task-scr-capybara-t03-cascade-resolve`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: t02 loader

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope cascade+override; AC cascade unit · concept L11/§4  
---

## Task: implement — metric/payout cascade resolve

### Цель
Резолв metric/payout rules с cascade + override: template → subtype → type → system (subtype перебивает system).

### Почему это важно
Единый контракт правил без копипасты шкал на каждом вызове; AC unit cascade.

### Факты из кода
1. Cascade order зафиксирован в backlog Scope и concept §4.
2. Loader (t02) ещё не экспортирует resolve API (gap до P3).
3. Env config path не содержит cascade: `packages/core/src/config/`.

### Gap / Проблема
Нет функции resolve с override по уровням дерева каталога.

### AC/DoD
- [x] (P0) Resolve metric rule: subtype overrides system (Story AC cascade — impl ready for t05).
- [x] (P0) Resolve payout rule с тем же cascade порядком.
- [x] (P1) API принимает коды system/type/subtype/templateId.

### Где менять код
- `capybara/packages/core/src/family-catalog/` (resolve module)

### Out of scope
- `score_digit_scale` amount math (t04); mocha file (t05); CLI action 4

### Проверка
```bash
cd capybara && npm test -- --grep 'cascade'
# after t05 tests land; until then node REPL / temporary assert in P3
```
