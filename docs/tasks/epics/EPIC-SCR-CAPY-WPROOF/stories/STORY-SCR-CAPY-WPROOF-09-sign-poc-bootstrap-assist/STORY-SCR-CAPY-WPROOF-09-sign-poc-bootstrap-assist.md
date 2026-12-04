# STORY-SCR-CAPY-WPROOF-09 — Sign POC founder bootstrap assist (G-POC-04)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000093 · P3 2026-11-26T10:47:41Z)
- **Parent REQ:** [`../../../../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../../../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft AUTH-04/05
- **Arch:** [`../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) · bootstrap [`../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md)
- **Gap:** G-POC-04
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 1
- **Depends:** WPROOF-08 Done · AUTH-04 Present (`POST /auth/bootstrap`)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`
- **Package:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`
- **Scaffolded:** `2026-11-26T10:44:52Z`
- **P3 closed:** `2026-11-26T10:47:41Z`
- **OPEN:** 0
- **Lock:** A1 dual-proof · Copy bootstrap · optional POST · no founder-only invent · no late pool API · live Pass not invented

## Scope
- On Sign success (after WPROOF-08 capture): **Copy bootstrap body** and optional **POST `/auth/bootstrap`** from the same page using captured `proof` as `poolProof`+`parentProof` when addresses may equal; show `familyId` / `bootstrapped` or error.
- Same host POC only.

## Out of scope
- Split-bootstrap invent (rejected A2) · late pool API · invite cast (INV-07) · Connector

## Verified current state (post-P3)
- `buildBootstrapAssistBody` · `#btn-copy-bootstrap` · `#btn-post-bootstrap` · `#bootstrap-result` — `host/signHttp.js`
- A1: `poolProof`+`parentProof` same object when parent=pool
- Missing proof → `EAUTH_BOOTSTRAP_MISSING_PROOF` · host replay codes surfaced on fail
- `npm test` **548** · live Pass **not** invented

## Acceptance Criteria
- [x] AC-P05: Copy bootstrap JSON body from captured proof(s)
- [x] AC-P06: Optional POST bootstrap from page → `familyId` / error on screen
- [x] Same-address path: one proof reused for pool+parent allowed (AUTH-06 / AC-A06)
- [x] No second bootstrap invent; replay errors surfaced

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-build-bootstrap-body | 🟢 Done |
| t02 | task-scr-capybara-t02-copy-bootstrap-json | 🟢 Done |
| t03 | task-scr-capybara-t03-optional-post-bootstrap | 🟢 Done |
| t04 | task-scr-capybara-t04-bootstrap-replay-fail-closed | 🟢 Done |
| t05 | task-scr-capybara-t05-unit-host-bootstrap-assist-harness | 🟢 Done |

## Validation Gate
- [x] After one Sign (parent=pool), operator gets bootstrap body / page POST path without DevTools (unit contracts) · t01–t05 Present · live honesty AC-P10
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md) **PASS** · Date 2026-11-26T10:47:41Z · npm **548**

## Handoff
Feeds INV-07 cast completion · scenario Step 1. Await OP **P4**. Live Pass not claimed.
