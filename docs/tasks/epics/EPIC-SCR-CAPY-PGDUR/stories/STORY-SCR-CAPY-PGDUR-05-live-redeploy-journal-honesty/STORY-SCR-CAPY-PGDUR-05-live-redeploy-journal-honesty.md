# STORY-SCR-CAPY-PGDUR-05 — Live redeploy + journal evidence honesty

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · P3/P4 PASS Soft≠Live · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #2 Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) FR-P01…P05 · AC-P05,P07,P08,P09
- **Architecture:** [`../../../../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md`](../../../../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md) · [`04-migration-coexistence-residual.md`](../../../../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md)
- **Proposal matrix:** AC-P05 · AC-P08 · AC-P09 · C3 — [`../../../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-02, PGDUR-03, PGDUR-04
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`
- **Package:** `pkg-000102-20261127-capy-pgdur-05-live-redeploy-journal-honesty`
- **Scaffolded:** `2026-11-27T18:48:32Z`
- **Closed (P3):** `2026-11-27T18:51:59Z`
- **Lock:** Soft≠Live · no invent Pass · npm test ≠ REQ-12 / Phase 3 Done · EDGE-08 Residual continued (Pass Absent) · REQ-12 Accept only after operator live Pass

## Scope
- Operator manual/evidence: after bootstrap + invite (+ optional accept) + sample journal write → Railway redeploy → membership/invite/verified proofs/journals still resolvable from Postgres.
- Honesty: `npm test` ≠ REQ-12 / Phase 3 Done.
- Update EDGE-08 residual disposition when live Pass Present (or keep Residual if not). Soft≠Live: no invent Pass.

## Out of scope
- Invent Pass without evidence · challenge/Bearer durability · NEW API surface · mandatory NDJSON import

## Verified current state
- Checklist Present · Evidence **Residual** Present · EDGE-08 Residual continued
- product PGDUR-02…04 Present Soft≠Live · live Railway Pass **Absent**
- Soft≠Live: ≠ invent Live Pass / REQ-12 Done / Phase 3 Done

## Acceptance Criteria
- [x] AC-P05: after redeploy, prior memberships resolvable (closes EDGE-08 AC-G8-01 class when Pass) — **Residual** this wave
- [x] AC-P08: unit green alone ≠ Done; live redeploy + journal primary read required
- [x] AC-P09: operator evidence/manual Present under `docs/manuals/`
- [x] AC-P07 spot-check: health/auth errors still non-leaking in live checklist
- [x] Soft≠Live: no invent Pass

## Точки в коде
- Host Railway service · manuals under [`../../../../../manuals/`](../../../../../manuals/)
- Evidence: [`../../../../../manuals/evidence/pgdur-live-redeploy-journal-residual.md`](../../../../../manuals/evidence/pgdur-live-redeploy-journal-residual.md)

## Dependencies
Hard: PGDUR-02, PGDUR-03, PGDUR-04.

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-operator-checklist-redeploy | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-evidence-artifact-pass-residual | 🟢 Done · P4 **Pass** · Residual |
| t03 | task-scr-capybara-t03-edge08-disposition-update | 🟢 Done · P4 **Pass** · Residual continued |
| t04 | task-scr-capybara-t04-soft-neq-live-gate | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] AC-P05/P08/P09 with on-disk evidence · REQ-12 Accept only after operator live Pass · Soft≠Live
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md) **PASS** · Date 2026-11-27T18:51:59Z · Residual · npm 594

## Handoff
P3 Execute Done `2026-11-27T18:51:59Z` · tip pkg-000102 · gate PASS · **P4 PASS** · OPEN=0 · Residual Soft≠Live (Live Pass Absent). VAL does not advance phases.
