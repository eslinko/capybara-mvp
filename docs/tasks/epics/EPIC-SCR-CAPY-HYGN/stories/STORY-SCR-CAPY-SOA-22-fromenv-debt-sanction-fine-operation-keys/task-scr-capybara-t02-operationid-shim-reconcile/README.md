## Task workspace — `task-scr-capybara-t02-operationid-shim-reconcile`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live · shim + reconcile L956–958  
**Wave:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T12:59:43Z`  
---

## Task: implement — operationId on command + reconcile reads command

### Purpose
Backlog T t02 · command gets `operationId` from `CAPYBARA_DEBT_OPERATION_ID` via FromEnv; shim L63–66; `reconcile()` L956–958 uses `command.operationId || transportEnvText('CAPYBARA_DEBT_OPERATION_ID')`.

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) L63–66 shim without `CAPYBARA_DEBT_OPERATION_ID`
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L956–958 `reconcile` transport-only today · L74–76 command-only `_transportEnv = null`

### AC/DoD
- [x] Target AC: `reconcile` with harvested `operationId` does not fail required solely due to null `_transportEnv`
- [x] Scope: `reconcile()` reads `command.operationId`, not only `_transportEnv`
- [x] Invariant: command-only ctor keeps `_transportEnv = null`

### Where to change
- [`packages/core/src/soa/debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) shim L63–66
- [`packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L956–958

### Verification
```bash
cd capybara && npm test -- tests/unit/debt-repay.test.js
cd capybara && npm test -- --grep "SOA-22"
```