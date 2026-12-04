## Task workspace — `task-scr-capybara-t02-journal-staging-commit-api`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope 4 · AC pair / amount=0  
---

## Task: implement — staging → commit journal API

### Цель
API staging→commit: писать `activity_validated` (+ `payout` если amount>0) только после успеха transfer (или amount=0 → commit только validation). Оба события с одним `submission_id`.

### Факты из кода
1. Typed append commits immediately today: `appendTypedLedgerEntry` → `fs.appendFile`.
2. Log dirs: `DEFAULT_LOG_DIR` + mock via `resolveLogDirForMode` in `ndjsonLogReader.js`.
3. Concept L13 staging/commit.

### AC/DoD
- [x] (P0) Commit pair shares identical `submission_id` (ready for mock AC).
- [x] (P0) amount=0 / skip payout → commit exactly one `activity_validated` line.
- [x] (P0) Staging not visible in journal file until commit.

### Где менять код
- `capybara/packages/core/src/daily-payments/` (staging helper + writer)

### Out of scope
- Rollback path details owned by t03; Action 4 CLI

### Проверка
```bash
cd capybara && npm test -- --grep 'activity_validated|staging|submission_id'
```
