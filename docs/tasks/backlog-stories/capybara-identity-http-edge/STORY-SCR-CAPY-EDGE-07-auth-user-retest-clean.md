# STORY-SCR-CAPY-EDGE-07 — Auth user retest clean (G1)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live → [EDGE-10](STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) · [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean/) · pkg-000083
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) · soft [`09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G1**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 0
- **Depends:** soft SBPORT-05 / REQ-09 Accepted (live Auth project Present)
- **Drafted:** `2026-11-25T13:44:45Z`
- **Lock:** A1+B1 auto-accept — clean Auth before founder path; no invent product API

## Scope (requirements only)
- Operator can remove prior test Supabase Auth user(s) for a known address before family onboarding retest.
- Clean start is an explicit precondition of the family onboarding scenario (no leftover Auth row for founder synthetic email).
- Evidence/honesty: record that clean ran (UTC + project host) without inventing Phase 2 Done.

## Out of scope
- Host invite/Sign UI · bootstrap contract change · membership DDL · implement steps (focus dialog later)

## Verified current state
- Auth Admin list/create exercised live (REQ-09 Pass evidence Present).
- Checklist Present Soft≠Live — [`../../manuals/AUTH-USER-RETEST-CLEAN.md`](../../manuals/AUTH-USER-RETEST-CLEAN.md)
- Live Admin delete/absence: Residual Soft≠Live — [`../../manuals/evidence/auth-user-retest-clean-residual.md`](../../manuals/evidence/auth-user-retest-clean-residual.md)

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #1 Soft≠Live
- Next OP Soft≠Live: run EDGE-10 Todo Soft≠Live (AUTH-USER-RETEST-CLEAN §3 Soft≠Live) · replace residual with Pass Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [x] AC-G1-01: Documented operator requirement: delete Auth user for retest address before Step 1 founder path
- [x] AC-G1-02: Verify-absence procedure + residual evidence Present (live Pass not invented — OPEN residual)
- [x] AC-G1-03: Clean does not claim REQ-08/Phase 2 Done

## Technical solution

Ops clean against live Supabase Auth (REQ-09 project Present) before family onboarding retest — Admin delete by address / synthetic `{normalizeAddress}@capybara.local`. Pattern: SBPORT live evidence honesty · AC-I06 (unit/docs ≠ Done). Cite: [`../../../manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md`](../../../manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md) · arch-08 residual honesty · scenario Step 0.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Operator clean checklist | Document delete Auth user by address/email before founder path. **Consume:** scenario Step 0 · REQ-09 Admin |
| t02 | Verify absence | After delete: Auth list shows no row for target synthetic `@capybara.local` / address metadata |
| t03 | Evidence/honesty note | Record UTC + project host; forbid invent REQ-08 / Phase 2 Done. **Arch honesty:** AC-I06 · SBPORT evidence pattern |

## Validation Gate
- [x] t01–t03 Present · checklist Present · residual labeled · no invent live delete Pass · OPEN=1 live absence

## Handoff
Live Admin delete/absence residual → [EDGE-10](STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) (P5 new_story). Story Done stays yes. Founder retest after EDGE-10 Pass or accepted Residual.
