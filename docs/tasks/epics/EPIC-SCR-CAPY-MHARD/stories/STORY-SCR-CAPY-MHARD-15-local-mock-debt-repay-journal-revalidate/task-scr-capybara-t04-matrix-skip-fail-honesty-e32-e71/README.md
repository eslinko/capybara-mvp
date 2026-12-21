## Task workspace — `task-scr-capybara-t04-matrix-skip-fail-honesty-e32-e71`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** M
**Статус:** 🟢 Done · P3 `2026-12-21T11:05:42Z`
**Wave:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T t04 · AC-H15-03
**Scaffolded:** `2026-12-21T11:00:53Z`
---

## Task: verify — matrix skip/fail honesty E32–E71

### Purpose
Skip E32–E40 must either run or honest FAIL with host code. E41/E71 runner skip is not Pass (Scope · Nested T t04).

### Code Facts
- Rerun skip rows: [`mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`](../../../../../../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md) L64–73 · L83 · L96 skip ≠ product Pass

### AC/DoD
- [x] AC-H15-03: E32–E40 run or honest FAIL; E41/E71 runner skip **≠** Pass (evidence in mhard15 file)

### Where to change (execute)
- Parse new matrix log · cross-check evidence § skip rows · **no** rewrite MHARD-12 historical files

### Verification
```bash
rg "skip" docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md
```