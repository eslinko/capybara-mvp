## Task workspace — `task-scr-capybara-t04-command-only-mutate-regression`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live · command-only reconcile unit · MHARD-11 path unchanged  
**Wave:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T12:59:43Z`  
---

## Task: verify — command-only mutate path + MHARD-11 dual keys

### Purpose
Backlog T t03 / plan t04 · `executeDebtAdvanceMutateFromEnv` command-only L122–126; MHARD-11 dual DEBT_/legacy keys L177–178; assert `_transportEnv` stays null on command-only.

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js`](../../../../../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js) L122–126
- **Present:** [`../../../../../../../../tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js`](../../../../../../../../tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js) L177–178

### AC/DoD
- [x] Target AC: `_transportEnv` null on command-only path after mutate FromEnv with DEBT_ keys
- [x] Target AC: callers using `CAPYBARA_SANCTION_TYPE` still pass
- [x] MHARD-11 limits fail-closed unchanged (no product change to limits test harness)

### Where to change
- [`packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js`](../../../../../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js) (verify only unless gap found at execute)
- [`tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js`](../../../../../../../../tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js) alignment if needed

### Verification
```bash
cd capybara && npm test -- tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js
cd capybara && npm test -- --grep "SOA-22"
```