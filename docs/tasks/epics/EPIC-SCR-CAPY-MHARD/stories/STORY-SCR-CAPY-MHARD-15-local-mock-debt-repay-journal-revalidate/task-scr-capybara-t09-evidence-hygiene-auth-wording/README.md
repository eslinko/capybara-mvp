## Task workspace — `task-scr-capybara-t09-evidence-hygiene-auth-wording`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P2
**Сложность:** S
**Статус:** 🟢 Done · P6 `2026-12-21T11:14:31Z`
**Wave:** `pkg-000216-20261221-capy-mhard-15-p5-gap` (satellite · **active tip** `pkg-000215`)
**Skill declared:** javascript-pro
**Decision Ref:** P4 audit F-REG-01 · F-EVID-01 · [`p5-mhard15-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard15-gap-decision-20261221.md)
**Scaffolded:** `2026-12-21T11:11:35Z`
---

## Task: docs — evidence hygiene · dual-auth wording

### Purpose
- **F-REG-01:** `mhard12-local-mock-mcp-e2e-execute-evidence.md` working-tree dirty (+MHARD-14 probe); MHARD-15 script does **not** write MHARD-12 files — revert or isolate append honestly (preserve «not rewritten by MHARD-15» claim).
- **F-EVID-01:** MHARD-15 evidence table: replace **Bearer** lexicon with dual-auth/token wording; **no token values** in file or logs.

### Code Facts
- P4 `git diff` execute-evidence dirty; rerun-after-lpost14 **clean** (audit L28–29)
- MHARD-15 evidence L13–14 · E71 note: word «Bearer» present; values redacted
- Paths: `capybara/docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md` · `mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`

### AC/DoD
- [x] F-REG-01: MHARD-15 did not rewrite MHARD-12 files · dirty execute-evidence documented (MHARD-14 leftover · not reverted)
- [x] F-EVID-01: dual-auth lexicon in MHARD-15 evidence · no secrets
- [x] **≠** rewrite historical MHARD-12 matrix evidence via MHARD-15 runner

### Where to change (execute — P6 only)
- Evidence files above · optional git hygiene only for MHARD-12 execute-evidence

### Verification
```bash
cd capybara && git diff --stat docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md
rg -i "bearer" docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md || true
```