# STORY-SCR-CAPY-EDGE-09 — Live ACL `profile.self` proof (G9)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · pkg-000091 · [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof/)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) AC-I01/I02/I06
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G9**
- **Scenario:** post-onboarding capability check · soft family cast Present
- **Depends:** EDGE-03 Done · soft AUTH-05 founder membership · soft INV-05 for child role cases
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- Live Railway proof: unauthenticated `profile.self` denied (AC-I01).
- Live Railway proof: authenticated session subject to RoleGate/CatalogAlias (AC-I02) for founder and, when Present, child/co-parent.
- Evidence under `docs/manuals/evidence/`; unit green alone ≠ Done (AC-I06).
- Supports REQ-08 Accepted decision only with Pass evidence (product OP).

## Out of scope
- Full Express CRUD catalog · invent Pass · invite HTTP body · implement detail

## Verified current state Soft≠Live
- Unit probe DualAuth→RoleGate Present Soft≠Live; live unauth deny **Pass Soft≠Live**; founder/cast **Residual Soft≠Live**
- Residual: [`../../manuals/evidence/live-acl-profile-self-residual.md`](../../manuals/evidence/live-acl-profile-self-residual.md) Soft≠Live
- Checklist: [`../../manuals/LIVE-ACL-PROFILE-SELF-PROOF.md`](../../manuals/LIVE-ACL-PROFILE-SELF-PROOF.md) Soft≠Live

## Process readiness Soft≠Live
- Residual Present Soft≠Live · founder/cast Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #4 Soft≠Live
- Next OP Soft≠Live: REQ-08 §Now Soft≠Live · founder Bearer allow Soft≠Live after soft EDGE-08 Soft≠Live · ≠ invent REQ-08 Accepted Soft≠Live

## Acceptance Criteria
- [x] AC-G9-01: Live unauth `profile.self` → deny (record evidence) — **PASS**
- [x] AC-G9-02: Live authed founder (post-bootstrap) → allow subject to role ACL (record evidence) — **Residual**
- [x] AC-G9-03: Optional when cast Present: child deny/allow per catalog honesty — **Residual / skip**
- [x] AC-G9-04: AC-I06 honesty: npm test ≠ REQ-08 Done / Phase 2 Done invent — **PASS**

## Technical solution

Live Railway proof of EDGE-03 probe: DualAuthGate → CatalogAlias → RoleGate on `/v1/capabilities/profile.self` (AC-I01/I02). Evidence under `docs/manuals/evidence/`; unit green ≠ Done (AC-I06). Cite: [`../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) · EDGE-03/04 pattern.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Live unauth deny | Railway: unauth `profile.self` → deny; record evidence. **AC-I01** · **Arch:** [`02-bootstrap-session-and-capability-probe.md`](../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) |
| t02 | Live founder allow | Post-bootstrap Bearer: founder allow subject to RoleGate; record evidence. **AC-I02** |
| t03 | Optional cast roles | When kids/Miguel Present: child/co-parent allow/deny per catalog honesty |
| t04 | AC-I06 + evidence path | Evidence under `docs/manuals/evidence/`; npm test ≠ REQ-08 / Phase 2 Done invent. **Pattern:** EDGE-04 honesty |

## Validation Gate
- [x] G9 closed with unauth Pass + Residual honesty · REQ-08 Accepted only by OP with full Pass · t01–t04 Present · gate PASS Residual continued

## Handoff
REQ-08: unauth Pass Present · founder allow Residual · Phase 2 Done / REQ-08 Accepted **not** claimed.
