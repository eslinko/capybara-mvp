# Wave 2026-12-21 capy-soa22-debt10-mhard16

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-12-21T12:57:21Z`
- Updated: `2026-12-21T13:28:12Z`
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
| 1 | `…/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md` | DONE Soft≠Live | P8 | P7 PASS Soft≠Live · commits 9f29308/a879cfe/de80b96 Soft≠Live · no push Soft≠Live · ahead 26 Soft≠Live · ≠ lifecycle DONE Soft≠Live |
| 2 | `…/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md` | IN_PROGRESS | P5 r2 | P7 r1 strict FAIL F-DOC-05 OPEN Low Soft≠Live |
| 3 | `…/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md` | QUEUED | — | — |

## Per-story checklist

### 1 — SOA-22
- [x] P1.3a `.cursor/plans/p1_capy_soa22_scaffold_20261221T125816Z.plan.md` Soft≠Live · pipeline/pkg still Absent Soft≠Live
- [x] P1.3b pkg-000218 Soft≠Live · t01–t05 Present Soft≠Live · pointer pkg-000218 Soft≠Live · `--verify` ok 5 paths Soft≠Live · `--check-dates` ok Soft≠Live · §Now REQ-08 Soft≠Live
- [x] P2 `--verify` ok 5 paths Soft≠Live · window `capybara-cursor-build-window--STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md` Soft≠Live
- [x] P3 FromEnv DEBT_* + fallback Soft≠Live · operationId + reconcile Soft≠Live · OP mocha **9 passing** Soft≠Live · gate PASS unit Soft≠Live · backlog Status still Draft Soft≠Live
- [x] P4 audit PASS Soft≠Live · F-DOC-01/02/03 · F-COV-01 · F-INFO-01 Soft≠Live
- [x] P5a · P5b t06/t07 scaffold Soft≠Live · pkg-000219 activation none Soft≠Live · pointer pkg-000218 Soft≠Live
- [x] P6 t06/t07 Done Soft≠Live · OP mocha SOA-22 9 passing Soft≠Live · MHARD-11 spot 6/1/1 Soft≠Live
- [x] P7 PASS Soft≠Live · OPEN 0 Soft≠Live
- [x] P8 no-push · 9f29308/a879cfe/de80b96 Soft≠Live · DONE Soft≠Live

### 2 — DEBT-10
- [x] P1.3a `.cursor/plans/p1_capy_debt10_scaffold_20261221T131528Z.plan.md` Soft≠Live · OP disk: pipeline Absent · pkg-000220 Absent · pointer pkg-000218 Soft≠Live
- [x] P1.3b pkg-000220 Soft≠Live · t01–t04 Present Soft≠Live · pointer pkg-000220 Soft≠Live · `--verify` ok 4 paths Soft≠Live · `--check-dates` ok Soft≠Live · gate OPEN Soft≠Live · fine() L688–697 still without fineId Soft≠Live · §Now REQ-08 Soft≠Live
- [x] P2 `--verify` ok 4 paths Soft≠Live · window `capybara-cursor-build-window--STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md` Soft≠Live
- [x] P3 `fineId` L695 Soft≠Live · `activeFines` L218 Soft≠Live · OP mocha **4 passing** Soft≠Live · gate PASS unit Soft≠Live · backlog Product Done Soft≠Live · runner harvest L221–233 Soft≠Live
- [x] P4 audit PASS Soft≠Live · F-DOC-02/03/04 · F-COV-01 · F-INFO-01 Soft≠Live
- [x] P5a · P5b t05/t06 scaffold Soft≠Live · pkg-000221 activation none Soft≠Live · pointer pkg-000220 Soft≠Live
- [x] P6 t05/t06 Done Soft≠Live · OP mocha 4 passing Soft≠Live · harvestFineId exported Soft≠Live
- [x] P7 r1 `capybara-debt-10-fine-event-id-on-fine-and-show-p7-reaudit-r1.md` Soft≠Live · disposition PASS Soft≠Live · strict FAIL F-DOC-05 OPEN Low Soft≠Live · pipeline Technical solution L49 «wire Absent until execute» Soft≠Live
- [ ] P5 r2 · P6 r2 · P7 r2 · P8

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
| 2026-12-21T13:06:00Z | SOA-22 | P4 | VAL | audit Present Soft≠Live · PASS Soft≠Live · Med+ OPEN 0 Soft≠Live · F-DOC-01/02/03 · F-COV-01 · F-INFO-01 Soft≠Live |
| 2026-12-21T13:07:17Z | SOA-22 | P5a | BLD | PLAN_DRAFT `p5_capy_soa22_gap_20261221T130717Z.plan.md` Soft≠Live · overnight GATE auto-approve Soft≠Live |
| 2026-12-21T13:08:19Z | SOA-22 | P5b | BLD | t06/t07 README Present Soft≠Live · pkg-000219 activation none Soft≠Live · run_mode capysoa22_dec21_p5_gap Soft≠Live · pointer pkg-000218 Soft≠Live |
| 2026-12-21T13:11:19Z | SOA-22 | P6 | BLD+OP | t06/t07 Done Soft≠Live · backlog Product Done Soft≠Live · OP mocha 9 passing Soft≠Live · MHARD-11 6/1/1 Soft≠Live · pkg-000218 Soft≠Live |
| 2026-12-21T13:11:40Z | SOA-22 | P7 | VAL | reaudit Present Soft≠Live · PASS Soft≠Live · OPEN 0 Soft≠Live |
| 2026-12-21T13:14:47Z | SOA-22 | P8 | BLD+OP | commits 9f29308/a879cfe/de80b96 Soft≠Live · no push Soft≠Live · ahead 26 Soft≠Live · DONE Soft≠Live · fine() still without fineId Soft≠Live |
| 2026-12-21T13:15:28Z | DEBT-10 | P1.3a | BLD | PLAN_DRAFT only Soft≠Live · `.cursor/plans/p1_capy_debt10_scaffold_20261221T131528Z.plan.md` Soft≠Live · mapping t01–t04 · pkg-000220 preview Soft≠Live · OP disk: pipeline Absent · pkg-000220 Absent · pointer pkg-000218 Soft≠Live · overnight GATE auto-approve Soft≠Live |
| 2026-12-21T13:16:28Z | DEBT-10 | P1.3b | BLD | pipeline t01–t04 Present Soft≠Live · pkg-000220 created_at 13:16:28Z Soft≠Live · pointer active Soft≠Live · gate OPEN Soft≠Live · fine() still without fineId Soft≠Live · `--verify` ok 4 paths Soft≠Live · §Now REQ-08 Soft≠Live |
| 2026-12-21T13:18:15Z | DEBT-10 | P2 | OP | `--verify` ok 4 paths pkg-000220 Soft≠Live · `--write-build-window --story-key STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show` ok Soft≠Live |
| 2026-12-21T13:20:38Z | DEBT-10 | P3 | BLD+OP | `fineId` orchestrator L695 Soft≠Live · `activeFines` read L129–158/L218 Soft≠Live · OP mocha 4 passing Soft≠Live · gate PASS unit Soft≠Live · `--verify --check-dates` ok Soft≠Live · backlog Product Done Soft≠Live |
| 2026-12-21T13:20:56Z | DEBT-10 | P4 | VAL | audit Present Soft≠Live · PASS Soft≠Live · Med+ OPEN 0 Soft≠Live · F-DOC-02/03/04 · F-COV-01 · F-INFO-01 Soft≠Live |
| 2026-12-21T13:22:10Z | DEBT-10 | P5a | BLD | PLAN_DRAFT `p5_capy_debt10_gap_20261221T132210Z.plan.md` Soft≠Live · overnight GATE auto-approve Soft≠Live |
| 2026-12-21T13:23:17Z | DEBT-10 | P5b | BLD | t05/t06 README Present Soft≠Live · pkg-000221 activation none Soft≠Live · run_mode capydebt10_dec21_p5_gap Soft≠Live · pointer pkg-000220 Soft≠Live |
| 2026-12-21T13:27:28Z | DEBT-10 | P6 | BLD+OP | t05/t06 Done Soft≠Live · backlog Verified post-P3 Soft≠Live · harvestFineId export+unit Soft≠Live · OP mocha 4 passing Soft≠Live · pkg-000220 Soft≠Live |
| 2026-12-21T13:28:12Z | DEBT-10 | P7 r1 | VAL | reaudit-r1 Present Soft≠Live · disposition PASS Soft≠Live · strict FAIL Soft≠Live · F-DOC-05 OPEN Low Soft≠Live · pipeline L49 wire Absent Soft≠Live · workflow OPEN blocks audit wave Soft≠Live · next P5 r2 Soft≠Live |

## Stop-rules

- verify FAIL → BLOCKED + next
- WAVE_STALLED_NO_DELTA → leave story, next
- P5_DISPOSITION_INCOMPLETE → re-P5
- SOA-22 or DEBT-10 execute Absent → MHARD-16 BLOCKED if entered without those executes
- halt only стоп|stop|pause|halt
- P8 local no-push unless operator ordered push
