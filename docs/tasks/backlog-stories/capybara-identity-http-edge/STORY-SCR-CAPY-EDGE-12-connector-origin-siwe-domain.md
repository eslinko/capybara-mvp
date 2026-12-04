# STORY-SCR-CAPY-EDGE-12 — Connector Origin → SIWE domain/URI

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain`
- **Epic:** `EPIC-SCR-CAPY-EDGE` (EXTEND Present · name≠create other epic)
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain/) · pkg-000096 · P3 2026-11-27T13:29:40Z · gate PASS · OPEN=0 · npm test 567 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) AC-I09
- **Arch (Nested tech):** [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md) §3
- **External contract:** [`../../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../../doge-connector/docs/ops-platform-adapter-contract.md) §4
- **Depends:** soft EDGE-11
- **Blocks:** soft WPROOF-10 Live path
- **Drafted:** `2026-11-27`
- **Fence:** Soft≠Live · no invent full EIP-4361 Chain ID · unit ≠ Live Connector Pass

## Scope
- When request Origin is Connector signing origin: SIWE-class challenge `domain` and `URI` must equal that Connector origin (host / absolute origin URL).
- Forbid `capybara.local` and `capybara://auth/challenge` for Connector flow.
- Pass Origin (or derived domain/URI) into `issueChallenge` / `buildSiweClassMessage`.

## Out of scope
- CORS allowlist/OPTIONS body (EDGE-11)
- Sign UI retire / `DOGESTONIA_CONNECTOR_URL` (WPROOF-10)
- Invent `Chain ID` field / full EIP-4361 compliance
- Connector mock handlers
- Epic tree materialize this wave
- Claim Live verify Pass

## Verified current state
- Connector allowlisted Origin → SIWE domain/URI — **Present** (EDGE-12 P3) · Live Connector Pass **not** invented.

## Acceptance Criteria
- [x] AC-EDGE-12-01: For Connector Origin, challenge `message` domain = Connector signing host
- [x] AC-EDGE-12-02: For Connector Origin, challenge `message` URI = Connector signing origin (absolute)
- [x] AC-EDGE-12-03: Connector flow does **not** emit `capybara.local` / `capybara://auth/challenge`
- [x] AC-EDGE-12-04: Exact UTF-8 `message` remains what MetaMask signs (not bare `challengeId`)
- [x] AC-EDGE-12-05: Soft≠Live — harness ≠ invent Live Connector Pass

## Technical solution

Read Connector signing `Origin` on `POST /auth/challenge` and feed domain/URI into existing SIWE-class builder (do not invent new message schema). Align with arch-08/`04` §3 and PAUTH-09 §4. Soft depends on EDGE-11 so browser can reach challenge. Cite: [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md) · core builder path below.

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Read `Origin` (or equivalent) on challenge request | arch-08/04 §3 · `host/authHttp.js` |
| t02 | Pass derived domain/URI into `issueChallenge` / `buildSiweClassMessage` | arch-08/04 · `packages/core/src/auth/buildSiweClassMessage.js` |
| t03 | Refuse / override wrong defaults for Connector flow (`capybara.local` / `capybara://…`) | PAUTH-09 §4 · Soft gap Present |
| t04 | Soft≠Live tests/docs (no invent Live Pass) | REQ-08 AC-I09 |

### Code Facts (Nested T)

| Fact | Path / note |
|------|-------------|
| SIWE-class builder | `capybara/packages/core/src/auth/buildSiweClassMessage.js` — defaults `capybara.local` / `capybara://auth/challenge` |
| Challenge issue | `issueChallenge` in `packages/core/src/auth/` · host wire `host/authHttp.js` |
| Verify | `verifyAddressProof` — signs exact `message` bytes (unchanged contract) |
| Soft≠Live | Defaults Present (wrong for Connector) ≠ Live Origin-aligned Present until implement |

## Validation Gate
- [x] t01–t04 Present · AC-EDGE-12-01…05 · gate PASS 2026-11-27T13:29:40Z · npm 567

## Handoff
EDGE-11+12 Soft Present → WPROOF-10 Soft-ready (Live Pass evidence-gated). Await OP P4. Soft≠Live.
