## Task workspace — `task-scr-capybara-t02-user-manual-reconcile`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Prerequisite: REC-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog REC-04 · t02  
**Scaffolded:** 2026-10-20T12:00:44Z  
**Closed:** 2026-10-20T12:03:34Z  
---

## Task: USER-MANUAL reconcile section

### Цель
Режимы + риск + founder ask blurb.

### Interview lock
Q1=A: no key → journal. Q4=A: WARN only.

### Code Facts
- Action 2 in `docs/manuals/USER-MANUAL.md` still says a missing key logs `Indexer API key не задан` and then block-scans. That sentence is stale.
- Live journal WARN: `сверка по журналу (цепь не сканировалась; риск ручных tx на операторе)`.
- Name `auto|journal|indexer|blockscan`. No key → journal. Do not claim a key is ignored when `CAPY_RECONCILE=blockscan`. Add a short ask for an Etherscan-compatible tokentx API. No secret and no invented RPC host. Do not edit the unstaged leftover action-2 command line.

### AC/DoD
- [x] USER-MANUAL describes journal-trust and the risk
- [x] No secrets
- [x] Stale no-key block-scan sentence is replaced

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Live CI against DogeOS
- Implementing Blockscout driver

### Проверка
Doc review. No secret strings.
