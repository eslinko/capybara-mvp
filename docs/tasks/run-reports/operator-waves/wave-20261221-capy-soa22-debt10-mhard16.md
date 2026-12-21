# Wave 2026-12-21 capy-soa22-debt10-mhard16

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-12-21T12:57:21Z`
- Updated: `2026-12-21T13:01:45Z`
- status: `running` · queue=3
- working plan: `.cursor/plans/OP-capybara-soa22-debt10-mhard16-20261221.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip pre-wave: `pkg-000215` Soft≠Live · `--verify` ok 6 paths Soft≠Live · `--check-dates` ok Soft≠Live
- Soft≠Live · hasUxPipeline false
- `$queueSpec` paste: SOA-22 then DEBT-10 then MHARD-16 Soft≠Live
- execute order: **SOA-22 → DEBT-10 → MHARD-16** Soft≠Live · INDEX matrix follow-on `SOA-22 ∥ DEBT-10 → MHARD-16` Soft≠Live
- operator body MHARD-12/13 re-entry: **OOS** this `$queueSpec` Soft≠Live
- pkg/pipeline SOA-22 · DEBT-10 · MHARD-16: **Absent** Soft≠Live → P1.3 Soft≠Live
- epics HYGN + DEBT + MHARD Present Soft≠Live → REUSE Soft≠Live
- Depends: SOA-17 Product Done Soft≠Live · DEBT-05 Done · MHARD-15 Product Done Soft≠Live
- local contour: supabase 55321/55322 open Soft≠Live · host :18080 health **200** Soft≠Live · UTC `2026-12-21T12:57:21Z` Soft≠Live
- leftover restore §2 counts (memberships 3 · posting 61 · allowance_line 352) dated 2026-12-19 Soft≠Live · live recount this wave Unknown Soft≠Live
- Bearer: operator confirm separately Soft≠Live · do not log Soft≠Live · prod Bearer OOS Soft≠Live
- dumps `/tmp` only Soft≠Live · prod/Railway not written Soft≠Live
- tip no flip MHARD-12/13 Soft≠Live · §Now stays REQ-08 Soft≠Live
- MHARD-12 backlog Status: product BLOCKED (E24) Soft≠Live · MHARD-13: Overall BLOCKED Soft≠Live

## Story queue

| # | story path | status | current phase | blocked_reason |
|---|------------|--------|---------------|----------------|
| 1 | `…/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md` | IN_PROGRESS | P4 | — |
| 2 | `…/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md` | QUEUED | — | — |
| 3 | `…/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md` | QUEUED | — | — |

## Per-story checklist

### 1 — SOA-22
- [x] P1.3a `.cursor/plans/p1_capy_soa22_scaffold_20261221T125816Z.plan.md` Soft≠Live · pipeline/pkg still Absent Soft≠Live
- [x] P1.3b pkg-000218 Soft≠Live · t01–t05 Present Soft≠Live · pointer pkg-000218 Soft≠Live · `--verify` ok 5 paths Soft≠Live · `--check-dates` ok Soft≠Live · §Now REQ-08 Soft≠Live
- [x] P2 `--verify` ok 5 paths Soft≠Live · window `capybara-cursor-build-window--STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md` Soft≠Live
- [x] P3 FromEnv DEBT_* + fallback Soft≠Live · operationId + reconcile Soft≠Live · OP mocha **9 passing** Soft≠Live · gate PASS unit Soft≠Live · backlog Status still Draft Soft≠Live
- [ ] P4 · [gaps P5–P7] · P8

### 2 — DEBT-10
- [ ] P1.3a · P1.3b · P2 · P3 · P4 · [gaps P5–P7] · P8

### 3 — MHARD-16
- [ ] P1.3a · P1.3b · P2 · P3 · P4 · [gaps P5–P7] · P8

## Handoff log

| UTC | story | phase | agent | artifact / note |
|-----|-------|-------|-------|-----------------|
| 2026-12-21T12:57:21Z | — | WAVE | OP | materialize Soft≠Live · tip pkg-000215 Soft≠Live · verify ok Soft≠Live · health 200 Soft≠Live · 55321/55322 open Soft≠Live · leftover MHARD-12/13 OOS Soft≠Live |
| 2026-12-21T12:58:16Z | SOA-22 | P1.3a | BLD | PLAN_DRAFT only Soft≠Live · `.cursor/plans/p1_capy_soa22_scaffold_20261221T125816Z.plan.md` Soft≠Live · mapping t01–t05 · pkg-000218 preview Soft≠Live · OP disk: pipeline Absent · pkg-000218 Absent · pointer pkg-000215 Soft≠Live |
| 2026-12-21T12:59:43Z | SOA-22 | P1.3b | BLD | pipeline t01–t05 Present Soft≠Live · pkg-000218 created_at 12:59:43Z Soft≠Live · pointer active Soft≠Live · gate OPEN Soft≠Live · FromEnv still SANCTION_/FINE_ L39–42 Soft≠Live · `--verify` ok 5 paths Soft≠Live · §Now REQ-08 Soft≠Live |
| 2026-12-21T13:01:45Z | SOA-22 | P2 | OP | `--verify` ok 5 paths pkg-000218 Soft≠Live · `--write-build-window --story-key STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys` ok Soft≠Live |
| 2026-12-21T13:05:34Z | SOA-22 | P3 | BLD+OP | FromEnv L54–58 DEBT_* + fallback Soft≠Live · reconcile L956–958 command.operationId Soft≠Live · `_transportEnv` null L76 Soft≠Live · OP mocha 9 passing Soft≠Live · gate PASS unit Soft≠Live · `--verify --check-dates` ok Soft≠Live · backlog Status still Draft Soft≠Live |

## Stop-rules

- verify FAIL → BLOCKED + next
- WAVE_STALLED_NO_DELTA → leave story, next
- P5_DISPOSITION_INCOMPLETE → re-P5
- SOA-22 or DEBT-10 execute Absent → MHARD-16 BLOCKED if entered without those executes
- halt only стоп|stop|pause|halt
- P8 local no-push unless operator ordered push
