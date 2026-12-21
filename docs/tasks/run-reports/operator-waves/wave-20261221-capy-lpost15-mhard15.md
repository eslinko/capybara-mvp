# Wave 2026-12-21 capy-lpost15-mhard15

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-12-21T10:42:21Z`
- Updated: `2026-12-21T11:19:47Z`
- status: `running` · queue=2
- working plan: `.cursor/plans/OP-capybara-lpost15-mhard15-20261221.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip pre-wave: `pkg-000210` Soft≠Live · `--verify` ok 7 paths Soft≠Live · `--check-dates` ok Soft≠Live
- Soft≠Live · hasUxPipeline false
- `$queueSpec` paste: LPOST-15 then MHARD-15 Soft≠Live
- execute order: **LPOST-15 → MHARD-15** Soft≠Live · INDEX repay-settled follow-on Soft≠Live · MHARD-15 hard Depends LPOST-15 Soft≠Live
- operator body MHARD-12/13 re-entry: **OOS** this `$queueSpec` Soft≠Live
- pkg/pipeline LPOST-15 · MHARD-15: **Absent** Soft≠Live → P1.3 Soft≠Live
- epics LPOST + MHARD Present Soft≠Live → REUSE Soft≠Live
- arch 17/05 repay-settled roundtrip Present Soft≠Live
- local contour: supabase 55321/55322 open Soft≠Live · host :18080 health **200** Soft≠Live · UTC `2026-12-21T10:42Z` Soft≠Live
- leftover restore §2 counts (memberships 3 · posting 61 · allowance_line 352) dated 2026-12-19 Soft≠Live · live recount this wave Unknown Soft≠Live
- MHARD-15 story Verified materialize: debt 8 · debt_event 36 · posting 88 Soft≠Live
- Bearer: operator confirm separately Soft≠Live · do not log Soft≠Live · prod Bearer OOS Soft≠Live
- dumps `/tmp` only Soft≠Live · prod/Railway not written Soft≠Live
- tip no flip MHARD-12/13 Soft≠Live · tip no flip LPOST-02/04/08/14 Soft≠Live
- MHARD-12 backlog Status: product BLOCKED (E24) Soft≠Live · MHARD-13: Overall BLOCKED Soft≠Live

## Story queue

| # | story path | status | current phase | blocked_reason |
|---|------------|--------|---------------|----------------|
| 1 | `…/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md` | DONE Soft≠Live | P8 | P7 PASS Soft≠Live · commits c5acebd/ede9dd3/637f6f5 Soft≠Live · no push Soft≠Live · ahead 20 Soft≠Live · ≠ LPOST Pass / Live Pass · ≠ lifecycle DONE in pipeline Meta Soft≠Live |
| 2 | `…/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md` | IN_PROGRESS | P8 | — |

## Per-story checklist

### 1 — LPOST-15
- [x] P1.3a `.cursor/plans/p1_capy_lpost15_scaffold_20261221T104351Z.plan.md` Soft≠Live · pipeline/pkg still Absent Soft≠Live
- [x] P1.3b pkg-000213 Soft≠Live · t01–t07 Present Soft≠Live · pointer pkg-000213 Soft≠Live
- [x] P2 `--verify` ok 7 paths Soft≠Live · `--check-dates` ok Soft≠Live · window `capybara-cursor-build-window--STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md` Soft≠Live
- [x] P3 mapper `repay`→`repay-settled` Soft≠Live · amount_raw fallback Soft≠Live · OP mocha 6 passing Soft≠Live · `--verify` ok Soft≠Live
- [x] P4 audit `capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md` Soft≠Live · PASS Soft≠Live · F-DOC-01/02/03 · F-COV-01 · F-INFO-01/02 Soft≠Live
- [x] P5a · P5b t08/t09 scaffold Soft≠Live · pkg-000214 activation none Soft≠Live · pointer pkg-000213 Soft≠Live
- [x] P6 t08/t09 Done Soft≠Live · OP mocha **7 passing** Soft≠Live · listDebtPayloads test Present Soft≠Live · dashboard Updated still `10:48:58Z` / 6 tests Soft≠Live
- [x] P7 `capybara-lpost-15-repay-settled-amount-kind-roundtrip-p7-reaudit.md` Soft≠Live · PASS Soft≠Live · OPEN 0 Soft≠Live
- [x] P8 no-push · c5acebd/ede9dd3/637f6f5 Soft≠Live · dashboard Updated `2026-12-21T10:58:13Z` Soft≠Live · DONE Soft≠Live

