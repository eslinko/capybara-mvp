# STORY-SCR-CAPY-WPROOF-03 — Desktop MetaMask extension channel prove

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000075 · live AC-W01 **PASS** Railway 2026-11-24 · evidence channel-a)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Dual Sign channels (1) · Test process §5 · AC-W08 · AC-W01
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md) Channel A
- **Depends:** WPROOF-01
- **Blocks:** WPROOF-05, WPROOF-06
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- Executable + documented Channel A: desktop browser + MetaMask **extension** → Connect → Sign exact message → verify.
- Evidence checklist / pass-fail against AC-W08 A (no separate encoding fork).

## Out of scope
- Mobile channel (04) · mint store invent (02 beyond consuming Present mint) · MCP · ChatGPT WebView

## Verified current state
- Channel A procedure / evidence — **Present** · live PASS recorded

## Acceptance Criteria
- [x] Documented + executable desktop extension flow (AC-W08 A)
- [x] Completes address proof against live host (AC-W01) — Railway `2026-11-24` · `POST /auth/verify` → 200

## Точки в коде
- Uses WPROOF-01 page + host `/auth/verify` Present
- Evidence artifacts path TBD implement (name ≠ create here)

## Dependencies
WPROOF-01. Soft: WPROOF-02 if starting from mint URL (preferred once Present).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Desktop test procedure | Steps MetaMask extension |
| t02 | Evidence checklist | Pass/fail vs AC-W08 A |
| t03 | Record result | Matrix input for WPROOF-06 |

## Validation Gate
- [x] Channel A evidence recorded (live PASS); no encoding fork vs mobile
