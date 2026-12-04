## Task workspace — `task-scr-capybara-t03-action2-warn-wording`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t03  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: Action 2 WARN wording

### Цель
Согласовать с Q5=A.

### Interview lock
Q5=A. Action 2 text must not require the Polygonscan brand. A block-scan WARN is allowed.

### Code Facts
- `USER-MANUAL.md` L62 says the key is for Etherscan/Polygonscan and that without it the scan is slow.
- Product no-key line is `Indexer API key не задан — сверка через полный скан RPC (медленно)`.

### AC/DoD
- [x] Описание action 2 без Polygon-only branding
- [x] WARN на blockscan допустим

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Changing `reconcileEngine.js` or `DailyPaymentsAction.js`

### Проверка
Read the action 2 paragraph. It does not require the word Polygonscan.
