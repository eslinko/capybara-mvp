# STORY-SCR-CAPY-SBPORT-04 — Live proof honesty (unit ≠ Done)

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-04-live-proof-honesty`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000082 · P3 2026-11-24T14:50:14Z · gate PASS · residual OPEN=1)
- **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) AC-S05
- **Architecture:** [`../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md`](../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md)
- **Proposal matrix:** C7 · AC-S05 — [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md)
- **Depends:** SBPORT-02, SBPORT-03
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-24T13:41:00Z`

## Scope
- Document/operator surface: `npm test` green alone ≠ REQ-09 Done.
- Live gate: Railway + real Supabase + REQ-10 Sign → verify → real Auth `userId` (not residual/memory-only).
- If no Supabase project: explicit residual honesty — not Accepted.

## Out of scope
- Implementing port/wiring · MCP · Phase 3 journals · inventing HTTP routes

## Verified current state
- REQ-10 live A/B Present (Accepted); live Supabase bind **Residual** labeled · AC-S05 honesty Present

## Acceptance Criteria
- [x] AC-S05 honesty Present in operator/manual or story evidence path
- [x] Live proof checklist executable (or residual documented) — no false Done from unit alone

## Точки в коде
- Consume: host `/auth/verify` after SBPORT-01/02; manuals under `docs/manuals/` (pointer only until write)

## Dependencies
SBPORT-02, SBPORT-03.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Operator live checklist | Railway + Supabase + wallet Sign → userId |
| t02 | Honesty residual template | no project → residual ≠ Accepted |
| t03 | Cross-link REQ-09 / IDENTITY manual | thin pointers |

## Validation Gate
- [x] AC-S05 documented; live Pass or residual labeled — no Phase 2 Done from docs alone (gate PASS · residual labeled · live PASS not invented)
