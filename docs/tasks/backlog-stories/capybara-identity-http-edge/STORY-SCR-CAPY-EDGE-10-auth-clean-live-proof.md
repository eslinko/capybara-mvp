# STORY-SCR-CAPY-EDGE-10 — Auth clean live proof (G1 residual close)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🔵 Todo Soft≠Live · process-ready Soft≠Live · Residual queue #1 Soft≠Live · checklist Present Soft≠Live · ≠ invent Pass Soft≠Live
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) · soft [`09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G1** live residual
- **Prior:** [`STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`](STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md) Done · OPEN residual `G-EDGE-07-LIVE-DELETE-ABSENCE`
- **Audit:** [`../../analysis/audit-STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean-2026-11-25.md)
- **Depends:** EDGE-07 Done (checklist Present) · soft SBPORT-05 / REQ-09 Accepted (live Auth project Present)
- **Drafted:** `2026-11-25T14:49:36Z`
- **Lock:** Operator live Admin delete + absence Pass · no invent Pass from docs · no invent product delete API · no invent REQ-08 / Phase 2 Done

## Scope (requirements only)
- Execute live clean against Supabase Auth Admin per [`AUTH-USER-RETEST-CLEAN.md`](../../manuals/AUTH-USER-RETEST-CLEAN.md) §3 for a known retest address / synthetic `{normalizeAddress}@capybara.local`.
- Verify absence (re-list): no Auth row for target email / address metadata.
- Record **Pass** evidence under `docs/manuals/evidence/` (UTC + project host + target + absence verified) · supersede residual.
- Re-cite Railway host / Supabase project on Pass evidence (absorbs EDGE-07 F-INFO-01).

## Out of scope
- Re-document checklist (EDGE-07 Done) · invent product `deleteUser` API · host invite/Sign UI · bootstrap · membership DDL · invent Pass without Admin exercise · claim REQ-08 / Phase 2 Done

## Verified current state Soft≠Live
- Checklist Present Soft≠Live — [`../../manuals/AUTH-USER-RETEST-CLEAN.md`](../../manuals/AUTH-USER-RETEST-CLEAN.md) Soft≠Live
- Live Admin delete/absence Residual Soft≠Live — [`../../manuals/evidence/auth-user-retest-clean-residual.md`](../../manuals/evidence/auth-user-retest-clean-residual.md) Soft≠Live
- Prior bind example Soft≠Live — `evidence/live-supabase-auth-bind-result.md` Soft≠Live

## Process readiness Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #1 Soft≠Live (closes EDGE-07 G1 Soft≠Live)
- Next OP Soft≠Live: AUTH-USER-RETEST-CLEAN §3 Soft≠Live · Pass evidence Soft≠Live · then PGDUR-05 Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [ ] AC-G1-LIVE-01: Live Admin delete Pass evidence Present (UTC + project host + target address/email)
- [ ] AC-G1-LIVE-02: Absence verified (Auth re-list shows no row for target `@capybara.local` / address metadata)
- [ ] AC-G1-LIVE-03: Residual superseded · REQ-08 / Phase 2 Done **not** claimed

## Technical solution

Operator runs AUTH-USER-RETEST-CLEAN §3 against live Supabase Auth (REQ-09 project Present). Pattern: SBPORT-05 live evidence Pass · AC-I06 (docs ≠ invent Pass). Cite residual template in checklist §6 · replace with Pass file when exercised.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Live Admin delete exercise | Delete target Auth user · record UTC + host + project |
| t02 | Absence re-list proof | Confirm no row · attach evidence |
| t03 | Residual supersede + honesty | Pass evidence replaces residual · non-claim REQ-08/Phase 2 · re-cite host/project |

## Validation Gate
- [ ] Live Pass Present · no invent from docs alone · residual superseded · t01–t03 Present

## Handoff
Closes G1 live residual → honest founder retest (scenario Step 1) · EDGE-07 Story Done stays yes.
