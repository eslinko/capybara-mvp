# STORY-SCR-CAPY-EDGE-12 — Connector Origin → SIWE domain/URI

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (pkg-000096 · P3 2026-11-27T13:29:40Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) AC-I09
- **Arch:** [`../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md) §3
- **External contract:** [`../../../../../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../../../../../doge-connector/docs/ops-platform-adapter-contract.md) §4
- **Depends:** soft EDGE-11
- **Blocks:** soft WPROOF-10 Live path
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`
- **Package:** `pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain`
- **Scaffolded:** `2026-11-27T13:26:28Z`
- **P3 closed:** `2026-11-27T13:29:40Z`
- **OPEN:** 0
- **Lock:** Origin → SIWE domain/URI · forbid `capybara.local` / `capybara://auth/challenge` for Connector · exact UTF-8 message · Soft≠Live · no Chain ID invent

## Scope
- When request Origin is Connector signing origin: SIWE-class challenge `domain` and `URI` must equal that Connector origin (host / absolute origin URL).
- Forbid `capybara.local` and `capybara://auth/challenge` for Connector flow.
- Pass Origin (or derived domain/URI) into `issueChallenge` / `buildSiweClassMessage`.

## Out of scope
- CORS allowlist/OPTIONS body (EDGE-11)
- Sign UI retire / `DOGESTONIA_CONNECTOR_URL` (WPROOF-10)
- Invent `Chain ID` field / full EIP-4361 compliance
- Connector mock handlers
- Claim Live verify Pass

## Verified current state (post-P3)
- Connector allowlisted Origin → domain/URI **Present** (`host/authHttp.js`)
- Forbidden defaults absent on Connector path · legacy defaults kept without Origin
- `npm test` **567** · Live Connector Pass **not** invented

## Acceptance Criteria
- [x] AC-EDGE-12-01: For Connector Origin, challenge `message` domain = Connector signing host
- [x] AC-EDGE-12-02: For Connector Origin, challenge `message` URI = Connector signing origin (absolute)
- [x] AC-EDGE-12-03: Connector flow does **not** emit `capybara.local` / `capybara://auth/challenge`
- [x] AC-EDGE-12-04: Exact UTF-8 `message` remains what MetaMask signs (not bare `challengeId`)
- [x] AC-EDGE-12-05: Soft≠Live — harness ≠ invent Live Connector Pass

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-read-challenge-origin | 🟢 Done |
| t02 | task-scr-capybara-t02-pass-domain-uri-into-siwe | 🟢 Done |
| t03 | task-scr-capybara-t03-refuse-capybara-local-defaults | 🟢 Done |
| t04 | task-scr-capybara-t04-soft-live-honesty-harness | 🟢 Done |

## Validation Gate
- [x] t01–t04 Present · AC-EDGE-12-01…05
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md) **PASS** · Date 2026-11-27T13:29:40Z · npm **567**

## Handoff
EDGE-11+12 Soft Present → WPROOF-10 Soft-ready (Live Pass evidence-gated). Await OP **P4**. Soft≠Live.
