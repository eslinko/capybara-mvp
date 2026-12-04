# STORY-SCR-CAPY-SBPORT-04 — Live proof honesty (unit ≠ Done)

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-04-live-proof-honesty`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000082-20261124-capy-sbport-04-live-proof-honesty · P3 2026-11-24T14:50:14Z)
- **Parent REQ:** [`../../../../../requirements/09-live-supabase-auth-port.md`](../../../../../requirements/09-live-supabase-auth-port.md) · AC-S05
- **Architecture:** [`../../../../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md`](../../../../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md)
- **Depends:** SBPORT-02, SBPORT-03
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`
- **Package:** `pkg-000082-20261124-capy-sbport-04-live-proof-honesty`
- **Scaffolded:** `2026-11-24T14:44:58Z`
- **P1.3 picks:** `docs/manuals/` · host `/auth/verify` consume · arch-09 packaging residual
- **OPEN:** 1 — live Supabase Auth bind proof Absent (Residual)

## Scope
- Document/operator surface: `npm test` green alone ≠ REQ-09 Done.
- Live gate: Railway + real Supabase + REQ-10 Sign → verify → real Auth `userId` (not residual/memory-only).
- If no Supabase project: explicit residual honesty — not Accepted.

## Out of scope
- Implementing port/wiring · MCP · Phase 3 journals · inventing HTTP routes

## Verified current state (post-P3)
- AC-S05 honesty Present — `docs/manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md`
- Live bind evidence Residual — `docs/manuals/evidence/live-supabase-auth-bind-residual.md`
- Cross-links IDENTITY §6 · REQ-09 §0/§5
- npm test 504 (honesty: ≠ REQ-09 Done)

## Acceptance Criteria
- [x] AC-S05 honesty Present in operator/manual or story evidence path
- [x] Live proof checklist executable (or residual documented) — no false Done from unit alone

## Точки в коде
- Consume: host `/auth/verify` after SBPORT-01/02; manuals under `docs/manuals/`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-operator-live-checklist | 🟢 Done |
| t02 | task-scr-capybara-t02-honesty-residual-template | 🟢 Done |
| t03 | task-scr-capybara-t03-cross-link-req09-identity-manual | 🟢 Done |
| t04 | task-scr-capybara-t04-backlog-validation-gate-sync | 🟢 Done (P6 2026-11-24T14:55:02Z) |

## Validation Gate
- [x] AC-S05 documented; residual labeled — no Phase 2 Done from docs alone
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`](./story-acceptance-gate-STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md) **PASS** · Date 2026-11-24T14:50:14Z
