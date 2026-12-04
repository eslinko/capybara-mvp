## Task workspace — `task-scr-capybara-t03-architecture-journal-source`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog REC-04 · t03  
**Scaffolded:** 2026-10-20T12:00:44Z  
**Closed:** 2026-10-20T12:03:34Z  
---

## Task: ARCHITECTURE journal source

### Цель
Три источника actual: indexer, journal, blockscan.

### Interview lock
Q0–Q3=A. Do not retune the engine.

### Code Facts
- `docs/ARCHITECTURE.md` decisions table, the indexer row, still says a missing key uses a full block-scan.
- Add `journal` as the third source and point at `reconcileEngine.js` and `ndjsonLogReader.js`. Leave the other `../../packages` rows alone.

### AC/DoD
- [x] The decisions table names indexer, journal, and blockscan
- [x] The stale no-key block-scan sentence in that row is updated
- [x] Neighboring rows stay

### Где менять
- `capybara/docs/ARCHITECTURE.md`

### Out of scope
- Live CI against DogeOS
- Implementing Blockscout driver

### Проверка
Doc review. No secrets.
