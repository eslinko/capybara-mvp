# STORY-SCR-CAPY-WPROOF-10 — `DOGESTONIA_CONNECTOR_URL` + retire Sign POC

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000097 · P3 2026-11-27T13:37:42Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) · lifetime [`../../../../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../../../../requirements/11-sign-poc-debug-and-family-api-path.md)
- **Arch:** [`../../../../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md`](../../../../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md)
- **Soft adapter:** EDGE-11 · EDGE-12 · [`../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)
- **External:** [`../../../../../../../doge-connector/docs/manuals/platform-integrator-guide.md`](../../../../../../../doge-connector/docs/manuals/platform-integrator-guide.md)
- **Depends:** WPROOF-08/09 Done · soft EDGE-11/12 (Done Soft≠Live)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`
- **Package:** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc`
- **Scaffolded:** `2026-11-27T13:33:47Z`
- **P3 closed:** `2026-11-27T13:37:42Z`
- **OPEN:** 0
- **Lock:** Soft≠Live · option A · tip no flip WPROOF-01…09 Done · no secrets in docs

## Scope
- Read env **`DOGESTONIA_CONNECTOR_URL`**; build launch URL `?mode=platform-auth&platform=capybara`.
- Capybara entry/redirect or operator-facing link to Connector (address typed on Connector — not in Capybara URL).
- **Remove** experimental Sign surface from default compose: `/sign/*` mint/page/client/result/POC assist.
- **Keep:** `POST /auth/challenge|verify`, Bearer session, bootstrap, invite HTTP.

## Out of scope
- Connector `CONNECTOR_PLATFORMS` / allowlist ops (Connector side)
- Brand polish · money-sign · invent parallel auth server
- CORS / domain-URI implement body (EDGE-11/12)
- Invent NEW epic tree
- Commit `.env` secrets · invent Live Connector Pass without evidence

## Verified current state (post-P3)
- Connector launch **Present** (`host/connectorLaunch.js` · `GET /connector/launch`)
- Sign default compose **retired** · module Soft residual (`enableSignHttp` harness)
- `/auth/challenge|verify` · Bearer **Present**
- `npm test` **572** · Live Connector Pass **not** invented

## Acceptance Criteria
- [x] AC-WPROOF-10-01: Host/config reads `DOGESTONIA_CONNECTOR_URL` (fail-closed if required and missing — detail in Nested T)
- [x] AC-WPROOF-10-02: Launch URL = `{DOGESTONIA_CONNECTOR_URL}` + `mode=platform-auth` + `platform=capybara`
- [x] AC-WPROOF-10-03: Experimental Sign routes/UI removed or unreachable (`/sign/mint`, `/sign/{token}`, related POC page assist)
- [x] AC-WPROOF-10-04: `/auth/challenge|verify` · bootstrap · invite · Bearer **remain** Present
- [x] AC-WPROOF-10-05: Docs/scenario honesty Soft≠Live — historical A+B evidence retained; primary UX = Connector; no invent Live Pass
- [x] AC-WPROOF-10-06: No product private keys / mint secrets exposed in client after retire

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-env-keymap-connector-url | 🟢 Done |
| t02 | task-scr-capybara-t02-launch-url-platform-auth | 🟢 Done |
| t03 | task-scr-capybara-t03-retire-sign-http-compose | 🟢 Done |
| t04 | task-scr-capybara-t04-docs-soft-live-honesty | 🟢 Done |

## Validation Gate
- [x] t01–t04 Present · AC-WPROOF-10-01…06
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md) **PASS** · Date 2026-11-27T13:37:42Z · npm **572**

## Handoff
Await OP **P4**. Soft≠Live — Live Connector Pass not claimed.