### 2 — MHARD-15
- [x] P1.3a `.cursor/plans/p1_capy_mhard15_scaffold_20261221T105954Z.plan.md` Soft≠Live
- [x] P1.3b pkg-000215 Soft≠Live · t01–t06 Present Soft≠Live · pointer pkg-000215 Soft≠Live
- [x] P2 `--verify` ok 6 paths Soft≠Live · window MHARD-15 Soft≠Live
- [x] P3 t01 no-op Soft≠Live · E10/E11 pass Soft≠Live · new evidence Present Soft≠Live · E36/E39 fail Soft≠Live · E35/E37/E40/E41/E71 skip Soft≠Live · MHARD-12/13 BLOCKED Soft≠Live
- [x] P4 audit `capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md` Soft≠Live · PASS Soft≠Live · F-DOC-01/02/03 · F-SCOPE-01 · F-REG-01 · F-EVID-01 · F-INFO-01 Soft≠Live
- [x] P5a · P5b t07–t09 scaffold Soft≠Live · pkg-000216 activation none Soft≠Live · pointer pkg-000215 Soft≠Live
- [x] P6 t07–t09 Done Soft≠Live · P6 dump `/tmp/mhard15-matrix-2026-12-21T111418640Z.json` Present Soft≠Live · E32–E40 skip 0 Soft≠Live · Bearer lexicon gone from MHARD-15 evidence Soft≠Live
- [x] P7 FAIL Soft≠Live · OPEN 1 F-DOC-01 Nested T t02 mapper L68 Soft≠Live · UTC `2026-12-21T11:15:51Z` Soft≠Live
- [x] P5 r2 scaffold t10 pkg-000217 Soft≠Live · P6 r2 F-DOC-01 Nested T L70 `repay-settled` L17–18 Soft≠Live · t10 Done `11:18:47Z` Soft≠Live
- [x] P7 r2 `capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p7-reaudit-r2.md` Soft≠Live · PASS Soft≠Live · OPEN 0 Soft≠Live · UTC `2026-12-21T11:19:27Z` Soft≠Live
- [ ] P8…

## Handoff log

