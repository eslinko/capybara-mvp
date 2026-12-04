## Task workspace — `task-scr-capybara-t02-derive-effective-source`

- Story: [`../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`](../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-01 · t02  
**Scaffolded:** 2026-10-20T11:36:35Z  
**Closed:** 2026-10-20T11:39:35Z  
---

## Task: Derive effective source

### Цель
Q1/Q3=A: no key→journal; key→indexer; force blockscan.

### Interview lock
Q1=A, Q2=A, Q3=A. Journal does not replace a present API key. `CAPY_RECONCILE=blockscan` forces blockscan even when a key is set.

### Code Facts
- `resolveScannerApiKey` reads `SCANNER_API_KEY` first, else `POLYGONSCAN_API_KEY`.
- A key means that resolver returns a non-empty value. Alias-only still counts.
- Order: `blockscan` if mode is `blockscan`; else `indexer` if a key exists; else `journal`.
- `auto`, `journal`, and `indexer` all follow that key rule. Do not read NDJSON here.

### AC/DoD
- [x] Default без ключа → journal; с ключом → indexer; `=blockscan` → blockscan

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Логика чтения NDJSON (REC-02)
- Текст WARN (REC-03)
- `reconcileEngine.js`

### Проверка
Unit matrix in t05.
