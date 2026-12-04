# Proposal: WPROOF stories (REQ-10) — на согласование OP

**Дата:** 2026-11-23  
**Статус:** **Materialized** `2026-11-24T07:51:39Z` (OP «запиши» → D4 backlog package Present)  
**Arch rev:** validator FAIL **wave3** close (`architecture/10-wallet-address-proof-client/` — `/result` transitions: reject non-terminal; `ok` precedence; result-write-fail → POC fail-closed)  
**Package:** [`../tasks/backlog-stories/capybara-wallet-address-proof/`](../tasks/backlog-stories/capybara-wallet-address-proof/)  
**Epic key (proposed):** `EPIC-SCR-CAPY-WPROOF`  
**Inputs:** REQ-10 · crypto [`analysis-wallet-personal-sign-crypto-2026-11-23.md`](./analysis-wallet-personal-sign-crypto-2026-11-23.md) · arch [`../architecture/10-wallet-address-proof-client/00-overview.md`](../architecture/10-wallet-address-proof-client/00-overview.md)

---

## 1. Обоснование нарезки

| Story | Why separate |
|-------|----------------|
| **WPROOF-01** Sign page + `personal_sign` wire | Isolates C1–C6 invent-risk (encoding); single page shared by both channels (C15) |
| **WPROOF-02** Sign-token mint / HTML bootstrap / consume / result | Isolates C8, C10–C14 (URL token ≠ encoding) |
| **WPROOF-03** Desktop extension channel prove | AC-W08 channel A; no crypto fork |
| **WPROOF-04** Mobile MetaMask-browser URL prove | AC-W08 channel B; consumes WPROOF-02 URL |
| **WPROOF-05** Terminal POC entry | AC-W06 orchestration; thin glue over 01–04; **only** `/result` poll |
| **WPROOF-06** Operator manual + dual-channel matrix | AC-W07/W08 docs; honesty residual |

Six stories: crypto layer split so execute cannot “finish page” without token rules or skip dual-channel proof. No seventh story for ERC-1271/WC/MCP (OOS).

**Depends order:** `01 → 02 → (03 ∥ 04) → 05 → 06` (03 may start after 01 if mint via challenge-only path; **04 requires 02**).

---

## 2. Proposed stories (one-liners)

| Key | Title | Depends | Primary AC |
|-----|-------|---------|------------|
| WPROOF-01 | Minimal sign page + EIP-1193 `personal_sign` (C1–C6) | REQ-08 Present | W01, W02, W04 |
| WPROOF-02 | Unique signToken mint/HTML/`/result`/consume + public base URL + mint secret | WPROOF-01 | W09 |
| WPROOF-03 | Desktop MetaMask extension channel (test + evidence) | WPROOF-01 | W08 (A) |
| WPROOF-04 | Mobile MetaMask-browser unique-token URL channel | WPROOF-02 | W08 (B) |
| WPROOF-05 | Terminal POC (`CAPY_POOL_ADDRESS` → Sign → poll `/result`) | WPROOF-01…04 | W06, W03 |
| WPROOF-06 | Operator manual + dual-channel test matrix | WPROOF-03, WPROOF-04 | W07, W08 |

---

## 3. Crypto / AC coverage matrix

