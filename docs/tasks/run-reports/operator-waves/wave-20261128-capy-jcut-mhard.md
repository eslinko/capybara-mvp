# Wave 2026-11-28 capy-jcut-mhard

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-11-28T09:35:38Z`
- Updated: `2026-12-01T13:54:18Z`
- working plan: `.cursor/plans/OP-capybara-jcut-mhard-20261128.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip pre-wave: pointer `pkg-000112` · yaml `pkg-000113` Present
- tip Active end: `pkg-000121` (MHARD-04 Soft Residual)
- status: **queue_exhausted**

## Story queue

| # | story | status | notes |
|---|-------|--------|-------|
| 1 | JCUT-01 | DONE Soft | P4 OPEN=0 · Soft residual · audit Present |
| 2 | JCUT-02 | DONE Soft | P4 OPEN=0 · Soft residual · audit Present |
| 3 | JCUT-03 | DONE Soft | P4 OPEN=0 · Soft residual · audit Present |
| 4 | JCUT-04 | DONE Soft | P4 OPEN=0 · Soft residual · audit Present |
| 5 | JCUT-05 | Soft Residual | Live Pass Absent Soft · audit Present |
| 6 | MHARD-01 | DONE Soft | NEW epic · P4 OPEN=0 · audit Present |
| 7 | MHARD-02 | DONE Soft | P4 OPEN=0 · audit Present |
| 8 | MHARD-03 | DONE Soft | P4 OPEN=0 · audit Present |
| 9 | MHARD-04 | Soft Residual | P4 OPEN invent=0 · Live Pass Absent Soft · P8 docs `31835c5` |

## Counts (facts)

- **DONE Soft:** 7 (JCUT-01..04 · MHARD-01..03)
- **Soft Residual:** 2 (JCUT-05 · MHARD-04)
- **BLOCKED:** 0
- **remaining:** 0

## Handoff log (tail)

| UTC | story | phase | note |
|-----|-------|-------|------|
| 2026-11-28T09:35:38Z | — | bootstrap | plan/process/session/wave; queue=9 |
| 2026-11-28→29 | JCUT-01..05 · MHARD-01..03 | P1.3→P8 | Soft Done / Soft Residual overnight |
| 2026-11-29T13:34:42Z | MHARD-04 | P3 | Soft Residual · tip pkg-000121 |
| 2026-12-01T13:50:00Z | — | VAL respawn | id live in session.yaml |
| 2026-12-01T13:52:00Z | MHARD-04 | P4 | OPEN invent=0 · audit `…-2026-12-01.md` |
| 2026-12-01T13:54:00Z | MHARD-04 | P8 | docs `31835c5` · no push · queue exhausted |

## Stop-rules

- halt only: `стоп` \| `stop` \| `pause` \| `halt`
- P8 local, no push unless operator ordered
