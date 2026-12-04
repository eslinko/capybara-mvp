## Task workspace — `task-scr-capybara-t04-env-example`

- Story: [`../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`](../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
- Prerequisite: t01 names

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-01 · t04  
**Scaffolded:** 2026-10-20T11:36:35Z  
**Closed:** 2026-10-20T11:39:35Z  
---

## Task: .env.example

### Цель
Комментарий режимов + риск journal.

### Interview lock
Q1=A. Document that the default without a key uses the journal, and that a forgotten key will not see transfers made outside the CLI. No secret and no live RPC host.

### Code Facts
- `capybara/.env.example` documents `SCANNER_API_KEY` and does not mention `CAPY_RECONCILE`.
- Modes to name: `auto` (default), `journal`, `blockscan`, `indexer`.
- State the risk: journal-trust trusts the NDJSON log and skips the slow chain scan.

### AC/DoD
- [x] `.env.example` документирует режимы + риск journal

### Где менять
- `capybara/.env.example` (comment only)

### Out of scope
- USER-MANUAL (REC-04)
- Текст WARN (REC-03)
- A real private key

### Проверка
Read the new comment. Confirm the four mode names and the journal risk are present.
