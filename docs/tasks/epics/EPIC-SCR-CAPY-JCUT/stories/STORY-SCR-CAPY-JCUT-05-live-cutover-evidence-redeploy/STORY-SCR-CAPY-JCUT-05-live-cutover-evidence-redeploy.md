# STORY-SCR-CAPY-JCUT-05 — Live cutover evidence + redeploy

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟡 Soft Residual (P3 `2026-11-28T10:12:55Z`) · Soft AC-J08 PASS Soft · Live Pass Absent Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/14-live-journals-supabase-cutover.md`](../../../../../requirements/14-live-journals-supabase-cutover.md) FR-J05 · AC-J05 · AC-J06 · AC-J08
- **Architecture:** [`../../../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) (Q9 · Q10 · U4)
- **Depends:** JCUT-01 · JCUT-02 · JCUT-03 · soft JCUT-04
- **Blocks:** REQ-14 Accept gate (operator)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md`
- **Package:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy`
- **Scaffolded:** `2026-11-28T10:09:54Z`
- **Lock:** Soft≠Live · AC-J05 · AC-J06 · AC-J08 · evidence name ≠ create until Pass · ≠ invent Live Pass / REQ-14 Done / Phase 3 Done Soft alone · residual honesty if Live unavailable

## Scope
- Operator Live proof: import pre/post counts; `debt.summary` / daily last-payment from Postgres; redeploy host → journals still resolvable; no volume required.
- Evidence target: `docs/manuals/evidence/live-journals-supabase-cutover-result.md` (name ≠ create until Pass).
- Soft≠Live: `npm test` / Soft PGDUR-04 / REQ text alone ≠ Done (AC-J08).

## Out of scope
- Invent Pass without evidence · REQ-15 MCP hardening · mandatory delete of local NDJSON archive

## Verified current state (Code Facts)
- Pass evidence: **Absent Soft** Soft≠Live (name ≠ create until Pass)
- Soft residual: **Present Soft** `docs/manuals/evidence/live-journals-supabase-cutover-residual.md` Soft≠Live
- Soft JCUT-01…04 Done Soft Soft≠Live · Soft import dry-run Soft · Soft Dockerfile no volume Soft
- Live apply / Live read / Live redeploy / Live Pass: **Absent Soft** Soft residual

## Acceptance Criteria
- [ ] AC-J05 Live Pass — Soft Residual Soft≠Live
- [ ] AC-J06 Live Pass — Soft Residual Soft≠Live
- [x] AC-J08 Soft honesty Soft — PASS Soft Soft≠Live
- [x] Docs/unit alone ≠ story Done Soft — PASS Soft Soft≠Live Soft Residual

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-live-import-pre-post-counts | Soft Residual |
| t02 | task-scr-capybara-t02-live-store-first-read-proof | Soft Residual |
| t03 | task-scr-capybara-t03-redeploy-no-volume-proof | Soft Residual |
| t04 | task-scr-capybara-t04-evidence-file-honesty | 🟢 Done Soft Soft residual |

## Validation Gate
- Live evidence file Present with counts + redeploy read
- Soft≠Live honesty — no invent Pass from Soft alone · residual if Live unavailable
