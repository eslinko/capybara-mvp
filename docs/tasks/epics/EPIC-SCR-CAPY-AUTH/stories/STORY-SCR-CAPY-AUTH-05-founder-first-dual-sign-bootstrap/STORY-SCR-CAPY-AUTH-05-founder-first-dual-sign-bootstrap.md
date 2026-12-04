# STORY-SCR-CAPY-AUTH-05 — Founder-first UX via dual Sign → one bootstrap (G2)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap · P3 2026-11-25T14:56:09Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) AC-A05/A06 · soft [`08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G2**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 1
- **Depends:** AUTH-04 Done · EDGE-02 Done · soft EDGE-07 (clean)
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`
- **Package:** `pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap`
- **Scaffolded:** `2026-11-25T14:53:20Z`
- **P3 closed:** `2026-11-25T14:56:09Z`
- **OPEN:** 0
- **Lock:** A1 · rejected A2

## Scope
- Product/operator contract: founder membership appears only after successful bootstrap (not after Sign/verify alone).
- Operator path elegance: Sign parent → Sign pool (order flexible if addresses differ) → single bootstrap → family + founder `role=parent` + pool identity.
- Scenario and IDENTITY surfaces must state this path so UX matches architecture (no silent expectation that Sign alone = founder).

## Out of scope
- Invent split-bootstrap / founder-without-pool API (**rejected A2**) · invite HTTP · Sign manual address · persistence · implement detail

## Verified current state (post-P3)
- Operator contract Present — `docs/manuals/FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md`
- Scenario Step 1 + IDENTITY §3.2 aligned A1
- Sign alone ≠ founder · rejected A2 stated
- Live MetaMask/remote bootstrap Pass **not** claimed

## Acceptance Criteria
- [x] AC-G2-01: REQ/scenario lock: Sign alone ≠ founder; bootstrap required for founder membership
- [x] AC-G2-02: Operator path documents dual AddressProof → one bootstrap (A1) without changing bootstrap AC-A05/A06 field separation
- [x] AC-G2-03: Explicit non-claim: no founder-only bootstrap invent

## Точки в коде
- Deliverable: `docs/manuals/FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md`
- Consume: scenario Step 1 · IDENTITY §3.2 · arch-04 bootstrap

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-dual-proof-one-bootstrap | 🟢 Done |
| t02 | task-scr-capybara-t02-sign-alone-not-founder | 🟢 Done |
| t03 | task-scr-capybara-t03-align-scenario-identity | 🟢 Done |
| t04 | task-scr-capybara-t04-nonclaim-split-bootstrap | 🟢 Done |

## Validation Gate
- [x] G2 closed as **contract clarity** (A1) · split bootstrap not introduced · t01–t04 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`](./story-acceptance-gate-STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md) **PASS** · Date 2026-11-25T14:56:09Z

## Handoff
Founder path aligned → invites (INV-04) after bootstrapped family.
