# STORY-SCR-CAPY-JCUT-05 — Live cutover evidence + redeploy

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · AC-J08 PASS Soft≠Live · P3 `2026-11-28T10:12:55Z` Soft≠Live
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J05 · AC-J05 · AC-J06 · AC-J08
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) (Q9 · Q10 · U4)
- **Depends:** JCUT-01 · JCUT-02 · JCUT-03 · soft JCUT-04
- **Blocks:** REQ-14 Accept gate (operator)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:05:35Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; evidence Absent until Pass
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy/) · pkg-000117
- **Scaffolded (PLAN_APPLY):** `2026-11-28T10:09:54Z`
- **P3 Residual:** `2026-11-28T10:12:55Z` · npm 669 · AC-J08 PASS · Live Pass Absent

## Scope
- Operator Live proof: import pre/post counts; `debt.summary` / daily last-payment from Postgres; redeploy host → journals still resolvable; no volume required.
- Evidence target: `docs/manuals/evidence/live-journals-supabase-cutover-result.md` (name ≠ create until Pass) — **Absent **.
- residual: `docs/manuals/evidence/live-journals-supabase-cutover-residual.md` Present Soft≠Live.
- Soft≠Live: `npm test` / alone ≠ Done (AC-J08).

## Out of scope
- Invent Pass without evidence · REQ-15 MCP hardening · mandatory delete of local NDJSON archive

## Verified current state Soft≠Live
- Pass evidence: **Absent Soft≠Live** (name≠create Soft≠Live)
- residual Present Soft≠Live — [`../../manuals/evidence/live-journals-supabase-cutover-residual.md`](../../manuals/evidence/live-journals-supabase-cutover-residual.md) Soft≠Live
- import dry-run · Dockerfile no volume Soft≠Live
- Live apply / read / redeploy / Live Pass: **Absent Soft≠Live**
- Store-first list still **payload-shaped Soft≠Live** until soft JNORM-11 Soft≠Live

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #5 Soft≠Live (after soft PGDUR-05 Soft≠Live)
- Next OP Soft≠Live: Live import pre/post counts Soft≠Live · store-first `debt.summary` Soft≠Live · Railway redeploy Soft≠Live · then create Pass result Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [ ] AC-J05 Live Pass — Residual Soft≠Live
- [ ] AC-J06 Live Pass — Residual Soft≠Live
- [x] AC-J08 honesty — **PASS ** Soft≠Live
- [x] Docs/unit alone ≠ story Done — Residual Soft≠Live

## Technical solution

1. **Live import proof (Q9·U4):** operator apply + pre/post row counts into evidence.
2. **Store-first read proof:** `debt.summary` / daily last-payment from Postgres after JCUT-01/02 Live wire.
3. **Redeploy / no volume (Q8·AC-J05):** redeploy host; journals still resolvable; no Railway volume.
4. **Evidence honesty (U4·Q9·Q10):** write `docs/manuals/evidence/live-journals-supabase-cutover-result.md` **only after Pass**; alone ≠ Done (AC-J08); local NDJSON = archive residual.

## Точки в коде
- Evidence target path — **Absent** until Pass
- Manuals: [`../../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md`](../../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md)
- Live host + Supabase project Capybara
- Arch: [`../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md)

## Dependencies
Hard: JCUT-01, JCUT-02, JCUT-03.: JCUT-04.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | live-import-pre-post-counts | Operator apply + count evidence. **Arch:** [`03-…`](../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) Q9·U4 |
| t02 | live-store-first-read-proof | debt.summary / daily last-payment from PG. **Arch:** 03 Q9 |
| t03 | redeploy-no-volume-proof | Redeploy; journals resolvable; no volume. **Arch:** 03 Q8·AC-J05 |
| t04 | evidence-file-honesty | Write U4 evidence only post-Pass; Soft≠Live checklist. **Arch:** 03 U4·Q9·Q10 |

## Validation Gate
- Live evidence file Present with counts + redeploy read
- Soft≠Live honesty — no invent Pass from alone
