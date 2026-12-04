# STORY-SCR-CAPY-WPROOF-04 — Mobile MetaMask-browser unique-token URL prove

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000076 · live AC-W01 **PASS** Railway 2026-11-24 · evidence channel-b)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Dual Sign channels (2) · Unique-token URL · Test §6 · AC-W08 · AC-W01
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md`](../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md) Channel B
- **Depends:** WPROOF-02
- **Blocks:** WPROOF-05, WPROOF-06
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- Channel B: open unique-token HTTPS URL in **MetaMask in-app browser** → Connect/Sign same page JS.
- Cancel then retry same URL; POC stays polling (`/result` non-terminal reject).
- Evidence checklist vs AC-W08 B.

## Out of scope
- ChatGPT-only as sole channel · MCP return-URL tool (Phase 4) · encoding fork

## Verified current state
- Mobile MetaMask-browser flow / token URL — **Present** · live PASS recorded

## Acceptance Criteria
- [x] Documented + executable MetaMask-browser unique-token flow (AC-W08 B)
- [x] AC-W01 on this channel — Railway `2026-11-24` · MetaMask in-app browser · verify → 200

## Точки в коде
- Consumes WPROOF-02 mint URL + WPROOF-01 page

## Dependencies
WPROOF-02 (token URL).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Mobile open-in-MetaMask-browser procedure | Unique-token HTTPS URL |
| t02 | Evidence checklist | Cancel+retry same URL; POC keeps polling |
| t03 | Record result | Pass/fail vs AC-W08 B |

## Validation Gate
- [x] Channel B evidence recorded (live PASS); same page JS as Channel A
