# STORY-SCR-CAPY-WPROOF-08 — Sign POC debug statuses + Auth + copy (G-POC-01…03)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000092 · P3 2026-11-26T10:40:39Z)
- **Parent REQ:** [`../../../../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../../../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md)
- **Arch:** [`../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md)
- **Gaps:** G-POC-01 · G-POC-02 · G-POC-03
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Steps 1/3 (proof capture)
- **Depends:** WPROOF-07 Done · EDGE verify Present
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`
- **Package:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`
- **Scaffolded:** `2026-11-26T10:36:19Z`
- **P3 closed:** `2026-11-26T10:40:39Z`
- **OPEN:** 0
- **Lock:** ordered statuses · `userId` on success · copy without DevTools · POC residual · same host · `/auth/verify` body unchanged · live MetaMask Pass not invented

## Scope
- Same-host Sign page (`/sign/{token}`): ordered **process statuses**, visible **`userId`** on verify success, **copy** proof / Bearer / verify JSON — **without DevTools**.
- POC/residual label. No separate Sign origin.

## Out of scope
- Bootstrap button (WPROOF-09) · invite cast harness (INV-07) · Connector · brand · implement invent beyond story

## Verified current state (post-P3)
- `#status-steps` bind→connect→sign→verify→outcome — `host/signHttp.js`
- Success: `#out-userid` + `#out-address` · `__CAPY_LAST_VERIFY__`
- Copy: `#btn-copy-proof` · `#btn-copy-bearer` · `#btn-copy-verify`
- Fail codes on page · `#poc-banner` residual
- `/auth/verify` still `{ challengeId, signature }` only
- `npm test` **542** · live MetaMask Pass **not** invented

## Acceptance Criteria
- [x] AC-P01: Ordered statuses bind → connect → sign → verify → outcome
- [x] AC-P02: Success shows `userId` + `address` (Auth user Present signal)
- [x] AC-P03: Copy proof · Copy Bearer · Copy verify JSON without DevTools
- [x] AC-P04: Fail paths show status + error code on page
- [x] AC-P08/P09: POC residual label · same host · no product keys

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-ordered-status-steps | 🟢 Done |
| t02 | task-scr-capybara-t02-userid-address-on-success | 🟢 Done |
| t03 | task-scr-capybara-t03-copy-proof-bearer-verify-json | 🟢 Done |
| t04 | task-scr-capybara-t04-fail-closed-status-error | 🟢 Done |
| t05 | task-scr-capybara-t05-poc-residual-banner | 🟢 Done |
| t06 | task-scr-capybara-t06-unit-host-status-copy-harness | 🟢 Done |

## Validation Gate
- [x] Operator can complete Sign and copy proof without DevTools (unit contracts) · `userId` visible · t01–t06 Present · live honesty per AC-P10
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md) **PASS** · Date 2026-11-26T10:40:39Z · npm **542**

## Handoff
Feeds WPROOF-09 bootstrap assist · INV-07 API cast. Await OP **P4**. Live MetaMask Pass not claimed.
