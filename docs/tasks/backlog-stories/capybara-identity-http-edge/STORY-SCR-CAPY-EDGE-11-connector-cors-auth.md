# STORY-SCR-CAPY-EDGE-11 — Connector CORS on `/auth/challenge|verify`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-11-connector-cors-auth`
- **Epic:** `EPIC-SCR-CAPY-EDGE` (EXTEND Present · name≠create other epic)
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-11-connector-cors-auth/) · pkg-000095 · P3 2026-11-27T13:23:08Z · gate PASS · OPEN=0 · npm test 560 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) AC-I08
- **Arch (Nested tech):** [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)
- **External contract:** [`../../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../../doge-connector/docs/ops-platform-adapter-contract.md) §3 · PAUTH-09
- **Depends:** EDGE-01 Done · soft PAUTH-09 contract Present
- **Blocks:** soft EDGE-12 · soft WPROOF-10 Live path
- **Drafted:** `2026-11-27`
- **Fence:** Soft≠Live · EXTEND Present EDGE (name≠create other epic) · unit ≠ Live CORS Pass

## Scope
- CORS on Capybara `POST /auth/challenge` and `POST /auth/verify` for Connector **signing Origin(s)** (local `http://127.0.0.1:8080` / `http://localhost:8080` + Railway HTTPS Connector origin per contract matrix).
- Preflight `OPTIONS` → 204/200 with required allow headers/methods.
- Fail-closed for unknown Origin (no `*`).

## Out of scope
- SIWE domain/URI from Origin (EDGE-12)
- Sign `/sign/*` delete · `DOGESTONIA_CONNECTOR_URL` (WPROOF-10)
- Connector product code / `CONNECTOR_PLATFORMS`
- Invent epic tree under `docs/tasks/epics/` this wave
- Claim Live MetaMask verify Pass

## Verified current state
- `/auth/challenge|verify` — **Present** · Connector CORS allowlist + OPTIONS — **Present** (EDGE-11 P3) · Live Connector Pass **not** invented.

## Acceptance Criteria
- [x] AC-EDGE-11-01: Allowed Connector Origin receives `Access-Control-Allow-Origin` echo (not `*`) on challenge/verify responses
- [x] AC-EDGE-11-02: `OPTIONS` preflight on both paths returns 204/200 with `POST,OPTIONS` and `Content-Type,Accept` (at least)
- [x] AC-EDGE-11-03: Unknown Origin fail-closed (no wildcard invent)
- [x] AC-EDGE-11-04: Soft≠Live honesty — unit/harness green ≠ invent Live Connector Pass
- [x] AC-EDGE-11-05: No change to challenge/verify body contracts required by Connector client

## Technical solution

Extend host identity HTTP composition so browser requests from Connector signing Origin can call `/auth/challenge|verify`. Implement allowlist + OPTIONS per arch-08/`04` §2 and PAUTH-09 §3. Do not broaden to `*`. Cite: [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md) · [`01-components-and-http-surface.md`](../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md).

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Allowlist Connector Origins (local + HTTPS Connector) for challenge/verify | arch-08/04 §2 · PAUTH-09 §3 · as-is CORS **Absent** in `host/` |
| t02 | `OPTIONS` preflight → 204/200 with required Allow-Methods/Headers | arch-08/04 §2 · `host/authHttp.js` / server entry |
| t03 | Fail-closed unknown Origin (no `*`) | arch-08/04 · contract matrix |
| t04 | Harness/docs Soft≠Live (no invent Live Pass) | REQ-08 AC-I08 · Soft≠Live fence |

### Code Facts (Nested T)

| Fact | Path / note |
|------|-------------|
| Challenge/verify handler Present | `capybara/host/authHttp.js` |
| Server compose | `capybara/host/server.js` |
| CORS headers as-is | **Absent** under `capybara/host/` (grep Soft) |
| Contract matrix SoT | `doge-connector/docs/ops-platform-adapter-contract.md` §3 |
| Soft≠Live | Docs/story Todo ≠ Live CORS Present until implement wave |

## Validation Gate
- [x] t01–t04 Present · AC-EDGE-11-01…05 · gate PASS 2026-11-27T13:23:08Z · npm 560

## Handoff
Feeds soft EDGE-12 (domain/URI). Soft WPROOF-10 Live browser path. Await OP P4. Soft≠Live.
