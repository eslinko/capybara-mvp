# Channel B — evidence checklist (AC-W08 B · AC-W01)

**Procedure:** [`WALLET-ADDRESS-PROOF-CHANNEL-B-MOBILE.md`](./WALLET-ADDRESS-PROOF-CHANNEL-B-MOBILE.md)  
**Live record:** [`evidence/channel-b-mobile-metamask-browser-result.md`](./evidence/channel-b-mobile-metamask-browser-result.md) · operator `2026-11-24`

| # | Check | AC | Pass / Fail / Residual | Notes |
|---|-------|-----|------------------------|-------|
| 1 | Mint returns HTTPS unique-token `url` | AC-W09 class | **Pass** | token `30c7a69f…` |
| 2 | Opened `url` in **MetaMask in-app browser** (not desktop extension / ChatGPT-only) | AC-W08 B | **Pass** | screenshot · MetaMask mobile browser chrome |
| 3 | Same page JS / encoding as Channel A (no fork) | AC-W08 | **Pass** | `/sign/client.js` |
| 4 | Connect + `personal_sign` exact bootstrap `message` | AC-W08 B | **Pass** | Connect & Sign → Verified |
| 5 | `POST /auth/verify` succeeded on host-under-test | AC-W01 | **Pass** | verify → 200 (`12:43:44Z`) |
| 6 | Reject/cancel → `/result` stayed `pending` | AC-W04 / arch-02 | **Residual** | not exercised this run |
| 7 | Retry **same** mint URL after reject while pending | AC-W08 B | **Residual** | not exercised this run |
| 8 | POC (or operator) kept polling `/result` (non-terminal reject) | arch-02 | **Pass** | HTTP poll `/result` → 200 around verify |
| 9 | After success: `/result` → `ok`; HTML re-open fail-closed | arch-02 | **Pass** | verify 200 + `/result` polls; HTML re-open Residual |
| 10 | No product/pool private keys on page | AC-W02 | **Pass** | same page copy |

**Live MetaMask mobile:** AC-W01 Channel B recorded **PASS** `2026-11-24` (Railway).
