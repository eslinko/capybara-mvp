# STORY-SCR-CAPY-EDGE-07 — Auth user retest clean (G1)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · pkg-000083 · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #1 Soft≠Live → EDGE-10 Soft≠Live
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) · soft [`09-live-supabase-auth-port.md`](../../../../../requirements/09-live-supabase-auth-port.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G1**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 0
- **Depends:** soft SBPORT-05 / REQ-09 Accepted (live Auth project Present)
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`
- **Package:** `pkg-000083-20261125-capy-edge-07-auth-user-retest-clean`
- **Scaffolded:** `2026-11-25T14:22:33Z`
- **P3 closed:** `2026-11-25T14:25:24Z`
- **P1.3 picks:** scenario Step 0 · LIVE-SUPABASE-AUTH-PORT-HONESTY · gap G1
- **OPEN:** residual → backlog EDGE-10 (P5 new_story `2026-11-25T14:49:36Z`)
- **Lock:** A1+B1 auto-accept — clean Auth before founder path; no invent product API · no invent live Auth PASS

## Scope
- Operator can remove prior test Supabase Auth user(s) for a known address before family onboarding retest.
- Clean start is an explicit precondition of the family onboarding scenario (no leftover Auth row for founder synthetic email).
- Evidence/honesty: record that clean ran (UTC + project host) without inventing Phase 2 Done.

## Out of scope
- Host invite/Sign UI · bootstrap contract change · membership DDL · implement steps (focus dialog later)

## Verified current state (post-P3)
- Operator checklist Present — `docs/manuals/AUTH-USER-RETEST-CLEAN.md`
- Scenario Step 0 linked · Procedure Present
- Live Admin delete/absence — **Residual** (`docs/manuals/evidence/auth-user-retest-clean-residual.md`)
- REQ-08 / Phase 2 Done **not** claimed

## Acceptance Criteria
- [x] AC-G1-01: Documented operator requirement: delete Auth user for retest address before Step 1 founder path
- [x] AC-G1-02: Verify-absence procedure + residual evidence Present (live Pass not invented — OPEN residual)
- [x] AC-G1-03: Clean does not claim REQ-08/Phase 2 Done

## Точки в коде
- Consume: scenario Step 0 · REQ-09 Admin · `docs/manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md` · gap G1
- Ops: Admin delete by address / synthetic `{normalizeAddress}@capybara.local`
- Deliverables: `AUTH-USER-RETEST-CLEAN.md` · `evidence/auth-user-retest-clean-residual.md`

## Technical solution

Ops clean against live Supabase Auth (REQ-09 project Present) before family onboarding retest — Admin delete by address / synthetic `{normalizeAddress}@capybara.local`. Pattern: SBPORT live evidence honesty · AC-I06 (unit/docs ≠ Done). Cite: [`../../../../../manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md`](../../../../../manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md) · arch-08 residual honesty · scenario Step 0.

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-operator-clean-checklist | 🟢 Done |
| t02 | task-scr-capybara-t02-verify-absence | 🟢 Done |
| t03 | task-scr-capybara-t03-evidence-honesty-note | 🟢 Done |

## Validation Gate
- [x] t01–t03 Present · checklist Present · residual labeled · no invent from docs alone · live absence OPEN=1
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md) **PASS** · Date 2026-11-25T14:25:24Z

## Handoff
Live residual → backlog [`STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md`](../../../../backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) (P5). Story Done stays yes.
