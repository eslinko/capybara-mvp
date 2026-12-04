# STORY-SCR-CAPY-AUTH-07 — Bootstrap require verified proof (anti-forge)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof`
- **Epic:** `EPIC-SCR-CAPY-AUTH` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🟢 Done (P3 2026-11-27T20:10:56Z) · gate PASS · OPEN=0 · Soft≠Live · source retained
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) AC-A05 (patch) · consume PGDUR-03 verified rows
- **Architecture (Nested tech):** extend [`../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) — not a second REQ
- **Depends:** soft AUTH-04/05 · soft PGDUR-03 (`verified_address_proofs` / store lookup)
- **Blocks:** honest Live founder bootstrap Pass
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T20:01:22Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/`](../../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/) · pkg-000103 · Soft≠Live · await OP P4

## Scope
- Object-path `poolProof` / `parentProof` on `POST /auth/bootstrap` must prove prior **successful** `/auth/verify` via `verifiedProofStore` lookup (`listByChallengeId` + address match).
- Forge `{ address }`–only (or invented `challengeId` without durable row) → **reject**.
- Challenge+signature alternate path still runs `verifyAddressProof`; object path must not skip durable gate.
- Pending `ChallengeStore` stays ephemeral (REQ-12 / product 1A) — re-verify via consumed challenge **not** required; SoT = verified proof store.

## Out of scope
- Live MetaMask / Remote Pass invent · opaque invite token · money-sign / custody · new REQ · delete memory unit doubles (AC-P08) · epic task-tree scaffold

## Verified current state (Code Facts)
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) `resolveBootstrapProof` (~544–565): object body returned **as-is**; crypto only on challenge+sig branch.
- [`../../../../packages/core/src/auth/bootstrapPoolAndFounder.js`](../../../../packages/core/src/auth/bootstrapPoolAndFounder.js) `assertProofMatchesAddress` (~18–34): **address string match only**.
- After `/auth/verify`, challenge **consumed**; proof JSON handed to client for bootstrap (EDGE comment ~904–905) — forge surface.
- Lookup Present unused at bootstrap: `listByChallengeId` on memory + Postgres verified proof stores (PGDUR-03 Soft).
- Soft≠Live: unit green alone ≠ REQ-04 Done / Live forge-closed Pass.

## Acceptance Criteria
- [x] AC-A07-01: bootstrap with proof missing durable verified row → reject (`EAUTH_BOOTSTRAP_*` class)
- [x] AC-A07-02: Soft harness — after verify row Present in store → bootstrap accepts matching address+challengeId
- [x] AC-A07-03: address mismatch vs stored verified row → reject
- [x] AC-A07-04: Soft≠Live · this story alone ≠ invent Live Pass / REQ-04 Accepted

## Nested tech
- Extend arch-04 [`03-bootstrap-pool-and-founder.md`](../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md): AddressProof JSON alone insufficient; SoT after consume = verified proof store.
- REQ-04 AC-A05 footnote: «signed» = prior successful verify **recorded**, not client-claimed object.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Host bootstrap gate → verifiedProofStore | `host/authHttp.js` `resolveBootstrapProof` / `/auth/bootstrap` |
| t02 | Thin assert helper | Prefer colocated with `bootstrapPoolAndFounder` or host-only gate using `listByChallengeId` |
| t03 | Unit Soft forge reject + happy inject store | `tests/unit/` · Soft≠Live |
| t04 | Docs: REQ-04 AC-A05 + arch-04 extend | REQ + arch siblings |

## Validation Gate (when implemented)
- [x] t01–t04 Done · AC-A07-01…04 Soft PASS
- Soft≠Live · do **not** claim REQ-04 Done / invent Live Pass

## Handoff
P3 Execute Done `2026-11-27T20:10:56Z` · tip pkg-000103 · gate PASS · Soft≠Live · await OP **P4** · `$storyFile` retained.
