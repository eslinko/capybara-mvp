# STORY-SCR-CAPY-WPROOF-07 — Sign page manual address entry (G5)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry · P3 2026-11-25T15:23:34Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) · soft family scenario
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G5**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 3
- **Depends:** WPROOF-01…06 Done · soft INV-05 (accept on verify)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`
- **Package:** `pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry`
- **Scaffolded:** `2026-11-25T15:16:55Z`
- **P3 closed:** `2026-11-25T15:23:34Z`
- **OPEN:** 0
- **Lock:** human enter/paste address before Connect & Sign · proof for entered address only · MM mismatch fail-closed · no crypto fork · Channel A/B encoding unchanged · no custody keys on page · no invent remove mint secret

## Scope
- Sign/authorization page allows the human to **enter/paste a wallet address** (not only consume a server-minted fixed address).
- Challenge/Sign still binds to that address; MetaMask must Sign as that address (fail-closed on mismatch).
- Encoding / dual-channel locks from REQ-10 remain (no crypto fork).
- Enables operator to drive Tristan/Bastian/Miguel/founder addresses through one elegant page UX.

## Out of scope
- Removing mint secret for production abuse cases invent · custody keys on page · invite create API · implement/CSS invent in draft

## Verified current state (post-P3)
- Editable `#capy-address` on Sign HTML — `host/signHttp.js`
- `POST /sign/{token}/bind-address` rebinds challenge — `SignTokenStore.rebindChallenge`
- MM mismatch fail-closed client-side — `host/signClient.js` + `/sign/client.js`
- Encoding unchanged (golden + utf8ToHex)
- Operator note: scenario Step 3 · OPERATOR §3a
- `npm test` **519** passing
- Live MetaMask Pass **not** invented (REQ-10 honesty)

## Acceptance Criteria
- [x] AC-G5-01: Operator can set address on Sign surface by hand before Connect & Sign
- [x] AC-G5-02: Resulting proof is for the entered address only; account mismatch → fail-closed
- [x] AC-G5-03: No product/pool private keys on page (REQ-07/10 invariant)
- [x] AC-G5-04: Channel A/B encoding unchanged (REQ-10)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-manual-address-ux | 🟢 Done |
| t02 | task-scr-capybara-t02-challenge-bound-to-entered-address | 🟢 Done |
| t03 | task-scr-capybara-t03-encoding-dual-channel-intact | 🟢 Done |
| t04 | task-scr-capybara-t04-operator-note-invitees | 🟢 Done |

## Validation Gate
- [x] G5 closed when scenario invitees can Sign via typed address · live/unit honesty per REQ-10 · t01–t04 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md) **PASS** · Date 2026-11-25T15:23:34Z · npm test **519**

## Handoff
Feeds INV-05 accept UX for family cast. Docs/unit alone ≠ invent live MetaMask Pass (REQ-10 honesty). G4 residual.
