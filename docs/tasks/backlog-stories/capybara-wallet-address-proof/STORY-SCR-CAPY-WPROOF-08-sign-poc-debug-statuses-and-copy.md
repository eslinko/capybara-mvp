# STORY-SCR-CAPY-WPROOF-08 — Sign POC debug statuses + Auth + copy (G-POC-01…03)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000092 · P3 2026-11-26T10:40:39Z) → [pipeline](../../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy/)
- **Parent REQ:** [`../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md)
- **Arch:** [`../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md)
- **Gaps:** G-POC-01 · G-POC-02 · G-POC-03
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Steps 1/3 (proof capture)
- **Depends:** WPROOF-07 Done · EDGE verify Present
- **Drafted:** `2026-11-26T10:25:00Z`

## Scope
- Same-host Sign page (`/sign/{token}`): ordered **process statuses**, visible **`userId`** on verify success, **copy** proof / Bearer / verify JSON — **without DevTools**.
- POC/residual label. No separate Sign origin.

## Out of scope
- Bootstrap button (WPROOF-09) · invite cast harness (INV-07) · Connector · brand · implement invent beyond story

## Verified current state
- Post-P3: ordered steps · `userId`+address · copy buttons · POC banner Present in `host/signHttp.js` · live MetaMask Pass not invented.

## Acceptance Criteria
- [x] AC-P01: Ordered statuses bind → connect → sign → verify → outcome
- [x] AC-P02: Success shows `userId` + `address` (Auth user Present signal)
- [x] AC-P03: Copy proof · Copy Bearer · Copy verify JSON without DevTools
- [x] AC-P04: Fail paths show status + error code on page
- [x] AC-P08/P09: POC residual label · same host · no product keys

## Technical solution

Extend same-host Sign HTML/client to retain verify JSON in page memory for the session tab; render step statuses and Auth/`userId` on success; clipboard actions for proof, Bearer, full verify JSON. Preserve arch-10 encoding and one-shot token semantics — do not change `/auth/verify` body. Cite: [`../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) · [`01-personal-sign-and-verify.md`](../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md) · [`02-channels-and-sign-token.md`](../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md).

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Ordered status steps on Sign page (bind→connect→sign→verify→outcome) | arch-10/04 §2 · G-POC-01 · as-is single status line in `signHttp.js` |
| t02 | On verify success surface `userId` + `address` as Auth Present | arch-10/04 · verify JSON fields Present in host response · G-POC-03 |
| t03 | Copy proof · Copy Bearer · Copy full verify JSON (no DevTools) | arch-10/04 capture · G-POC-02 · retain verify payload in page memory |
| t04 | Fail-closed status + error code (reject / mismatch / verify fail) | REQ-11 AC-P04 · existing fail paths in Sign client |
| t05 | POC/residual honesty banner on page | REQ-11 AC-P08 · Connector target pointer (docs only) |
| t06 | Unit/host harness for status/copy contracts where automatable | REQ-11 AC-P10 · no invent live MetaMask Pass |

## Validation Gate
- [x] Operator completes Sign and copies proof without DevTools · `userId` visible · t01–t06 Present · live honesty per AC-P10 · gate PASS · npm 542

## Handoff
Feeds WPROOF-09 bootstrap assist · INV-07 API cast · scenario Steps 1/3. Await OP P4.
