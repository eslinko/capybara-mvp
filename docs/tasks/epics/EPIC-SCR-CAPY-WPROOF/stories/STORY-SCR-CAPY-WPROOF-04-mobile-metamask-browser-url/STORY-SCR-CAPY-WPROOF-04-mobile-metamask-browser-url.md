# STORY-SCR-CAPY-WPROOF-04 — Mobile MetaMask-browser unique-token URL prove

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:34:33Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 Dual Sign channels (2) · Unique-token URL · Test §6 · AC-W08 · AC-W01
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md`](../../../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md) Channel B
- **Depends:** WPROOF-02
- **Blocks:** WPROOF-05, WPROOF-06
- **Execution skill:** `code-documenter`
- **Package:** `pkg-000076-20261124-capy-wproof-04-mobile-metamask-browser-url`
- **P3 Done:** `2026-11-24T08:34:33Z`
- **Gate:** PASS · live AC-W01 Residual

## Scope
- Channel B: open unique-token HTTPS URL in **MetaMask in-app browser** → Connect/Sign same page JS.
- Cancel then retry same URL; POC stays polling (`/result` non-terminal reject).
- Evidence checklist vs AC-W08 B.

## Out of scope
- ChatGPT-only as sole channel · MCP return-URL tool (Phase 4) · encoding fork · inventing live MetaMask PASS

## Verified current state (as-of-P3)
- Procedure Present: `docs/manuals/WALLET-ADDRESS-PROOF-CHANNEL-B-MOBILE.md`
- Checklist Present: `docs/manuals/WALLET-ADDRESS-PROOF-CHANNEL-B-EVIDENCE-CHECKLIST.md`
- Record Present: `docs/manuals/evidence/channel-b-mobile-metamask-browser-result.md` (live Residual)

## Acceptance Criteria
- [x] Documented + executable MetaMask-browser unique-token flow (AC-W08 B)
- [ ] AC-W01 on this channel — **RESIDUAL** (live MetaMask mobile NOT RUN · not invented PASS)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-mobile-open-in-metamask-browser-procedure | 🟢 Done |
| t02 | task-scr-capybara-t02-evidence-checklist | 🟢 Done |
| t03 | task-scr-capybara-t03-record-result | 🟢 Done |

## Validation Gate
- [x] Channel B evidence recorded (residual honesty); same page JS as Channel A
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md) **PASS** · Date 2026-11-24T08:34:33Z
