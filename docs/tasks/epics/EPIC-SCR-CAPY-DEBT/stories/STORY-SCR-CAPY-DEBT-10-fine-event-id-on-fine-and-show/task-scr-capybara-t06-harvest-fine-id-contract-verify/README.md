## Task workspace — `task-scr-capybara-t06-harvest-fine-id-contract-verify`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:25:18Z`  
**Wave:** `pkg-000221-20261221-capy-debt-10-p5-gap` (satellite · **active tip** `pkg-000220`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit F-COV-01 · [`p5-debt10-gap-decision-20261221.md`](../../../../../../run-reports/p5-debt10-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:23:17Z`  
---

## Task: tests — `harvestFineId` contract with fine + show payloads

### Purpose
Close **F-COV-01**: t03 simulates `fineId || ''` · **≠** call `harvestFineId` from [`mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) L221–233. Add unit/fixture asserting `fineRes.fineId` is harvested first; optional export of `harvestFineId` for test — **do not** change runner behavior if payload already has `fineId`.

### Code Facts
- t03 partial: [`debt10-fine-event-id-soft.test.js`](../../../../../../../../tests/unit/debt10-fine-event-id-soft.test.js) case 3
- Runtime contract Pass (P4): `fineRes?.fineId` first L225 · `deepFind(showRes,'fineId')` hits `activeFines[]`
- **≠** E35 matrix (MHARD-16) · SQL harvest forbidden · dummy UUID forbidden

### AC/DoD
- [x] F-COV-01: unit invokes `harvestFineId` with fine/show payloads
- [x] t03 acceptance-verification references contract test
- [x] **≠** invent full matrix Pass

### Where to change (execute — P6 only)
- `capybara/tests/unit/debt10-fine-event-id-soft.test.js` and/or export from `scripts/mhard12-matrix-e2e.js`
- [`acceptance-verification-task-scr-capybara-t03-unit-harvest-payload-shape.md`](../task-scr-capybara-t03-unit-harvest-payload-shape/acceptance-verification-task-scr-capybara-t03-unit-harvest-payload-shape.md)

### Verification
```bash
cd capybara && npx mocha tests/unit/debt10-fine-event-id-soft.test.js
```