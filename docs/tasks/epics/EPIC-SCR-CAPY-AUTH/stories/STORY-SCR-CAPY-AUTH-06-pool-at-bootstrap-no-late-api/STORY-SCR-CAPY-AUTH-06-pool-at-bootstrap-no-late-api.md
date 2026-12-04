# STORY-SCR-CAPY-AUTH-06 — Pool at bootstrap; no late pool API (G7)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api · P3 2026-11-25T15:01:37Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) · soft scenario pool step
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G7**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 5
- **Depends:** AUTH-05 (A1 lock) · AUTH-04 Done
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`
- **Package:** `pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api`
- **Scaffolded:** `2026-11-25T14:59:49Z`
- **P3 closed:** `2026-11-25T15:01:37Z`
- **OPEN:** 0
- **Lock:** B1 · rejected B2

## Scope
- Architecture consistency: pool is family pool identity, not invite/`Membership` role.
- Operator scenario Step 5 reframed to match B1 (not a new product surface).
- When `CAPY_POOL_ADDRESS` equals `PARENT_ADDRESS`, one address may satisfy both proofs — document honesty, keep fields distinct (AC-A06).

## Out of scope
- New late-pool attach API (**rejected B2**) · invite roles for pool · Phase 3 DDL · implement detail

## Verified current state (post-P3)
- Operator contract Present — `docs/manuals/POOL-AT-BOOTSTRAP-NO-LATE-API.md`
- Scenario Step 5 aligned B1 · IDENTITY env + B1 pointer
- `setPoolIdentity` Present in core bootstrap
- Late pool API **not** invented

## Acceptance Criteria
- [x] AC-G7-01: Locked: pool identity at bootstrap only (B1); no late pool founder API requirement
- [x] AC-G7-02: Scenario Step 5 text aligned to B1 (confirm/Sign same pool address as needed — not invent membership role=pool)
- [x] AC-G7-03: Distinct env fields `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` remain (values may equal)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-pool-at-bootstrap-lock | 🟢 Done |
| t02 | task-scr-capybara-t02-scenario-step5-align | 🟢 Done |
| t03 | task-scr-capybara-t03-env-field-separation-honesty | 🟢 Done |

## Validation Gate
- [x] G7 closed by contract lock B1 · no invent late-pool API · t01–t03 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`](./story-acceptance-gate-STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md) **PASS** · Date 2026-11-25T15:01:37Z

## Handoff
Scenario pool step honest vs architecture; invites remain address-first for people only.
