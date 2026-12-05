# P4 Audit — STORY-SCR-CAPY-JNORM-04 (legacy payload dual-read retire)

- **Тип:** hard audit Soft≠Live · analysis.mdc
- **Дата:** 2026-12-05
- **builder_project:** capybara
- **AC:** AC-N08 · FR-N06
- **Pkg tip:** pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire
- **Run-summary:** docs/tasks/run-reports/run-summary-20261205-0943-capy-jnorm-04-legacy-payload-dual-read-retire.md Soft Done Soft≠Live Soft · 4 Soft unit Soft · 2026-12-05T09:43:18Z Soft
- Soft≠Live Soft: DROP timing Unknown Soft + Live Pass Absent Soft = Residual OK Soft · ≠ invent Crit/High Soft

## Scope
Dual-READ prefer columns Soft; forbid dual-WRITE forever Soft; end-condition doc Soft; DROP Unknown Soft. OOS invent DROP/Live Pass Soft.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| Prefer columns Soft | packages/core/src/journals/dualReadPreferColumns.js | Pass Soft |
| No dual-write forever Soft | assertNoDualWriteForever Soft · EDUAL_WRITE_FOREVER_FORBIDDEN Soft | Pass Soft |
| End-condition doc Soft | docs/architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md | Pass Soft |
| Soft unit Soft 4 Soft | tests/unit/jnorm04-legacy-payload-dual-read-retire.test.js | Pass Soft Soft≠Live Soft |
| Live/DROP Soft | Absent Soft / Unknown Soft | Residual OK Soft |
| Gate Soft | story-acceptance-gate still Pending Soft Soft≠Live Soft Date 2026-12-05T09:39:06Z Soft | Fail Soft F-DOC Soft |

OPEN invent Soft code Soft = 0 Soft.
OPEN F-DOC Soft Med Soft = 1 Soft (gate Pending Soft).

**Verdict: Soft PASS Soft≠Live Soft** with F-DOC OPEN Soft.

## Findings counts
Crit 0 · High 0 · Med 1 · Low 0 · Info 0

### F-DOC-01 Soft (Med Soft)
Gate file still Pending Soft while Soft code/tests/run-summary Soft Done Soft Present Soft.

### Residual
DROP Unknown Soft · Live → JNORM-05 Soft.

**Next:** P5 Soft.
