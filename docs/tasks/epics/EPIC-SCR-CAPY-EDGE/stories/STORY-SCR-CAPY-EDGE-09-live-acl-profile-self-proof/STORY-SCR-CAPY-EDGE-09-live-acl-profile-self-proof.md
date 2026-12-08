# STORY-SCR-CAPY-EDGE-09 — Live ACL `profile.self` proof (G9)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · pkg-000091 · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #4 Soft≠Live · REQ-08 Soft≠Live
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) AC-I01/I02/I06
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G9**
- **Scenario:** post-onboarding capability check · soft family cast Present · Step 6
- **Depends:** EDGE-03 Done · soft AUTH-05 founder membership · soft INV-05 for child role cases
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md`
- **Package:** `pkg-000091-20261125-capy-edge-09-live-acl-profile-self-proof`
- **Scaffolded:** `2026-11-25T15:49:37Z`
- **Closed (P3):** `2026-11-25T15:52:36Z`
- **Lock:** live Railway unauth deny Pass · founder/cast Residual · evidence under `docs/manuals/evidence/` · AC-I06 · no invent founder Pass · REQ-08 Accepted not invented

## Scope
- Live Railway proof: unauthenticated `profile.self` denied (AC-I01).
- Live Railway proof: authenticated session subject to RoleGate/CatalogAlias (AC-I02) for founder and, when Present, child/co-parent.
- Evidence under `docs/manuals/evidence/`; unit green alone ≠ Done (AC-I06).
- Supports REQ-08 Accepted decision only with Pass evidence (product OP).

## Out of scope
- Full Express CRUD catalog · invent Pass · invite HTTP body · implement detail

## Verified current state
- Unit probe DualAuth→RoleGate Present (EDGE-03).
- Live unauth deny **Pass** (Railway 401 DualAuth) — EDGE-09 P3.
- Live founder allow / cast **Residual** — Bearer/cast not exercised · honesty.

## Acceptance Criteria
- [x] AC-G9-01: Live unauth `profile.self` → deny (record evidence) — **PASS**
- [x] AC-G9-02: Live authed founder (post-bootstrap) → allow subject to role ACL (record evidence) — **Residual**
- [x] AC-G9-03: Optional when cast Present: child deny/allow per catalog honesty — **Residual / skip**
- [x] AC-G9-04: AC-I06 honesty: npm test ≠ REQ-08 Done / Phase 2 Done invent — **PASS**

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-live-unauth-deny | 🟢 Done Pass |
| t02 | task-scr-capybara-t02-live-founder-allow | 🟢 Done Residual |
| t03 | task-scr-capybara-t03-optional-cast-roles | 🟢 Done Residual / skip |
| t04 | task-scr-capybara-t04-ac-i06-evidence-path | 🟢 Done Pass |

## Validation Gate
- [x] G9 closed with Pass evidence Present (unauth) + Residual honesty (founder/cast) · REQ-08 Accepted only by OP with full Pass · t01–t04 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md) **PASS** · Residual continued · Date 2026-11-25T15:52:36Z

## Handoff
REQ-08 live ACL: unauth Pass Present · founder allow still Residual. Phase 2 Done / REQ-08 Accepted **not** claimed. Await OP **P4**.
