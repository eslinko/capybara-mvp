# STORY-SCR-CAPY-WPROOF-07 — Sign page manual address entry (G5)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-25T15:23:34Z) → [pipeline](../../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry/) · pkg-000087 · gate PASS · npm 519
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) · soft family scenario
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G5**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 3
- **Depends:** WPROOF-01…06 Done · soft INV-05 (accept on verify)
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- Sign/authorization page allows the human to **enter/paste a wallet address** (not only consume a server-minted fixed address).
- Challenge/Sign still binds to that address; MetaMask must Sign as that address (fail-closed on mismatch).
- Encoding / dual-channel locks from REQ-10 remain (no crypto fork).
- Enables operator to drive Tristan/Bastian/Miguel/founder addresses through one elegant page UX.

## Out of scope
- Removing mint secret for production abuse cases invent · custody keys on page · invite create API · implement/CSS invent in draft

## Verified current state
- Address locked at `POST /sign/mint` + HTML bootstrap; no manual address field (G5).

## Acceptance Criteria
- [ ] AC-G5-01: Operator can set address on Sign surface by hand before Connect & Sign
- [ ] AC-G5-02: Resulting proof is for the entered address only; account mismatch → fail-closed
- [ ] AC-G5-03: No product/pool private keys on page (REQ-07/10 invariant)
- [ ] AC-G5-04: Channel A/B encoding unchanged (REQ-10)

## Technical solution

Sign surface accepts human-entered/pasted address before Connect & Sign; challenge/proof bind to that address; MetaMask account mismatch fail-closed. Preserve arch-10 `personal_sign` encoding and dual-channel locks (no crypto fork). Cite: [`../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md`](../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md) · [`../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md`](../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Manual address UX | Human can enter/paste address on Sign surface before Connect & Sign. **Gap G5** vs mint-fixed bootstrap |
| t02 | Challenge bound to entered address | Proof is for typed address only; MM account mismatch → fail-closed. **Arch:** [`01-personal-sign-and-verify.md`](../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md) |
| t03 | Encoding / dual-channel intact | No crypto fork; Channel A/B encoding unchanged. **Arch:** [`02-channels-and-sign-token.md`](../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md) · REQ-10 |
| t04 | Operator note for invitees | Manual/scenario note: Tristan/Bastian/Miguel typed address path. **Consume:** scenario Step 3 · WPROOF operator manuals |

## Validation Gate
- [ ] G5 closed when scenario invitees can Sign via typed address · live/unit honesty per REQ-10 · t01–t04 Present

## Handoff
Feeds INV-05 accept UX for family cast.
