## Task workspace — `task-scr-capybara-t03-idempotent-id-hash`

- Story: [`../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:01:45Z  
**Wave:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-03 · `task-scr-capybara-t03-idempotent-id-hash`  
**Scaffolded:** 2026-11-28T09:57:11Z  
---

## Task: implement — Idempotent id hash Soft

### Цель
Idempotent ids: `event_id` if Present; else key-field hash by type + wallet + mode; JSON-hash fallback Soft (Q3·U1).

### Code Facts
- Soft Present `packages/core/src/journals/importJournalId.js` · `resolveIdempotentJournalId` Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] AC-J01 idempotent Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/importJournalId.js` Soft

### Out of scope
- invent Bearer durable

### Проверка
Soft idempotent ids Soft≠Live · jcut03 t03 · npm 660
