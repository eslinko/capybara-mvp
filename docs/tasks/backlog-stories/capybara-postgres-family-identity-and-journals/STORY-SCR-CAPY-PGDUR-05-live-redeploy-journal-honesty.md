# STORY-SCR-CAPY-PGDUR-05 — Live redeploy + journal evidence honesty

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · gate PASS Soft≠Live · pkg Soft≠Live
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) FR-P01…P05 · AC-P05,P07,P08,P09
- **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md`](../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md) · [`04-migration-coexistence-residual.md`](../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md)
- **Proposal matrix:** AC-P05 · AC-P08 · AC-P09 · C3 — [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-02, PGDUR-03, PGDUR-04
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-27T17:47:34Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/`](../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/) · pkg-000102 · Soft≠Live · Residual · await OP P4

## Scope
- Operator manual/evidence: after bootstrap + invite (+ optional accept) + sample journal write → Railway redeploy → membership/invite/verified proofs/journals still resolvable from Postgres.
- Honesty: `npm test` ≠ REQ-12 / Phase 3 Done.
- Update EDGE-08 residual disposition when live Pass Present (or keep Residual if not). Soft≠Live: no invent Pass.

## Out of scope
- Invent Pass without evidence · challenge/Bearer durability · NEW API surface · mandatory NDJSON import

## Verified current state Soft≠Live
- EDGE-08 Residual Soft≠Live — [`../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`](../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md) Soft≠Live
- Evidence Residual Present Soft≠Live — [`../../manuals/evidence/pgdur-live-redeploy-journal-residual.md`](../../manuals/evidence/pgdur-live-redeploy-journal-residual.md) Soft≠Live
- Checklist Present Soft≠Live — [`../../manuals/PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST.md`](../../manuals/PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST.md) Soft≠Live
- Live Pass / REQ-12 Done: **Not claimed Soft≠Live**

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #2 Soft≠Live (after soft EDGE-10 Soft≠Live)
- Next OP Soft≠Live: run PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST Soft≠Live · record Pass Soft≠Live · then EDGE-08 disposition Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [x] AC-P05: after redeploy, prior memberships resolvable (closes EDGE-08 AC-G8-01 class when Pass) — Residual this wave
- [x] AC-P08: unit green alone ≠ Done; live redeploy + journal primary read required
- [x] AC-P09: operator evidence/manual Present under `docs/manuals/` (or story-agreed path created at implement)
- [x] AC-P07 spot-check: health/auth errors still non-leaking in live checklist
- [x] Soft≠Live: no invent Pass

## Точки в коде
- Host Railway service · manuals under [`../../manuals/`](../../manuals/)

## Dependencies
Hard: PGDUR-02, PGDUR-03, PGDUR-04.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Operator checklist | bootstrap → invite → journal → redeploy → resolve |
| t02 | Evidence artifact | Pass/Residual labeled; path under manuals/evidence or manuals |
| t03 | EDGE-08 disposition | update residual when Pass Present |
| t04 | Soft≠Live gate | forbid invent Done from unit alone |

## Validation Gate
- [x] AC-P05/P08/P09 with on-disk evidence · REQ-12 Accept only after operator live Pass · Soft≠Live Residual
