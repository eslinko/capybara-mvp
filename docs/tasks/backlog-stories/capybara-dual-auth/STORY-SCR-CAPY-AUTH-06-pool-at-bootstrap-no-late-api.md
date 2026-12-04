# STORY-SCR-CAPY-AUTH-06 — Pool at bootstrap; no late pool API (G7)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-25T15:01:37Z) → [pipeline](../../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api/) · pkg-000085 · gate PASS · OPEN=0
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) · soft scenario pool step
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G7**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 5
- **Depends:** AUTH-05 (A1 lock) · AUTH-04 Done
- **Drafted:** `2026-11-25T13:44:45Z`
- **Decision lock (B1):** Pool identity remains established **at bootstrap** (`CAPY_POOL_ADDRESS` proof). No separate late «create pool account» founder HTTP capability. Late scenario step = confirm pool identity already set (and/or Sign same address if ops needs Auth user for pool hex when pool ≠ parent).

## Scope (requirements only)
- Architecture consistency: pool is family pool identity, not invite/`Membership` role.
- Operator scenario Step 5 reframed to match B1 (not a new product surface).
- When `CAPY_POOL_ADDRESS` equals `PARENT_ADDRESS`, one address may satisfy both proofs — document honesty, keep fields distinct (AC-A06).

## Out of scope
- New late-pool attach API (**rejected B2**) · invite roles for pool · Phase 3 DDL · implement detail

## Verified current state
- Bootstrap sets pool identity; pool ≠ invite role.
- No host «create pool after children» API.

## Acceptance Criteria
- [x] AC-G7-01: Locked: pool identity at bootstrap only (B1); no late pool founder API requirement
- [x] AC-G7-02: Scenario Step 5 text aligned to B1 (confirm/Sign same pool address as needed — not invent membership role=pool)
- [x] AC-G7-03: Distinct env fields `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` remain (values may equal)

## Technical solution

Pool is **family pool identity** set in bootstrap (`setPoolIdentity`), not an invite/`Membership` role (**B1**). Scenario «pool after children» = confirm identity already set (and optional Sign of same hex for Auth user if pool ≠ parent) — no late founder pool API. Cite: [`../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) · REQ-04 AC-A05/A06.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Pool-at-bootstrap lock | Product lock: pool identity only via bootstrap proof. **Arch:** [`03-bootstrap-pool-and-founder.md`](../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) · **B1** |
| t02 | Scenario Step 5 align | Reframe Step 5: confirm/Sign same `CAPY_POOL_ADDRESS` as needed — not `role=pool` membership. **Consume:** scenario manual |
| t03 | Env field separation honesty | Keep distinct `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`; values may equal (AC-A06). **Arch:** EDGE bootstrap env · AUTH-04 |

## Validation Gate
- [x] G7 closed by contract lock B1 · no invent late-pool API · t01–t03 Present

## Handoff
Scenario pool step honest vs architecture; invites remain address-first for people only.
