# Channel A — recorded result (WPROOF-06 matrix input)

- **Channel:** A — Desktop MetaMask **extension**
- **Story:** `STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension`
- **Package:** `pkg-000075-20261124-capy-wproof-03-desktop-metamask-extension`
- **Procedure:** [`../WALLET-ADDRESS-PROOF-CHANNEL-A-DESKTOP.md`](../WALLET-ADDRESS-PROOF-CHANNEL-A-DESKTOP.md)
- **Checklist:** [`../WALLET-ADDRESS-PROOF-CHANNEL-A-EVIDENCE-CHECKLIST.md`](../WALLET-ADDRESS-PROOF-CHANNEL-A-EVIDENCE-CHECKLIST.md)
- **Encoding fork vs Channel B:** **None** (same WPROOF-01 page JS)

## Result (honesty)

| Field | Value |
|-------|-------|
| Documented procedure | **PASS** (artifact Present) |
| Evidence checklist | **PASS** (operator-filled 2026-11-24) |
| Live MetaMask extension prove (AC-W01) | **PASS** — Railway host · operator run 2026-11-24 |
| AC-W08 A (Channel A documented + executable) | **PASS** |
| Matrix input for WPROOF-06 | Channel A row = **live PASS** |

## Operator fill-in (live run)

| Field | Value |
|-------|-------|
| Date (UTC) | `2026-11-24T12:15:57Z`–`12:16:28Z` |
| Host under test | `https://capybara-mvp.up.railway.app` |
| Browser + MetaMask extension version | Desktop Chrome + MetaMask extension (Account 17 / Wallet 1 · DogeOS Testnet) |
| Address used | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` |
| Mint `challengeId` / token (no secrets) | signToken `9ec9a74b40c20581565343992e6a400f` · `POST /sign/mint` → 200 · `GET /sign/…` → 200 |
| Verify outcome | UI `Verified. Address: 0xbd9a5179…41ef` · HTTP `POST /auth/verify` → **200** (`12:16:28Z`) |
| `/result` outcome | Not separately recorded this run; verify success is AC-W01 evidence |
| Checklist rows 1–10 | 1–6,8,10 **Pass** · 7 (re-open fail-closed) / 9 (reject+retry) **Residual** (not exercised this run) |

## Non-claims

- Phase 2 Done — **not** claimed from this story alone (REQ-08 ACL residual remains).  
- Channel B — separate evidence record.  
- REQ-09 live Supabase bind — later **PASS** `2026-11-25` — [`live-supabase-auth-bind-result.md`](live-supabase-auth-bind-result.md).
