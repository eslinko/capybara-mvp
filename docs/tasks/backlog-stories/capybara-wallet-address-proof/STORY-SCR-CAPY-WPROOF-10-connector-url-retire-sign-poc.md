# STORY-SCR-CAPY-WPROOF-10 — `DOGESTONIA_CONNECTOR_URL` + retire Sign POC

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc`
- **Epic:** `EPIC-SCR-CAPY-WPROOF` (EXTEND Present — **name≠create** different epic)
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc/) · pkg-000097 · P3 2026-11-27T13:37:42Z · gate PASS · OPEN=0 · npm test 572 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) · lifetime [`../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../requirements/11-sign-poc-debug-and-family-api-path.md)
- **Arch (Nested tech):** [`../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md`](../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md)
- **Soft adapter:** EDGE-11 · EDGE-12 · [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)
- **External:** [`../../../../doge-connector/docs/manuals/platform-integrator-guide.md`](../../../../doge-connector/docs/manuals/platform-integrator-guide.md)
- **Depends:** WPROOF-08/09 Done · soft EDGE-11/12
- **Drafted:** `2026-11-27`
- **Fence:** Soft≠Live · option A · tip no flip WPROOF-01…09 Done · no secrets in docs

## Scope
- Read env **`DOGESTONIA_CONNECTOR_URL`**; build launch URL `?mode=platform-auth&platform=capybara`.
- Capybara entry/redirect or operator-facing link to Connector (address typed on Connector — not in Capybara URL).
- **Remove** experimental Sign surface: `/sign/*` mint/page/client/result/POC assist (WPROOF-08/09 UI residual).
- **Keep:** `POST /auth/challenge|verify`, Bearer session, bootstrap, invite HTTP.

## Out of scope
- Connector `CONNECTOR_PLATFORMS` / allowlist ops (Connector side)
- Brand polish · money-sign · invent parallel auth server
- CORS / domain-URI implement body (EDGE-11/12)
- Epic tree materialize this wave
- Commit `.env` secrets · invent Live Connector Pass without evidence

## Verified current state
- Connector launch — **Present** (`host/connectorLaunch.js` · `GET /connector/launch`)
- Sign default compose — **retired** (option A · Soft residual harness only)
- `/auth/challenge|verify` · Bearer — **Present**
- Live Connector Pass — **not** invented · Soft≠Live

## Acceptance Criteria
- [x] AC-WPROOF-10-01: Host/config reads `DOGESTONIA_CONNECTOR_URL` (fail-closed if required and missing — detail in Nested T)
- [x] AC-WPROOF-10-02: Launch URL = `{DOGESTONIA_CONNECTOR_URL}` + `mode=platform-auth` + `platform=capybara`
- [x] AC-WPROOF-10-03: Experimental Sign routes/UI removed or unreachable (`/sign/mint`, `/sign/{token}`, related POC page assist)
- [x] AC-WPROOF-10-04: `/auth/challenge|verify` · bootstrap · invite · Bearer **remain** Present
- [x] AC-WPROOF-10-05: Docs/scenario honesty Soft≠Live — historical A+B evidence retained; primary UX = Connector; no invent Live Pass
- [x] AC-WPROOF-10-06: No product private keys / mint secrets exposed in client after retire

## Technical solution

Wire `DOGESTONIA_CONNECTOR_URL` into host/env keyMap; expose launch/redirect to Connector `platform-auth`. Remove `signHttp` mint/page composition from server entry while preserving AUTH HTTP edge. Arch Nested tech: [`05-connector-launch-and-sign-retire.md`](../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md). Soft Live browser path needs EDGE-11/12. Option A: delete Sign UX only.

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Env keyMap for `DOGESTONIA_CONNECTOR_URL` (name only in docs; no secret values) | arch-10/05 §2 · Soft key Present in local `.env` · Live wire Absent |
| t02 | Launch URL builder: `mode=platform-auth&platform=capybara` | arch-10/05 · integrator guide |
| t03 | Remove signHttp mint/page routes from host compose (`signHttp.js` / `server.js`) | arch-10/05 §3 · as-is Present residual |
| t04 | Docs/scenario Soft≠Live honesty (Connector primary; historical evidence kept) | REQ-10/11 · scenario manuals · Soft≠Live |

### Code Facts (Nested T)

| Fact | Path / note |
|------|-------------|
| Sign HTTP surface | `capybara/host/signHttp.js` — mint · `/sign/{token}` · POC assist |
| Host entry compose | `capybara/host/server.js` — `createSignRuntime` / `tryHandleSignRequest` |
| Auth edge keep | `capybara/host/authHttp.js` — challenge/verify Present |
| Env key name | `DOGESTONIA_CONNECTOR_URL` — Soft in operator `.env`; **do not** commit secret values |
| Soft≠Live | Key Present locally ≠ Live redirect Present until implement |

## Validation Gate
- [x] t01–t04 Present · AC-WPROOF-10-01…06 · gate PASS 2026-11-27T13:37:42Z · npm 572
- [x] EXTEND Present WPROOF · no tip flip WPROOF-01…09
- [x] Option A fence: auth API kept · Sign UI retired

## Handoff
P3 `2026-11-27T13:37:42Z` · tip pkg-000097 · await OP **P4**. Soft≠Live. Connector whitelist remains Connector ops.
