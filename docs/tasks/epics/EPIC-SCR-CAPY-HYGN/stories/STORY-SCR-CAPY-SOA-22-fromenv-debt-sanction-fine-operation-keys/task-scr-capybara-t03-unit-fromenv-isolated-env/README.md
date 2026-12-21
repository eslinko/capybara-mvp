## Task workspace — `task-scr-capybara-t03-unit-fromenv-isolated-env`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live · `soa22-fromenv-debt-keys-soft.test.js`  
**Wave:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T12:59:43Z`  
---

## Task: tests — unit FromEnv isolated env DEBT_* → command

### Purpose
Plan t03 · unit coverage: IsolatedEnv with `CAPYBARA_DEBT_*` keys asserts command field population; trace Target AC 1–2.

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) `debtLedgerCommandFromEnv`
- **Reference:** [`../../../../../../../../tests/unit/debt-repay.test.js`](../../../../../../../../tests/unit/debt-repay.test.js) L210 env-ctor `CAPYBARA_DEBT_OPERATION_ID` pattern

### AC/DoD
- [x] Target AC: `CAPYBARA_DEBT_SANCTION_TYPE=gadget` + dates → `sanctionType` / dates on command
- [x] Target AC: `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID` / `CAPYBARA_DEBT_OPERATION_ID` on command
- [x] Tests tagged/grep-friendly `SOA-22` Soft≠Live · **9** cases

### Where to change
- New or extend unit under [`tests/unit/`](../../../../../../../../tests/unit/) (grep `debtLedgerCommandFromEnv`)

### Verification
```bash
cd capybara && npm test -- --grep "SOA-22"
```