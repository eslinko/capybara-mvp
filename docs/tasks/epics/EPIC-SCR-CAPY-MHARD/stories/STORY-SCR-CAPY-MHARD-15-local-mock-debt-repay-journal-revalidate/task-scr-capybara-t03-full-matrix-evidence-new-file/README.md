## Task workspace — `task-scr-capybara-t03-full-matrix-evidence-new-file`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** L
**Статус:** 🟢 Done · P3 `2026-12-21T11:05:42Z`
**Wave:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T t03 · AC-H15-03
**Scaffolded:** `2026-12-21T11:00:53Z`
---

## Task: evidence — full matrix E00–E71 new file

### Purpose
Full matrix E00–E71 on local mock is evidence. New evidence file. Historical MHARD-12 files are not rewritten (Scope · AC-H15-03).

### Code Facts
- Baseline execute evidence retained: [`mhard12-local-mock-mcp-e2e-execute-evidence.md`](../../../../../../../manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md) — **do not rewrite**
- Rerun after LPOST-14: [`mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`](../../../../../../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md) — **do not rewrite**

### AC/DoD
- [x] AC-H15-03: new matrix evidence; residual/`EDEBT_CORRUPT` ≠ Pass

### Where to change (execute)
- **New** `docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-*.md` only

### Verification
```bash
test -f docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md || echo "await execute"
rg "Live Pass|REQ-15 Accept" docs/manuals/evidence/mhard15-*.md && exit 1 || true
```