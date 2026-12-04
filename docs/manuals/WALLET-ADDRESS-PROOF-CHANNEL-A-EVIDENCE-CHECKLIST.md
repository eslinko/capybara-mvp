# Channel A — evidence checklist (AC-W08 A · AC-W01)

**Procedure:** [`WALLET-ADDRESS-PROOF-CHANNEL-A-DESKTOP.md`](./WALLET-ADDRESS-PROOF-CHANNEL-A-DESKTOP.md)  
**Live record:** [`evidence/channel-a-desktop-metamask-extension-result.md`](./evidence/channel-a-desktop-metamask-extension-result.md) · operator `2026-11-24`

| # | Check | AC | Pass / Fail / Residual | Notes |
|---|-------|-----|------------------------|-------|
| 1 | Host reachable; mint env Present (`CAPY_SIGN_MINT_SECRET`, `CAPY_PUBLIC_BASE_URL` HTTPS) | — | **Pass** | Railway `capybara-mvp.up.railway.app` |
| 2 | `POST /sign/mint` returns `url` + unique `signToken` for Sign address | AC-W09 class | **Pass** | token `9ec9a74b…` · mint 200 |
| 3 | Opened `url` in **desktop** browser with MetaMask **extension** (not in-app browser) | AC-W08 A | **Pass** | Chrome + MetaMask extension |
| 4 | Page showed Connect/Sign; no product/pool **private keys** on page | AC-W02 | **Pass** | page copy: no product/pool keys |
| 5 | Signed **exact** bootstrap `message` via `personal_sign` (same encoding as WPROOF-01 — no fork) | AC-W08 A | **Pass** | SIWE-class message in MetaMask |
| 6 | `POST /auth/verify` `{ challengeId, signature }` succeeded on host-under-test | AC-W01 | **Pass** | verify → 200 · UI Verified |
| 7 | Re-open same `/sign/{token}` fail-closed after success | AC-W09 | **Residual** | not exercised this run |
| 8 | `GET /sign/{token}/result` → `ok` (or documented write-fail residual) | arch-02 | **Pass** | verify success path; result poll used on sibling B/POC run |
| 9 | Reject/cancel left `/result` `pending`; retry same URL possible while pending | AC-W04 | **Residual** | unit/docs Present; live cancel not this run |
| 10 | No separate encoding path vs mobile Channel B page JS | AC-W08 | **Pass** | same `/sign/client.js` |

**Live MetaMask:** AC-W01 Channel A recorded **PASS** `2026-11-24` (Railway).
