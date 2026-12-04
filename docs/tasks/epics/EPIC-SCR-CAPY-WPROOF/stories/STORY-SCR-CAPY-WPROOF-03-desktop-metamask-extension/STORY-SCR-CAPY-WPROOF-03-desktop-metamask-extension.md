# STORY-SCR-CAPY-WPROOF-03 — Desktop MetaMask extension channel prove

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:28:53Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 Dual Sign channels (1) · Test process §5 · AC-W08 · AC-W01
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/00-overview.md`](../../../../../architecture/10-wallet-address-proof-client/00-overview.md) Channel A
- **Depends:** WPROOF-01 (soft WPROOF-02 mint Present)
- **Blocks:** WPROOF-05, WPROOF-06
- **Execution skill:** `code-documenter`
- **Package:** `pkg-000075-20261124-capy-wproof-03-desktop-metamask-extension`
- **P3 Done:** `2026-11-24T08:28:53Z`
- **Gate:** PASS · live AC-W01 Residual

## Scope
- Executable + documented Channel A: desktop browser + MetaMask **extension** → Connect → Sign exact message → verify.
- Evidence checklist / pass-fail against AC-W08 A (no separate encoding fork).

## Out of scope
- Mobile channel (04) · mint store invent · MCP · ChatGPT WebView · inventing live MetaMask PASS

## Verified current state (as-of-P3)
- Procedure Present: `docs/manuals/WALLET-ADDRESS-PROOF-CHANNEL-A-DESKTOP.md`
- Checklist Present: `docs/manuals/WALLET-ADDRESS-PROOF-CHANNEL-A-EVIDENCE-CHECKLIST.md`
- Record Present: `docs/manuals/evidence/channel-a-desktop-metamask-extension-result.md` (live Residual)

## Acceptance Criteria
- [x] Documented + executable desktop extension flow (AC-W08 A)
- [ ] Completes address proof against live/host-under-test (AC-W01) — **RESIDUAL** (live MetaMask NOT RUN · not invented PASS)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-desktop-test-procedure | 🟢 Done |
| t02 | task-scr-capybara-t02-evidence-checklist | 🟢 Done |
| t03 | task-scr-capybara-t03-record-result | 🟢 Done |

## Validation Gate
- [x] Channel A evidence recorded (residual honesty); no encoding fork vs mobile
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md) **PASS** · Date 2026-11-24T08:28:53Z
