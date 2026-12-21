## Task workspace — `task-scr-capybara-t08-matrix-e32-e40-preconditions`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** M
**Статус:** 🟢 Done · P6 re-run `2026-12-21T11:14:31Z`
**Wave:** `pkg-000216-20261221-capy-mhard-15-p5-gap` (satellite · **active tip** `pkg-000215`)
**Skill declared:** javascript-pro
**Decision Ref:** P4 audit F-SCOPE-01 · [`p5-mhard15-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard15-gap-decision-20261221.md)
**Scaffolded:** `2026-12-21T11:11:35Z`
---

## Task: fix — matrix E32–E40 preconditions (run or honest FAIL)

### Purpose
Scope lock: E32–E40 must **run or honest FAIL** with host code — not silent **skip** treated as Pass. P3 recorded **skip** E35/E37/E40 (`no fineId` · `no sanctionId` · E40 label). Extend local runner preconditions or seed ids so rows execute or fail honestly; append/re-run **MHARD-15 evidence only** on local `127.0.0.1:18080` / `55322`. **≠** weaken fail-closed · **≠** prod.

### Code Facts
- Execute entry: `capybara/scripts/mhard15-execute-local-revalidate.js`
- Matrix: `capybara/scripts/mhard12-matrix-e2e.js` (`runFullMatrix`)
- P3 dump: `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` — E35/E37/E40 **skip** (audit F-SCOPE-01)
- Evidence SSOT: `capybara/docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md` — **do not** overwrite MHARD-12 historical files

### AC/DoD
- [x] F-SCOPE-01: E32–E40 **9/9** pass/fail · skip in band **0** @ `11:14:31Z`
- [x] Skip ≠ Pass labeled in evidence
- [x] Local re-run only · no dual-auth **values** in logs
- [x] **≠** flip MHARD-12/13 Status

### Where to change (execute — P6 only)
- `capybara/scripts/mhard15-execute-local-revalidate.js` · `capybara/scripts/mhard12-matrix-e2e.js` as needed
- Append MHARD-15 evidence section · `/tmp` dump not committed

### Verification
```bash
cd capybara && CAPYBARA_ENV_PATH=.env.local-e2e node scripts/mhard15-execute-local-revalidate.js
# inspect evidence E32–E40 rows + /tmp dump
```