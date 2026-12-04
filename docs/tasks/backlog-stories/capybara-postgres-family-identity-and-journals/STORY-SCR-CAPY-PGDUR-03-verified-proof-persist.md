# STORY-SCR-CAPY-PGDUR-03 — Persist verified AddressProof

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-03-verified-proof-persist`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:33:58Z) · gate PASS · OPEN=0 · Soft≠Live · source retained
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) §2 1A · FR-P03 · AC-P03
- **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md)
- **Proposal matrix:** C5 · C6 · AC-P03 — [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** soft PGDUR-01
- **Blocks:** PGDUR-05
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T17:47:34Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist/`](../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist/) · pkg-000100 · Soft≠Live · await OP P4

## Scope
- After successful verify (`verifyAddressProof` / host `/auth/verify`), persist row in `verified_address_proofs`: `address`, `challengeId`, `verifiedAt` (+ server id); `familyId` **optional**.
- Pending `ChallengeStore` remains ephemeral (REQ 1A).

## Out of scope
- Durable pending challenges · Bearer/SignToken · membership adapters body (PGDUR-02) · invent signature algorithms · invent proof columns beyond AddressProof + optional familyId + server id

## Verified current state
- AddressProof ephemeral return from `verifyAddressProof` — no durable store (REQ §0)
- Table `verified_address_proofs` Absent until PGDUR-01

## Acceptance Criteria
- [x] AC-P03: verified proofs persist in Postgres (`verified_address_proofs`) after successful verify
- [x] Pending challenges may remain ephemeral (documented; not a defect)
- [x] `familyId` optional when membership unknown
- [x] Unit coverage; live survival → PGDUR-05

## Точки в коде
- [`../../../../packages/core/src/auth/verifyAddressProof.js`](../../../../packages/core/src/auth/verifyAddressProof.js)
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) verify path

## Dependencies
Soft: PGDUR-01. Soft parallel: PGDUR-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Proof writer after verify | insert into `verified_address_proofs` |
| t02 | Optional familyId | null allowed pre-membership |
| t03 | Unit | verify → row Present; challenge consume still ephemeral |

## Validation Gate
- [x] t01–t03 Done · AC-P03 PASS (gate Date 2026-11-27T18:33:58Z · npm 588)
- Soft≠Live · do **not** invent Live Pass / REQ-12 Done (→ PGDUR-05)

## Handoff
P3 Done `2026-11-27T18:33:58Z` · tip pkg-000100 · gate PASS · OPEN=0 · Soft≠Live · await OP **P4**.
