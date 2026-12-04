# STORY-SCR-CAPY-EDGE-11 — Connector CORS on `/auth/challenge|verify`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-11-connector-cors-auth`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (pkg-000095 · P3 2026-11-27T13:23:08Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) AC-I08
- **Arch:** [`../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)
- **External contract:** [`../../../../../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../../../../../doge-connector/docs/ops-platform-adapter-contract.md) §3 · PAUTH-09
- **Depends:** EDGE-01 Done · soft PAUTH-09 contract Present
- **Blocks:** soft EDGE-12 · soft WPROOF-10 Live path
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`
- **Package:** `pkg-000095-20261127-capy-edge-11-connector-cors-auth`
- **Scaffolded:** `2026-11-27T13:19:47Z`
- **P3 closed:** `2026-11-27T13:23:08Z`
- **OPEN:** 0
- **Lock:** CORS allowlist · OPTIONS · fail-closed unknown Origin (no `*`) · Soft≠Live · body contracts unchanged

## Scope
- CORS on Capybara `POST /auth/challenge` and `POST /auth/verify` for Connector **signing Origin(s)** (local + optional HTTPS via `CAPY_CONNECTOR_CORS_ORIGINS`).
- Preflight `OPTIONS` → 204 with required allow headers/methods.
- Fail-closed for unknown Origin (no `*`).

## Out of scope
- SIWE domain/URI from Origin (EDGE-12)
- Sign `/sign/*` delete · `DOGESTONIA_CONNECTOR_URL` (WPROOF-10)
- Connector product code / `CONNECTOR_PLATFORMS`
- Claim Live MetaMask verify Pass / Live Connector Pass

## Verified current state (post-P3)
- `Access-Control-*` on challenge/verify — **Present** (`host/authHttp.js`)
- Defaults local Origins · extras via `CAPY_CONNECTOR_CORS_ORIGINS`
- `npm test` **560** · Live Connector Pass **not** invented

## Acceptance Criteria
- [x] AC-EDGE-11-01: Allowed Connector Origin receives `Access-Control-Allow-Origin` echo (not `*`) on challenge/verify responses
- [x] AC-EDGE-11-02: `OPTIONS` preflight on both paths returns 204/200 with `POST,OPTIONS` and `Content-Type,Accept` (at least)
- [x] AC-EDGE-11-03: Unknown Origin fail-closed (no wildcard invent)
- [x] AC-EDGE-11-04: Soft≠Live honesty — unit/harness green ≠ invent Live Connector Pass
- [x] AC-EDGE-11-05: No change to challenge/verify body contracts required by Connector client

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-cors-origin-allowlist | 🟢 Done |
| t02 | task-scr-capybara-t02-options-preflight-auth | 🟢 Done |
| t03 | task-scr-capybara-t03-fail-closed-unknown-origin | 🟢 Done |
| t04 | task-scr-capybara-t04-soft-live-honesty-harness | 🟢 Done |

## Validation Gate
- [x] t01–t04 Present · AC-EDGE-11-01…05
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md) **PASS** · Date 2026-11-27T13:23:08Z · npm **560**

## Handoff
Feeds soft EDGE-12 (domain/URI). Soft WPROOF-10 Live browser path. Await OP **P4**. Soft≠Live — Live Connector Pass not claimed.