| UTC | story | phase | agent | artifact / note |
|-----|-------|-------|-------|-----------------|
| 2026-12-21T10:42:21Z | — | WAVE | OP | materialize Soft≠Live · tip pkg-000210 Soft≠Live · verify ok Soft≠Live · health 200 Soft≠Live · 55321/55322 open Soft≠Live |
| 2026-12-21T10:43:51Z | LPOST-15 | P1.3a | BLD | PLAN_DRAFT only Soft≠Live · `.cursor/plans/p1_capy_lpost15_scaffold_20261221T104351Z.plan.md` Soft≠Live · mapping t01–t07 · pkg-000213 preview Soft≠Live · OP disk: pipeline Absent · pkg-000213 Absent · pointer pkg-000210 Soft≠Live |
| 2026-12-21T10:45:08Z | LPOST-15 | P1.3b | BLD | pipeline t01–t07 Present Soft≠Live · pkg-000213 `created_at` 2026-12-21T10:45:08Z Soft≠Live · pointer active Soft≠Live · gate Result OPEN Soft≠Live · product seam still pre-fix: mapper lacks `repay` key Soft≠Live |
| 2026-12-21T10:47:33Z | LPOST-15 | P2 | OP | `--verify` ok 7 paths pkg-000213 Soft≠Live · `--check-dates` ok Soft≠Live · `--write-build-window --story-key STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip` ok Soft≠Live |
| 2026-12-21T10:48:58Z | LPOST-15 | P3 | BLD | product `section4JournalRead.js` L18 `repay`→`repay-settled` Soft≠Live · `ledgerJsonMigratePlan.js` L739–742 amount fallback Soft≠Live · gate PASS unit Soft≠Live · backlog Product Done Soft≠Live · ≠ lifecycle DONE Soft≠Live |
| 2026-12-21T10:50:25Z | LPOST-15 | P3-verify | OP | mocha LPOST-15 **6 passing** Soft≠Live · `--verify` ok 7 paths Soft≠Live · mapper `repay` Present Soft≠Live · debtProjection fail-closed L38/L98 Present Soft≠Live · orphan gate L871 Present Soft≠Live |
| 2026-12-21T10:55:00Z | LPOST-15 | P4 | VAL | audit Present Soft≠Live · PASS Soft≠Live · Med+ OPEN 0 Soft≠Live · F-DOC-01/02/03 Low Soft≠Live · F-COV-01 listDebtPayloads Soft≠Live · F-INFO-01/02 Soft≠Live · pipeline Meta P4 PASS Soft≠Live · ≠ lifecycle DONE Soft≠Live · VAL UTC `10:55:00Z` vs OP live later `10:53:12Z` Soft≠Live |
| 2026-12-21T10:52:18Z | LPOST-15 | P5a | BLD | PLAN_DRAFT `.cursor/plans/p5_capy_lpost15_gap_20261221T105218Z.plan.md` Soft≠Live · t08/t09 preview Soft≠Live · OP disk: t08 Absent · pkg-000214 Absent · pointer pkg-000213 Soft≠Live |
| 2026-12-21T10:53:27Z | LPOST-15 | P5b | BLD | t08/t09 README Present Soft≠Live · pkg-000214 activation none Soft≠Live · pointer pkg-000213 Soft≠Live · OP `--verify` ok 7 paths Soft≠Live · `--check-dates` ok Soft≠Live · run_mode capylpost15_dec21_p5_gap Soft≠Live |
| 2026-12-21T10:56:23Z | LPOST-15 | P6 | BLD+OP | t08/t09 CLOSED Soft≠Live · mocha **7 passing** Soft≠Live · F-COV-01 `listDebtPayloads` L158–165 Present Soft≠Live · backlog Validation Gate `[x]` Soft≠Live · INDEX footer P6 closed Soft≠Live · pointer pkg-000213 Soft≠Live · dashboard still 6 tests Soft≠Live |
| 2026-12-21T10:56:43Z | LPOST-15 | P7 | VAL | reaudit Present Soft≠Live · PASS Soft≠Live · OPEN 0 Soft≠Live · F-INFO-01 WAIVED Soft≠Live · dashboard lag noted not wave OPEN Soft≠Live |
| 2026-12-21T10:58:13Z | LPOST-15 | P8 | BLD | commits c5acebd/ede9dd3/637f6f5 Soft≠Live · dashboard Updated 10:58:13Z Soft≠Live · 7 tests Soft≠Live · no push Soft≠Live · ahead 20 Soft≠Live · DONE Soft≠Live · mapper `repay` Present Soft≠Live |
| 2026-12-21T10:59:54Z | MHARD-15 | P1.3a | BLD | PLAN_DRAFT only Soft≠Live · pipeline/pkg still Absent Soft≠Live · pointer pkg-000213 Soft≠Live |
| 2026-12-21T11:00:53Z | MHARD-15 | P1.3b | BLD | pipeline t01–t06 Present Soft≠Live · pkg-000215 created_at 11:00:53Z Soft≠Live · pointer active Soft≠Live · gate OPEN Soft≠Live |
| 2026-12-21T11:02:58Z | MHARD-15 | P2 | OP | `--verify` ok 6 paths pkg-000215 Soft≠Live · `--check-dates` ok Soft≠Live · write-build-window story-key MHARD-15 Soft≠Live · health 200 Soft≠Live · 55321/55322 open Soft≠Live |
| 2026-12-21T11:05:42Z | MHARD-15 | P3 | BLD | evidence `mhard15-local-mock-debt-repay-journal-revalidate-evidence.md` Present Soft≠Live · script `mhard15-execute-local-revalidate.js` Present Soft≠Live · dump `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` Present Soft≠Live · backfill no-op Soft≠Live · E10/E11 pass Soft≠Live · gate PASS local Soft≠Live · MHARD-12/13 BLOCKED Soft≠Live · Bearer not logged Soft≠Live |
| 2026-12-21T11:07:40Z | MHARD-15 | P3-verify | OP | `--verify --check-dates` ok 6 paths Soft≠Live · dump Present Soft≠Live · rerun MHARD-12 file unchanged vs HEAD Soft≠Live · historical execute-evidence dirty is MHARD-14 leftover Soft≠Live · dashboard epic row still MHARD-15 Todo Soft≠Live · backlog Meta pipeline still “gate OPEN” Soft≠Live |
| 2026-12-21T11:08:09Z | MHARD-15 | P4 | VAL | audit Present Soft≠Live · PASS Soft≠Live · Med+ OPEN 0 Soft≠Live · F-DOC-01/02/03 · F-SCOPE-01 · F-REG-01 · F-EVID-01 · F-INFO-01 Soft≠Live · ≠ lifecycle DONE Soft≠Live |
| 2026-12-21T11:10:03Z | MHARD-15 | P5a | BLD | PLAN_DRAFT Soft≠Live · t07–t09 preview Soft≠Live · OP disk t07 Absent · pkg-000216 Absent · pointer pkg-000215 Soft≠Live |
| 2026-12-21T11:11:35Z | MHARD-15 | P5b | BLD | t07–t09 README Present Soft≠Live · pkg-000216 activation none Soft≠Live · pointer pkg-000215 Soft≠Live · OP `--verify` ok 6 paths Soft≠Live · `--check-dates` ok Soft≠Live · run_mode capymhard15_dec21_p5_gap Soft≠Live |
| 2026-12-21T11:14:31Z | MHARD-15 | P6 | BLD | t07–t09 CLOSED Soft≠Live · dump T111418640Z Present Soft≠Live · E32–E40 9/9 pass/fail Soft≠Live · evidence dual-auth wording Soft≠Live · dashboard L200 Product Done Soft≠Live · `--verify --check-dates` ok Soft≠Live · gate Verified still 11:05:42Z Soft≠Live · Nested T t02 still cites mapper L68 type repay Soft≠Live |
| 2026-12-21T11:15:51Z | MHARD-15 | P7 | VAL | P7 FAIL Soft≠Live · OPEN 1 F-DOC-01 Nested T L70 Soft≠Live · F-DOC-02/03 F-SCOPE-01 F-REG-01 F-EVID-01 CLOSED Soft≠Live · F-INFO-01 WAIVED Soft≠Live · OP disk Nested T L70 `mapper L68 type repay` Present Soft≠Live · mapper code L18 `repay-settled` Soft≠Live · next P5 r2 Soft≠Live |
| 2026-12-21T11:17:11Z | MHARD-15 | P5a r2 | BLD | PLAN_DRAFT `p5_capy_mhard15_gap_r2_20261221T111711Z.plan.md` Soft≠Live · t10 Absent Soft≠Live · pkg-000217 Absent Soft≠Live · `$planFile` r2 section Absent Soft≠Live · pointer pkg-000215 Soft≠Live · overnight GATE auto-approve Soft≠Live |
| 2026-12-21T11:18:23Z | MHARD-15 | P5b r2 | BLD | t10 README Present Soft≠Live · pkg-000217 activation none Soft≠Live · run_mode capymhard15_dec21_p5_gap_r2 Soft≠Live · pointer pkg-000215 Soft≠Live · OP `--verify --check-dates` ok 6 paths Soft≠Live · Nested T L70 still stale Soft≠Live · TASKED=1 → P6 Soft≠Live |
| 2026-12-21T11:19:05Z | MHARD-15 | P6 r2 | BLD | t10 Done `11:18:47Z` Soft≠Live · Nested T L70 `repay` → `repay-settled` L17–18 Soft≠Live · `mapper L68` Absent Soft≠Live · pkg-000215 unchanged Soft≠Live · OP `--verify --check-dates` ok Soft≠Live · MHARD-12/13 BLOCKED Soft≠Live |
| 2026-12-21T11:19:27Z | MHARD-15 | P7 r2 | VAL | reaudit-r2 Present Soft≠Live · PASS Soft≠Live · OPEN 0 Soft≠Live · F-DOC-01 CLOSED Soft≠Live · F-INFO-01 WAIVED Soft≠Live · OP Nested T L70 `repay-settled` Present Soft≠Live · next P8 Soft≠Live |

## Stop-rules

- verify FAIL → BLOCKED + next
- WAVE_STALLED_NO_DELTA → leave story, next
- P5_DISPOSITION_INCOMPLETE → re-P5
- wave halt only on explicit operator стоп\|stop\|pause\|halt
- P8 local no-push unless operator ordered push
- Bearer / DualAuth BLOCKED → facts → next
- LPOST-15 execute Absent → MHARD-15 BLOCKED if entered without LPOST-15 execute Soft≠Live
