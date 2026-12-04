# STORY-SCR-CAPY-PGDUR-03 — Persist verified AddressProof

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-03-verified-proof-persist`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:33:58Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-03-verified-proof-persist-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-03-verified-proof-persist-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) §2 1A · FR-P03 · AC-P03
- **Architecture:** [`../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md)
- **Proposal matrix:** C5 · C6 · AC-P03 — [`../../../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** soft PGDUR-01
- **Blocks:** PGDUR-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`
- **Package:** `pkg-000100-20261127-capy-pgdur-03-verified-proof-persist`
- **Scaffolded:** `2026-11-27T18:28:13Z`
- **Closed (P3):** `2026-11-27T18:33:58Z`
- **Lock:** Soft≠Live · persist only after successful verify · pending ChallengeStore ephemeral · no invent AC · ≠ invent REQ-12 Done / Live Pass · live survival → PGDUR-05

## Scope
- After successful verify (`verifyAddressProof` / host `/auth/verify`), persist row in `verified_address_proofs`: `address`, `challengeId`, `verifiedAt` (+ server id); `familyId` **optional**.
- Pending `ChallengeStore` remains ephemeral (REQ 1A).

## Out of scope
- Durable pending challenges · Bearer/SignToken · membership adapters body (PGDUR-02) · invent signature algorithms · invent proof columns beyond AddressProof + optional familyId + server id

## Verified current state
- `PostgresVerifiedAddressProofStore` Present · host `/auth/verify` persists after verify
- Table `verified_address_proofs` Present (PGDUR-01) · ChallengeStore ephemeral
- Soft≠Live: unit ≠ invent Live Pass / REQ-12 Done · live → PGDUR-05

## Acceptance Criteria
- [x] AC-P03: verified proofs persist in Postgres (`verified_address_proofs`) after successful verify
- [x] Pending challenges may remain ephemeral (documented; not a defect)
- [x] `familyId` optional when membership unknown
- [x] Unit coverage; live survival → PGDUR-05

## Точки в коде
- [`../../../../../../packages/core/src/auth/verifyAddressProof.js`](../../../../../../packages/core/src/auth/verifyAddressProof.js)
- [`../../../../../../packages/core/src/auth/PostgresVerifiedAddressProofStore.js`](../../../../../../packages/core/src/auth/PostgresVerifiedAddressProofStore.js)
- [`../../../../../../host/authHttp.js`](../../../../../../host/authHttp.js) verify path

## Dependencies
Soft: PGDUR-01. Soft parallel: PGDUR-02.

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-proof-writer-after-verify | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-optional-family-id | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-unit-verify-row-ephemeral-challenge | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t03 Done · AC-P03 unit · live → PGDUR-05 · no invent Pass
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md) **PASS** · Date 2026-11-27T18:33:58Z · npm 588

## Handoff
P3 Execute Done `2026-11-27T18:33:58Z` · tip pkg-000100 · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. VAL does not advance phases.
