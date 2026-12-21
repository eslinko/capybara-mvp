## Task workspace — `task-scr-capybara-t01-fromenv-debt-keys-fallback`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live · `debtLedgerCommand.js` FromEnv DEBT_* + fallback  
**Wave:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T12:59:43Z`  
---

## Task: implement — FromEnv DEBT_* keys + legacy fallback

### Purpose
Backlog T t01 · typedef `operationId` · `debtLedgerCommandFromEnv` maps `CAPYBARA_DEBT_SANCTION_TYPE` / `CAPYBARA_DEBT_DATES` / `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID` with fallback to legacy SANCTION_/FINE_ keys when DEBT_ empty.

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) L10–24 (no `operationId`) · L39–42 SANCTION-only reads
- **Present:** [`../../../../../../../../host/mcp/toolRegistry.js`](../../../../../../../../host/mcp/toolRegistry.js) L345–350 DEBT_ keys on MCP path

### AC/DoD
- [x] Target AC: IsolatedEnv `CAPYBARA_DEBT_SANCTION_TYPE=gadget` → non-empty `command.sanctionType`
- [x] Target AC: DEBT fine/sanction id keys populate command fields
- [x] Target AC: legacy `CAPYBARA_SANCTION_TYPE` path still works when DEBT_ unset
- [x] Scope: FromEnv-only mapper; command-first invariant

### Where to change
- [`packages/core/src/soa/debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) L10–45

### Verification
```bash
cd capybara && npm test -- --grep "SOA-22"
cd capybara && npm test -- tests/unit/debt-repay.test.js
```