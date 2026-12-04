# STORY-SCR-CAPY-AUTH-07 — Bootstrap require verified proof (anti-forge)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-27T20:10:56Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) AC-A05 (patch) · consume PGDUR-03 verified rows
- **Architecture (Nested tech):** extend [`../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md)
- **Depends:** soft AUTH-04/05 · soft PGDUR-03
- **Blocks:** honest Live founder bootstrap Pass
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md`
- **Package:** `pkg-000103-20261127-capy-auth-07-bootstrap-require-verified-proof`
- **Scaffolded:** `2026-11-27T20:07:14Z`
- **Closed (P3):** `2026-11-27T20:10:56Z`
- **Lock:** Soft≠Live · object-path bootstrap must prove verifiedProofStore row · forge reject · ≠ invent Live Pass / REQ-04 Accepted

## Scope
- Object-path `poolProof` / `parentProof` on `POST /auth/bootstrap` must prove prior **successful** `/auth/verify` via `verifiedProofStore` lookup (`listByChallengeId` + address match).
- Forge `{ address }`–only (or invented `challengeId` without durable row) → **reject**.
- Challenge+signature alternate path still runs `verifyAddressProof`; object path must not skip durable gate.
- Pending `ChallengeStore` stays ephemeral — SoT = verified proof store.

## Out of scope
- Live MetaMask / Remote Pass invent · opaque invite token · money-sign / custody · new REQ · delete memory unit doubles

## Verified current state (Code Facts)
- `resolveBootstrapProof` object-path → `assertVerifiedProofRecorded` Present
- `EAUTH_BOOTSTRAP_UNVERIFIED` / mismatch Present · Soft≠Live
- Soft≠Live: unit green alone ≠ REQ-04 Done / Live forge-closed Pass

## Acceptance Criteria
- [x] AC-A07-01: bootstrap with proof missing durable verified row → reject (`EAUTH_BOOTSTRAP_*` class)
- [x] AC-A07-02: Soft harness — after verify row Present in store → bootstrap accepts matching address+challengeId
- [x] AC-A07-03: address mismatch vs stored verified row → reject
- [x] AC-A07-04: Soft≠Live · this story alone ≠ invent Live Pass / REQ-04 Accepted

## Точки в коде
- [`../../../../../../host/authHttp.js`](../../../../../../host/authHttp.js)
- [`../../../../../../packages/core/src/auth/bootstrapPoolAndFounder.js`](../../../../../../packages/core/src/auth/bootstrapPoolAndFounder.js)
- [`../../../../../../tests/unit/auth07-bootstrap-require-verified-proof.test.js`](../../../../../../tests/unit/auth07-bootstrap-require-verified-proof.test.js)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-host-bootstrap-gate-verified-proof | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-thin-assert-verified-row | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-unit-soft-forge-reject-happy | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-docs-req04-arch04-extend | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC-A07-01…04 Soft PASS · Soft≠Live · ≠ invent Live Pass / REQ-04 Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md`](./story-acceptance-gate-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) **PASS** · Date 2026-11-27T20:10:56Z · npm 602

## Handoff
P3 Execute Done `2026-11-27T20:10:56Z` · tip pkg-000103 · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. VAL does not advance phases.
