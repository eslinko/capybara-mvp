## Task workspace — `task-scr-capybara-t04-projection-remainder`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t04  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: Projection remainder

### Цель
После issue остаток равен сумме issue. После settle или forgive остаток 0. Голый intent или pending остаток не закрывает.

### Code Facts
- Частичного settle в v1 нет: settle закрывает весь открытый остаток одного `advance_id`.
- Считать из событий журнала. Не дублировать формулу Debt.

### AC/DoD
- [x] Unit: issue → open remainder; settle/forgive events → 0 (foundation AC-01/07)

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- CLI summary/show. Перевод токена.

### Проверка
Три случая: issue открыт; intent/pending всё ещё открыт; settle и forgive дают 0.