| Invent-risk / AC | Owner story | Architectural lock | Verification |
|------------------|-------------|--------------------|--------------|
| C1 hex UTF-8 `personal_sign` | WPROOF-01 | arch 01 encoding | unit + page |
| C2 params `[data, address]` | WPROOF-01 | arch 01 | unit |
| C3 never sign `challengeId` | WPROOF-01 + WPROOF-06 | arch 01 | page + manual |
| C4 exact newlines | WPROOF-01 | arch 01 | golden |
| C5 verify payload | WPROOF-01 + WPROOF-05 | arch 00/01 | page + POC |
| C6 golden vector | WPROOF-01 | arch 01 — **checked-in hex constant** | unit required |
| C7 no chainId host gate | WPROOF-01 (assert OOS) | arch 01 | assert |
| C8 domain = public host on web mint | WPROOF-02 | arch 01–02 | mint test |
| C9 ERC-1271 OOS | all / WPROOF-06 OOS note | crypto §3 | OOS |
| C10 opaque signToken | WPROOF-02 | arch 02 CSPRNG | unit |
| C11 token TTL + HTML fail-closed | WPROOF-02 | arch 02 | unit |
| C12 token-open-only; HTML **only if** token+**pending challenge**; consume → `result=ok` → token mark | WPROOF-02 | arch **00/02** | unit + accept scenarios |
| C13 HTTPS / no log leak | WPROOF-02 + WPROOF-06 | arch 02 | review |
| C14 no keys in page/URL | WPROOF-01 + WPROOF-02 | AC-W02 | review |
| C15 one page both channels | WPROOF-01; proven in 03+04 | arch 00 | channel tests |
| **POC host-OK mechanism** | WPROOF-05 | arch **00** — poll `GET /sign/{signToken}/result` only | POC test |
| **Resolve/HTML requires live challenge** | WPROOF-02 | arch **02** | accept: HTML fail-closed after consume |
| **`/result` transitions (wave3)** | WPROOF-02 + WPROOF-05 | arch **00/02** — reject non-terminal; `ok` precedence; `ok` until `expiresAt`; result-write-fail → POC fail-closed (timeout **or** 4xx, first wins) | unit + POC: reject+retry; parallel reject+success; read ok post-consume; write-fail → first of timeout/4xx |
| AC-W01 | WPROOF-03 + WPROOF-04 | | channel |
| AC-W02 | WPROOF-01 | | page |
| AC-W03 | WPROOF-05 | session after verify | POC |
| AC-W04 | WPROOF-01 (fail paths) | arch 01 account-switch abort | page |
| AC-W05 | WPROOF-06 honesty | no MCP required | manual |
| AC-W06 | WPROOF-05 | arch 00 `/result` | POC |
| AC-W07 | WPROOF-06 | | manual |
| AC-W08 | WPROOF-03 + WPROOF-04 + WPROOF-06 | | matrix |
| AC-W09 | WPROOF-02 | | mint/HTML |

**Coverage claim:** every C1–C15 and AC-W01…W09 has ≥1 owner; wave2+wave3 `/result` rows point at 00/02.

---

## 4. Tech-task sketch (for materialize after approve — not files yet)

### WPROOF-01
- t01 Sign page from host HTML bootstrap (path `/sign/{signToken}`)  
- t02 EIP-1193 Connect + `personal_sign` per arch 01 (C1–C5)  
- t03 POST `/auth/verify` wiring; optional `client-event` on wallet_reject **without** terminalizing `/result`  
- t04 Golden vector unit (C6) vs **checked-in hex constant**  
- t05 Fail paths cancel/bad sig; retry same session; **abort in-flight sign on account switch** (AC-W04)

### WPROOF-02
- t01 SignToken store + mint API; auth `X-Capy-Sign-Mint-Secret` / `CAPY_SIGN_MINT_SECRET` (503/401)  
- t02 `GET /sign/{token}` HTML bootstrap **only if** token+pending challenge  
- t03 `/result` transitions: reject leaves `pending`; consume → write `ok` → token mark; `ok` readable until `expiresAt`; TTL/replay fail-closed (C10–C12)  
- t04 `CAPY_PUBLIC_BASE_URL` + domain on issue (C8)  
- t05 Accept: verify+result written → POC `ok`, HTML closed; result-write-fail → POC exit ≠ 0 on first of local timeout or `/result` 4xx, HTML closed, login done  
- t06 Accept: parallel reject + success → `ok`; post-`ok` client-event no-op

### WPROOF-03
- t01 Desktop test procedure + evidence checklist  
- t02 Manual steps MetaMask extension  
- t03 Record pass/fail against AC-W08 A

### WPROOF-04
- t01 Mobile open-in-MetaMask-browser procedure  
- t02 Evidence checklist token URL; cancel then retry same URL (POC stays polling)  
- t03 Record pass/fail against AC-W08 B

### WPROOF-05
- t01 CLI/npm POC entry reads `CAPY_POOL_ADDRESS` + mint secret  
- t02 Mint → open/print URL → **poll `/result` only** until `ok` **or** first fail-closed event: local timeout **or** HTTP 4xx/`expiresAt` (reject does **not** exit ≠ 0)  
- t03 Safe OK print (no secrets); local timeout ≤ challenge TTL

### WPROOF-06
- t01 Manual section both channels  
- t02 Test matrix table (include reject+retry, parallel tabs)  
- t03 OOS / Phase 4 MCP pointer / AC-W05 honesty

---

## 5. Explicit residual / OOS (not in these stories)

- MCP tool «return URL» body — Phase 4  
- ChatGPT in-app browser as sole channel  
- WalletConnect / ERC-1271  
- Persistent token store across redeploy  
- Changing core SIWE message schema / adding Chain ID to verify  
- Alternate POC result channels (callback/paste)  
- Terminalizing POC on MetaMask cancel via `/result` `failed`

---

## 6. OP decision

**Closed:** materialize Done (`capybara-wallet-address-proof` · WPROOF-01…06 Todo). Next: optional PA.3 refine → P1.3 per story (operator go-ahead). No P3 until tasks.
