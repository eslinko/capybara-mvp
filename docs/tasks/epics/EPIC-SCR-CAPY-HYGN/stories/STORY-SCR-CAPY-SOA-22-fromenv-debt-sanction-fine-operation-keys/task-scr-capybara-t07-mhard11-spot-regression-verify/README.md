## Task workspace — `task-scr-capybara-t07-mhard11-spot-regression-verify`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:10:09Z`  
**Wave:** `pkg-000219-20261221-capy-soa-22-p5-gap` (satellite · **active tip** `pkg-000218`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit F-COV-01 · [`p5-soa22-gap-decision-20261221.md`](../../../../../../run-reports/p5-soa22-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:08:19Z`  
---

## Task: verify — MHARD-11 spot regression (t04 coverage)

### Purpose
Close **F-COV-01**: t04 claimed MHARD-11 alignment without recorded `mhard11-*` mocha spot run. Run spot test file; record honest pass/fail/skip in t04 acceptance-verification — **no** invent Pass if unrelated failures exist.

### Code Facts
- t04 scope: [`../task-scr-capybara-t04-command-only-mutate-regression/README.md`](../task-scr-capybara-t04-command-only-mutate-regression/README.md)
- MHARD-11 dual DEBT keys L177–178: [`mhard11-host-fs-limits-catalog-regression-soft.test.js`](../../../../../../../../tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js)
- SOA-22 suite does **not** replace full MHARD-11 run (P4 partial **F-COV-01**)

### AC/DoD
- [x] F-COV-01: spot mocha — **6** pass · **1** pending · **1** fail (t01 Chai harness; honest record)
- [x] t04 acceptance-verification references spot result
- [x] **≠** invent MHARD-11 full Pass

### Where to change (execute — P6 only)
- [`acceptance-verification-task-scr-capybara-t04-command-only-mutate-regression.md`](../task-scr-capybara-t04-command-only-mutate-regression/acceptance-verification-task-scr-capybara-t04-command-only-mutate-regression.md)
- optional note in t04 README Verification section

### Verification
```bash
cd capybara && npx mocha tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js
cd capybara && npx mocha tests/unit/soa22-fromenv-debt-keys-soft.test.js
```