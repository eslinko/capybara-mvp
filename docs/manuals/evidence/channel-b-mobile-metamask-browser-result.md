# Channel B — recorded result (WPROOF-06 matrix input)

- **Channel:** B — Mobile MetaMask **in-app browser**
- **Story:** `STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url`
- **Package:** `pkg-000076-20261124-capy-wproof-04-mobile-metamask-browser-url`
- **Procedure:** [`../WALLET-ADDRESS-PROOF-CHANNEL-B-MOBILE.md`](../WALLET-ADDRESS-PROOF-CHANNEL-B-MOBILE.md)
- **Checklist:** [`../WALLET-ADDRESS-PROOF-CHANNEL-B-EVIDENCE-CHECKLIST.md`](../WALLET-ADDRESS-PROOF-CHANNEL-B-EVIDENCE-CHECKLIST.md)
- **Encoding fork vs Channel A:** **None** (same WPROOF-01 page JS)

## Result (honesty)

| Field | Value |
|-------|-------|
| Documented procedure | **PASS** (artifact Present) |
| Evidence checklist | **PASS** (operator-filled 2026-11-24) |
| Live MetaMask in-app browser prove (AC-W01) | **PASS** — Railway host · operator run 2026-11-24 |
| AC-W08 B (Channel B documented + executable) | **PASS** |
| Matrix input for WPROOF-06 | Channel B row = **live PASS** |

## Operator fill-in (live run)

| Field | Value |
|-------|-------|
| Date (UTC) | `2026-11-24T12:43:34Z`–`12:43:44Z` |
| Host under test | `https://capybara-mvp.up.railway.app` |
| MetaMask app / OS | MetaMask Mobile in-app browser (screenshot evidence · UI Verified) |
| Address used | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` |
| Mint `challengeId` / token (no secrets) | signToken `30c7a69f99b3188b29160b18018b6a07` · page + `/sign/client.js` → 200 |
| Reject+retry exercised? | **Residual** — not exercised this run |
| `/result` after reject / after success | Operator/POC poll `GET /sign/…/result` → 200 before/after · `POST /auth/verify` → **200** (`12:43:44Z`) |
| Checklist rows 1–10 | 1–5,8–10 **Pass** · 6–7 (reject+retry) **Residual** |

## Non-claims

- Phase 2 Done — **not** claimed from this story alone.  
- REQ-09 live Supabase bind — **not** claimed.  
- MCP / ChatGPT-only opener — OOS (Phase 4).
