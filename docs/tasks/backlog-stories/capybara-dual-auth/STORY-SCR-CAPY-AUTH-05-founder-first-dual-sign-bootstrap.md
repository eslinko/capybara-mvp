# STORY-SCR-CAPY-AUTH-05 — Founder-first UX via dual Sign → one bootstrap (G2)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-25T14:56:09Z) → [pipeline](../../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap/) · pkg-000084 · gate PASS · OPEN=0
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) AC-A05/A06 · soft [`08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G2**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 1
- **Depends:** AUTH-04 Done · EDGE-02 Done · soft EDGE-07 (clean)
- **Related (Blocks honest Live):** [`STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md`](STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) Todo Soft≠Live — tip no flip this Done key
- **Drafted:** `2026-11-25T13:44:45Z`
- **Decision lock (A1):** Keep single `POST /auth/bootstrap` requiring pool + parent AddressProof. Operator «founder first» = obtain two proofs (parent Sign, pool Sign) then one bootstrap — **do not** split bootstrap into founder-only then late pool API.

## Scope (requirements only)
- Product/operator contract: founder membership appears only after successful bootstrap (not after Sign/verify alone).
- Operator path elegance: Sign parent → Sign pool (order flexible if addresses differ) → single bootstrap → family + founder `role=parent` + pool identity.
- Scenario and IDENTITY surfaces must state this path so UX matches architecture (no silent expectation that Sign alone = founder).

## Out of scope
- Invent split-bootstrap / founder-without-pool API (**rejected A2**) · invite HTTP · Sign manual address · persistence · implement detail

## Verified current state
- Bootstrap Present: pool + parent proofs in one call; founder membership + `setPoolIdentity`.
- Sign/verify alone = Auth user only (no membership).

## Acceptance Criteria
- [x] AC-G2-01: REQ/scenario lock: Sign alone ≠ founder; bootstrap required for founder membership
- [x] AC-G2-02: Operator path documents dual AddressProof → one bootstrap (A1) without changing bootstrap AC-A05/A06 field separation
- [x] AC-G2-03: Explicit non-claim: no founder-only bootstrap invent

## Technical solution

Keep **one** bootstrap call with pool + parent AddressProof (arch-04 bootstrap sequence; EDGE HTTP bootstrap Present). Operator «founder first» = obtain proofs via Sign/verify, then bootstrap — **A1**. No founder-only membership API. Cite: [`../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) · [`../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Dual-proof → one bootstrap path | Document operator path: parent Sign + pool Sign → `POST /auth/bootstrap`. **Arch:** [`03-bootstrap-pool-and-founder.md`](../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) |
| t02 | Sign-alone ≠ founder lock | Explicit: verify Auth user alone does not create founder membership. **As-is:** verify Present; membership only via bootstrap |
| t03 | Align scenario + IDENTITY | Scenario Step 1 + IDENTITY pointer match A1 (no silent Sign=founder). **Consume:** [`FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) · [`IDENTITY-HTTP-EDGE-MANUAL.md`](../../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md) |
| t04 | Non-claim split-bootstrap | Forbid invent founder-only / late-pool-split bootstrap. **Lock:** A1 · rejected A2 |

## Validation Gate
- [x] G2 closed as **contract clarity** (A1) · split bootstrap not introduced · t01–t04 Present

## Handoff
Founder path aligned → invites (INV-04) after bootstrapped family.
