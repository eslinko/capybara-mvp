# STORY-SCR-CAPY-WPROOF-09 — Sign POC founder bootstrap assist (G-POC-04)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000093 · P3 2026-11-26T10:47:41Z) → [pipeline](../../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist/)
- **Parent REQ:** [`../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft AUTH-04/05
- **Arch:** [`../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) · bootstrap [`../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md)
- **Gap:** G-POC-04
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 1
- **Depends:** WPROOF-08 · AUTH-04 Present (`POST /auth/bootstrap`)
- **Drafted:** `2026-11-26T10:25:00Z`

## Scope
- On Sign success (after WPROOF-08 capture): **Copy bootstrap body** and optional **POST `/auth/bootstrap`** from the same page using captured `proof` as `poolProof`+`parentProof` when addresses may equal; show `familyId` / `bootstrapped` or error.
- Same host POC only.

## Out of scope
- Split-bootstrap invent (rejected A2) · late pool API · invite cast (INV-07) · Connector

## Verified current state
- Post-P3: Sign page A1 dual-proof bootstrap assist Present (`host/signHttp.js`) · live Pass not invented.

## Acceptance Criteria
- [x] AC-P05: Copy bootstrap JSON body from captured proof(s)
- [x] AC-P06: Optional POST bootstrap from page → `familyId` / error on screen
- [x] Same-address path: one proof reused for pool+parent allowed (AUTH-06 / AC-A06)
- [x] No second bootstrap invent; replay errors surfaced

## Technical solution

After WPROOF-08 retains verify `proof`, Sign POC builds bootstrap payload per AUTH-04/05 (dual proof fields; same object twice when parent=pool hex). Copy body for curl/tests; optional `fetch` `POST /auth/bootstrap` and render `familyId`/`bootstrapped`. Cite: arch-10/04 §2 · arch-04 bootstrap · IDENTITY §3.2.

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Build bootstrap body from captured proof (`poolProof`+`parentProof`) | arch-04 `03-bootstrap-…` · arch-10/04 · same-address reuse allowed |
| t02 | Copy bootstrap JSON button (API/test handoff) | REQ-11 AC-P05 · G-POC-04 |
| t03 | Optional POST `/auth/bootstrap` from Sign page | Host bootstrap Present · show `familyId` / `bootstrapped` / error codes |
| t04 | Surface bootstrap replay / missing-proof fail-closed | `EAUTH_BOOTSTRAP_REPLAY` / missing proof honesty |
| t05 | Unit/host harness for body shape + mocked bootstrap response | REQ-11 AC-P10 · no invent live Pass |

## Validation Gate
- [x] After one Sign (parent=pool), operator gets bootstrap body / page POST path without DevTools · t01–t05 Present · gate PASS · npm 548

## Handoff
Feeds INV-07 cast completion · scenario Step 1 gate. Await OP P4.
